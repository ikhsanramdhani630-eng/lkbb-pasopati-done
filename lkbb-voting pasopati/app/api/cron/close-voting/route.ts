import { NextResponse } from "next/server"
import type {
  ResultSetHeader,
  RowDataPacket,
} from "mysql2"
import pool from "@/lib/db"
import {
  cancelMidtransTransaction,
  getMidtransTransactionStatus,
} from "@/lib/midtrans"

export const dynamic = "force-dynamic"
export const runtime = "nodejs"

type PendingTransactionRow =
  RowDataPacket & {
    id: number
    order_id: string
    team_id: number
    jumlah_vote: number
    nominal: number
    status: string
    created_at: Date | string
  }

type MidtransStatusResponse = {
  transaction_status?: string
  status_code?: string
  status_message?: string
  gross_amount?: string
  transaction_id?: string
  transaction_time?: string
  settlement_time?: string
}

/*
 * ============================================================
 * WAKTU PENUTUPAN VOTING
 * ============================================================
 *
 * Contoh:
 *
 * VOTING_CLOSE_AT=2026-10-25T12:00:00+07:00
 *
 * Gunakan timezone +07:00 agar waktu yang digunakan
 * jelas merupakan waktu WIB.
 */

function getVotingCloseAt(): Date {
  const raw =
    process.env.VOTING_CLOSE_AT?.trim()

  if (!raw) {
    throw new Error(
      "VOTING_CLOSE_AT belum dikonfigurasi.",
    )
  }

  const closeAt =
    new Date(raw)

  if (
    Number.isNaN(
      closeAt.getTime(),
    )
  ) {
    throw new Error(
      "VOTING_CLOSE_AT tidak valid. Gunakan format ISO 8601, contoh: 2026-10-25T12:00:00+07:00",
    )
  }

  return closeAt
}

/*
 * ============================================================
 * CRON SECRET
 * ============================================================
 *
 * Endpoint ini tidak boleh dapat dipanggil sembarang orang.
 *
 * Scheduler nantinya mengirim:
 *
 * Authorization: Bearer CRON_SECRET
 *
 * atau:
 *
 * x-cron-secret: CRON_SECRET
 */

function isAuthorized(
  request: Request,
): boolean {
  const cronSecret =
    process.env.CRON_SECRET?.trim()

  if (!cronSecret) {
    return false
  }

  const authorization =
    request.headers.get(
      "authorization",
    )

  if (
    authorization ===
    `Bearer ${cronSecret}`
  ) {
    return true
  }

  const headerSecret =
    request.headers.get(
      "x-cron-secret",
    )

  if (
    headerSecret ===
    cronSecret
  ) {
    return true
  }

  return false
}

/*
 * ============================================================
 * FORMAT WIB
 * ============================================================
 */

function formatWib(
  date: Date,
) {
  return date.toLocaleString(
    "id-ID",
    {
      timeZone:
        "Asia/Jakarta",
      dateStyle:
        "long",
      timeStyle:
        "medium",
    },
  )
}

/*
 * ============================================================
 * NORMALISASI STATUS MIDTRANS
 * ============================================================
 */

function normalizeMidtransStatus(
  value: unknown,
) {
  if (
    typeof value !== "string"
  ) {
    return ""
  }

  return value
    .trim()
    .toLowerCase()
}

/*
 * ============================================================
 * UPDATE STATUS LOKAL
 * ============================================================
 *
 * Hanya transaksi PENDING yang boleh diubah oleh endpoint ini.
 *
 * Kalau webhook sudah lebih dahulu mengubah menjadi PAID,
 * query tidak akan menimpa status tersebut.
 */

async function updatePendingStatus(
  transactionId: number,
  newStatus:
    | "CANCELLED"
    | "EXPIRED",
) {
  const [
    result,
  ] =
    await pool.execute<ResultSetHeader>(
      `
        UPDATE transactions
        SET
          status = ?,
          updated_at = NOW()
        WHERE id = ?
          AND status = 'PENDING'
      `,
      [
        newStatus,
        transactionId,
      ],
    )

  return result.affectedRows === 1
}

/*
 * ============================================================
 * PROSES PENUTUPAN VOTING
 * ============================================================
 */

async function closeVoting() {
  const votingCloseAt =
    getVotingCloseAt()

  const now =
    new Date()

  /*
   * Jangan menjalankan proses sebelum deadline.
   */

  if (
    now.getTime() <
    votingCloseAt.getTime()
  ) {
    return {
      closed: false,
      message:
        `Voting belum waktunya ditutup. Voting akan ditutup pada ${formatWib(votingCloseAt)} WIB.`,
      votingCloseAt:
        votingCloseAt.toISOString(),
      processed: 0,
      checked: 0,
      cancelled: 0,
      expired: 0,
      settlementDetected: 0,
      alreadyTerminal: 0,
      failed: 0,
      failedOrders: [],
    }
  }

  let processed = 0
  let checked = 0
  let cancelled = 0
  let expired = 0
  let settlementDetected = 0
  let alreadyTerminal = 0
  let failed = 0

  const failedOrders: string[] = []

  /*
   * ==========================================================
   * BATCH DENGAN CURSOR ID
   * ==========================================================
   *
   * Kita tidak menggunakan:
   *
   * while(true) + SELECT PENDING LIMIT 100
   *
   * karena transaksi yang tetap PENDING dapat diambil
   * kembali tanpa batas.
   *
   * Dengan cursor ID, setiap transaksi hanya diproses
   * maksimal sekali dalam satu eksekusi endpoint.
   */

  let lastId = 0

  while (true) {
    const [
      rows,
    ] =
      await pool.execute<
        PendingTransactionRow[]
      >(
        `
          SELECT
            id,
            order_id,
            team_id,
            jumlah_vote,
            nominal,
            status,
            created_at
          FROM transactions
          WHERE status = 'PENDING'
            AND id > ?
            AND created_at < ?
          ORDER BY id ASC
          LIMIT 100
        `,
        [
          lastId,
          votingCloseAt,
        ],
      )

    if (!rows.length) {
      break
    }

    for (
      const transaction of rows
    ) {
      processed += 1
      checked += 1

      /*
       * Geser cursor.
       */
      lastId =
        transaction.id

      /*
       * ======================================================
       * CEK STATUS TERBARU DI MIDTRANS
       * ======================================================
       *
       * Jangan langsung melakukan CANCEL.
       *
       * Kita harus tahu dulu apakah transaksi sekarang:
       *
       * - pending
       * - settlement
       * - expire
       * - cancel
       * - deny
       * - failure
       */

      let midtransStatus:
        MidtransStatusResponse

      try {
        midtransStatus =
          (await getMidtransTransactionStatus(
            transaction.order_id,
          )) as MidtransStatusResponse
      } catch (error) {
        failed += 1

        failedOrders.push(
          transaction.order_id,
        )

        console.error(
          "VOTING CLOSE - GAGAL CEK STATUS MIDTRANS:",
          {
            orderId:
              transaction.order_id,
            transactionId:
              transaction.id,
            error,
          },
        )

        /*
         * Jangan mengubah status database.
         *
         * Kalau Get Status gagal karena jaringan,
         * transaksi tetap PENDING dan dapat diperiksa
         * pada eksekusi scheduler berikutnya.
         */

        continue
      }

      const currentMidtransStatus =
        normalizeMidtransStatus(
          midtransStatus.transaction_status,
        )

      console.log(
        "VOTING CLOSE - MIDTRANS STATUS:",
        {
          orderId:
            transaction.order_id,
          transactionId:
            transaction.id,
          status:
            currentMidtransStatus,
        },
      )

      /*
       * ======================================================
       * VALIDASI NOMINAL
       * ======================================================
       *
       * Kalau Midtrans mengembalikan gross_amount,
       * pastikan sama dengan nominal database.
       */

      if (
        midtransStatus.gross_amount
      ) {
        const midtransAmount =
          Number(
            midtransStatus.gross_amount,
          )

        const databaseAmount =
          Number(
            transaction.nominal,
          )

        if (
          Number.isFinite(
            midtransAmount,
          ) &&
          midtransAmount !==
            databaseAmount
        ) {
          failed += 1

          failedOrders.push(
            transaction.order_id,
          )

          console.error(
            "VOTING CLOSE - NOMINAL MIDTRANS TIDAK SESUAI:",
            {
              orderId:
                transaction.order_id,
              databaseAmount,
              midtransAmount,
            },
          )

          continue
        }
      }

      /*
       * ======================================================
       * SETTLEMENT
       * ======================================================
       *
       * Jika Midtrans sudah settlement:
       *
       * JANGAN CANCEL.
       *
       * Pembayaran sudah berhasil di Midtrans.
       *
       * Kita biarkan webhook settlement memperbarui
       * transaksi lokal menjadi PAID.
       */

      if (
        currentMidtransStatus ===
        "settlement"
      ) {
        settlementDetected += 1

        console.log(
          "VOTING CLOSE - PEMBAYARAN SUDAH SETTLEMENT, TIDAK DICANCEL:",
          {
            orderId:
              transaction.order_id,
            transactionId:
              transaction.id,
            settlementTime:
              midtransStatus.settlement_time ??
              null,
          },
        )

        continue
      }

      /*
       * ======================================================
       * PENDING
       * ======================================================
       *
       * Hanya transaksi yang benar-benar masih PENDING
       * yang kita coba CANCEL.
       */

      if (
        currentMidtransStatus ===
        "pending"
      ) {
        try {
          const cancelResponse =
            await cancelMidtransTransaction(
              transaction.order_id,
            )

          const cancelStatus =
            normalizeMidtransStatus(
              (
                cancelResponse as
                  MidtransStatusResponse
              )?.transaction_status,
            )

          /*
           * Midtrans normalnya mengembalikan status "cancel".
           */

          if (
            cancelStatus ===
              "cancel" ||
            !cancelStatus
          ) {
            const updated =
              await updatePendingStatus(
                transaction.id,
                "CANCELLED",
              )

            if (updated) {
              cancelled += 1

              console.log(
                "VOTING CLOSE - TRANSAKSI DICANCEL:",
                {
                  orderId:
                    transaction.order_id,
                  transactionId:
                    transaction.id,
                },
              )
            } else {
              console.log(
                "VOTING CLOSE - STATUS TRANSAKSI SUDAH BERUBAH:",
                {
                  orderId:
                    transaction.order_id,
                  transactionId:
                    transaction.id,
                },
              )
            }

            continue
          }

          /*
           * Jika response memiliki status lain,
           * jangan langsung mengubah database.
           */

          console.warn(
            "VOTING CLOSE - HASIL CANCEL TIDAK TERDUGA:",
            {
              orderId:
                transaction.order_id,
              transactionId:
                transaction.id,
              cancelStatus,
            },
          )
        } catch (cancelError) {
          /*
           * ==================================================
           * CANCEL GAGAL
           * ==================================================
           *
           * Bisa terjadi karena status berubah tepat
           * ketika kita sedang melakukan cancel.
           *
           * Oleh karena itu kita cek status Midtrans
           * sekali lagi.
           */

          let latestStatus:
            MidtransStatusResponse | null =
            null

          try {
            latestStatus =
              (await getMidtransTransactionStatus(
                transaction.order_id,
              )) as MidtransStatusResponse
          } catch (statusError) {
            console.error(
              "VOTING CLOSE - GAGAL CEK ULANG STATUS:",
              {
                orderId:
                  transaction.order_id,
                error:
                  statusError,
              },
            )
          }

          const latestMidtransStatus =
            normalizeMidtransStatus(
              latestStatus?.transaction_status,
            )

          /*
           * Jika ternyata sudah settlement,
           * jangan cancel dan jangan ubah status lokal.
           */

          if (
            latestMidtransStatus ===
            "settlement"
          ) {
            settlementDetected += 1

            console.log(
              "VOTING CLOSE - TRANSAKSI BERUBAH MENJADI SETTLEMENT:",
              {
                orderId:
                  transaction.order_id,
                transactionId:
                  transaction.id,
              },
            )

            continue
          }

          /*
           * Jika ternyata sudah cancel,
           * sinkronkan database.
           */

          if (
            latestMidtransStatus ===
            "cancel"
          ) {
            const updated =
              await updatePendingStatus(
                transaction.id,
                "CANCELLED",
              )

            if (updated) {
              cancelled += 1
            }

            continue
          }

          /*
           * Jika ternyata sudah expire,
           * sinkronkan database.
           */

          if (
            latestMidtransStatus ===
            "expire"
          ) {
            const updated =
              await updatePendingStatus(
                transaction.id,
                "EXPIRED",
              )

            if (updated) {
              expired += 1
            }

            continue
          }

          /*
           * Kalau tetap pending atau status tidak dapat
           * dipastikan, jangan mengubah database.
           */

          failed += 1

          failedOrders.push(
            transaction.order_id,
          )

          console.error(
            "VOTING CLOSE - GAGAL CANCEL TRANSAKSI:",
            {
              orderId:
                transaction.order_id,
              transactionId:
                transaction.id,
              cancelError,
              latestMidtransStatus,
            },
          )
        }

        continue
      }

      /*
       * ======================================================
       * EXPIRE
       * ======================================================
       */

      if (
        currentMidtransStatus ===
        "expire"
      ) {
        const updated =
          await updatePendingStatus(
            transaction.id,
            "EXPIRED",
          )

        if (updated) {
          expired += 1

          console.log(
            "VOTING CLOSE - TRANSAKSI SUDAH EXPIRED:",
            {
              orderId:
                transaction.order_id,
              transactionId:
                transaction.id,
            },
          )
        }

        continue
      }

      /*
       * ======================================================
       * CANCEL
       * ======================================================
       */

      if (
        currentMidtransStatus ===
        "cancel"
      ) {
        const updated =
          await updatePendingStatus(
            transaction.id,
            "CANCELLED",
          )

        if (updated) {
          cancelled += 1

          console.log(
            "VOTING CLOSE - TRANSAKSI SUDAH CANCELLED:",
            {
              orderId:
                transaction.order_id,
              transactionId:
                transaction.id,
            },
          )
        }

        continue
      }

      /*
       * ======================================================
       * STATUS LAIN
       * ======================================================
       *
       * Jangan memaksakan status lokal jika status Midtrans
       * belum kita tangani.
       *
       * Contohnya deny dapat memungkinkan retry pada beberapa
       * alur pembayaran.
       */

      alreadyTerminal += 1

      console.warn(
        "VOTING CLOSE - STATUS MIDTRANS TIDAK DIUBAH:",
        {
          orderId:
            transaction.order_id,
          transactionId:
            transaction.id,
          midtransStatus:
            currentMidtransStatus ||
            "unknown",
        },
      )
    }

    /*
     * Kalau batch kurang dari 100,
     * berarti sudah mencapai transaksi terakhir.
     */

    if (
      rows.length <
      100
    ) {
      break
    }
  }

  return {
    closed: true,
    message:
      `Proses penutupan voting dijalankan setelah ${formatWib(votingCloseAt)} WIB.`,
    votingCloseAt:
      votingCloseAt.toISOString(),
    processed,
    checked,
    cancelled,
    expired,
    settlementDetected,
    alreadyTerminal,
    failed,
    failedOrders,
  }
}

/*
 * ============================================================
 * POST
 * ============================================================
 */

export async function POST(
  request: Request,
) {
  if (
    !isAuthorized(request)
  ) {
    return NextResponse.json(
      {
        success: false,
        message:
          "Tidak memiliki izin untuk menjalankan proses penutupan voting.",
      },
      { status: 401 },
    )
  }

  try {
    const result =
      await closeVoting()

    return NextResponse.json({
      success: true,
      ...result,
    })
  } catch (error) {
    console.error(
      "CLOSE VOTING ERROR:",
      error,
    )

    return NextResponse.json(
      {
        success: false,
        message:
          "Gagal menjalankan proses penutupan voting.",
        error:
          process.env.NODE_ENV ===
            "development" &&
          error instanceof Error
            ? error.message
            : undefined,
      },
      { status: 500 },
    )
  }
}

/*
 * ============================================================
 * GET
 * ============================================================
 *
 * GET disediakan untuk testing.
 * Production scheduler sebaiknya menggunakan POST.
 */

export async function GET(
  request: Request,
) {
  if (
    !isAuthorized(request)
  ) {
    return NextResponse.json(
      {
        success: false,
        message:
          "Tidak memiliki izin untuk menjalankan proses penutupan voting.",
      },
      { status: 401 },
    )
  }

  try {
    const result =
      await closeVoting()

    return NextResponse.json({
      success: true,
      ...result,
    })
  } catch (error) {
    console.error(
      "CLOSE VOTING ERROR:",
      error,
    )

    return NextResponse.json(
      {
        success: false,
        message:
          "Gagal menjalankan proses penutupan voting.",
        error:
          process.env.NODE_ENV ===
            "development" &&
          error instanceof Error
            ? error.message
            : undefined,
      },
      { status: 500 },
    )
  }
}