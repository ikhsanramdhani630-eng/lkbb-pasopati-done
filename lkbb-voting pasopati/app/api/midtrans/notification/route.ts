import { createHash, timingSafeEqual } from "node:crypto"
import { NextResponse } from "next/server"
import type {
  ResultSetHeader,
  RowDataPacket,
} from "mysql2"
import pool from "@/lib/db"
import type { VoteTransaction } from "@/lib/types"

export const dynamic = "force-dynamic"
export const runtime = "nodejs"

type MidtransNotification = {
  transaction_status?: string
  transaction_id?: string
  status_code?: string
  signature_key?: string
  order_id?: string
  gross_amount?: string
  payment_type?: string
  fraud_status?: string
  transaction_time?: string
  settlement_time?: string
  currency?: string
}

type TransactionRow = RowDataPacket & {
  id: number
  order_id: string
  team_id: number
  voter_name: string
  jumlah_vote: number
  nominal: number
  status: VoteTransaction["status"]
  paid_at: Date | string | null
  created_at: Date | string | null
}

type DbConnection = Awaited<
  ReturnType<typeof pool.getConnection>
>

function toIso(
  value: Date | string | null,
): string {
  if (!value) {
    return new Date().toISOString()
  }

  if (value instanceof Date) {
    return value.toISOString()
  }

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return new Date().toISOString()
  }

  return date.toISOString()
}

function toNullableIso(
  value: Date | string | null,
): string | null {
  if (!value) {
    return null
  }

  if (value instanceof Date) {
    return value.toISOString()
  }

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return null
  }

  return date.toISOString()
}

function mapTransaction(
  row: TransactionRow,
): VoteTransaction {
  return {
    id: String(row.id),
    orderId: row.order_id,
    teamId: String(row.team_id),
    voterName: row.voter_name,
    voteQuantity: Number(row.jumlah_vote),
    amount: Number(row.nominal),
    status: row.status,
    createdAt: toIso(row.created_at),
    paidAt: toNullableIso(row.paid_at),
  }
}

/*
 * ============================================================
 * WAKTU PENUTUPAN VOTING
 * ============================================================
 *
 * Contoh .env:
 *
 * VOTING_CLOSE_AT=2026-10-25T12:00:00+07:00
 *
 * Nilai disimpan sebagai waktu absolut sehingga tidak
 * bergantung pada timezone server.
 */

function getVotingCloseAt(): Date | null {
  const raw =
    process.env.VOTING_CLOSE_AT?.trim()

  if (!raw) {
    return null
  }

  const closeAt =
    new Date(raw)

  if (Number.isNaN(closeAt.getTime())) {
    throw new Error(
      "VOTING_CLOSE_AT tidak valid. Gunakan format ISO 8601, misalnya 2026-10-25T12:00:00+07:00.",
    )
  }

  return closeAt
}

/*
 * ============================================================
 * PARSE WAKTU MIDTRANS
 * ============================================================
 *
 * Midtrans dapat mengirim:
 *
 * 2026-10-25 11:59:59
 *
 * Jika timezone tidak dicantumkan, dianggap WIB (+07:00).
 */

function parseMidtransTime(
  value: string | undefined,
): Date | null {
  if (!value) {
    return null
  }

  const raw = value.trim()

  if (!raw) {
    return null
  }

  const normalized =
    raw.includes("T")
      ? raw
      : raw.replace(" ", "T")

  const hasTimezone =
    /(?:Z|[+-]\d{2}:?\d{2})$/.test(
      normalized,
    )

  const date = new Date(
    hasTimezone
      ? normalized
      : `${normalized}+07:00`,
  )

  if (Number.isNaN(date.getTime())) {
    return null
  }

  return date
}

/*
 * ============================================================
 * VERIFIKASI SIGNATURE MIDTRANS
 * ============================================================
 *
 * SHA512(
 *   order_id +
 *   status_code +
 *   gross_amount +
 *   server_key
 * )
 */

function verifySignature(
  notification: MidtransNotification,
  serverKey: string,
): boolean {
  const orderId =
    notification.order_id ?? ""

  const statusCode =
    notification.status_code ?? ""

  const grossAmount =
    notification.gross_amount ?? ""

  const receivedSignature =
    notification.signature_key ?? ""

  if (
    !orderId ||
    !statusCode ||
    !grossAmount ||
    !receivedSignature
  ) {
    return false
  }

  if (
    !/^[a-f0-9]{128}$/i.test(
      receivedSignature,
    )
  ) {
    return false
  }

  const rawSignature =
    `${orderId}${statusCode}${grossAmount}${serverKey}`

  const calculatedSignature =
    createHash("sha512")
      .update(rawSignature)
      .digest("hex")

  const receivedBuffer =
    Buffer.from(
      receivedSignature,
      "hex",
    )

  const calculatedBuffer =
    Buffer.from(
      calculatedSignature,
      "hex",
    )

  if (
    receivedBuffer.length !==
    calculatedBuffer.length
  ) {
    return false
  }

  return timingSafeEqual(
    receivedBuffer,
    calculatedBuffer,
  )
}

/*
 * ============================================================
 * AMBIL TRANSAKSI + LOCK
 * ============================================================
 */

async function getTransactionForUpdate(
  connection: DbConnection,
  orderId: string,
) {
  const [rows] =
    await connection.execute<
      TransactionRow[]
    >(
      `
        SELECT
          id,
          order_id,
          team_id,
          voter_name,
          jumlah_vote,
          nominal,
          status,
          paid_at,
          created_at
        FROM transactions
        WHERE order_id = ?
        LIMIT 1
        FOR UPDATE
      `,
      [orderId],
    )

  return rows[0] ?? null
}

/*
 * ============================================================
 * UPDATE STATUS TERMINAL
 * ============================================================
 */

async function updateTerminalStatus(
  connection: DbConnection,
  current: TransactionRow,
  status:
    | "EXPIRED"
    | "CANCELLED",
) {
  if (current.status === "PAID") {
    return current
  }

  if (current.status !== "PENDING") {
    return current
  }

  const [result] =
    await connection.execute<ResultSetHeader>(
      `
        UPDATE transactions
        SET
          status = ?,
          updated_at = NOW()
        WHERE id = ?
          AND status = 'PENDING'
      `,
      [
        status,
        current.id,
      ],
    )

  if (result.affectedRows !== 1) {
    throw new Error(
      `Gagal mengubah status transaksi menjadi ${status}.`,
    )
  }

  const [rows] =
    await connection.execute<
      TransactionRow[]
    >(
      `
        SELECT
          id,
          order_id,
          team_id,
          voter_name,
          jumlah_vote,
          nominal,
          status,
          paid_at,
          created_at
        FROM transactions
        WHERE id = ?
        LIMIT 1
      `,
      [current.id],
    )

  if (!rows.length) {
    throw new Error(
      "Transaksi berhasil diperbarui tetapi gagal dibaca kembali.",
    )
  }

  return rows[0]
}

/*
 * ============================================================
 * POST WEBHOOK MIDTRANS
 * ============================================================
 */

export async function POST(
  request: Request,
) {
  const serverKey =
    process.env.MIDTRANS_SERVER_KEY

  /*
   * ==========================================================
   * VALIDASI SERVER KEY
   * ==========================================================
   */

  if (!serverKey) {
    console.error(
      "MIDTRANS_SERVER_KEY belum dikonfigurasi.",
    )

    return NextResponse.json(
      {
        success: false,
        message:
          "Konfigurasi Midtrans di server belum lengkap.",
      },
      { status: 500 },
    )
  }

  /*
   * ==========================================================
   * BACA PAYLOAD
   * ==========================================================
   */

  let notification:
    MidtransNotification

  try {
    notification =
      (await request.json()) as MidtransNotification
  } catch (error) {
    console.error(
      "MIDTRANS NOTIFICATION JSON ERROR:",
      error,
    )

    return NextResponse.json(
      {
        success: false,
        message:
          "Payload notifikasi tidak valid.",
      },
      { status: 400 },
    )
  }

  /*
   * ==========================================================
   * NORMALISASI DATA
   * ==========================================================
   */

  const orderId =
    typeof notification.order_id ===
    "string"
      ? notification.order_id.trim()
      : ""

  const transactionStatus =
    typeof notification.transaction_status ===
    "string"
      ? notification.transaction_status
          .trim()
          .toLowerCase()
      : ""

  const statusCode =
    typeof notification.status_code ===
    "string"
      ? notification.status_code.trim()
      : ""

  const grossAmount =
    typeof notification.gross_amount ===
    "string"
      ? notification.gross_amount.trim()
      : ""

  const paymentType =
    typeof notification.payment_type ===
    "string"
      ? notification.payment_type
          .trim()
          .toLowerCase()
      : ""

  const fraudStatus =
    typeof notification.fraud_status ===
    "string"
      ? notification.fraud_status
          .trim()
          .toLowerCase()
      : ""

  const currency =
    typeof notification.currency ===
    "string"
      ? notification.currency
          .trim()
          .toLowerCase()
      : ""

  /*
   * ==========================================================
   * VALIDASI ORDER ID
   * ==========================================================
   */

  if (!orderId) {
    return NextResponse.json(
      {
        success: false,
        message:
          "Order ID tidak ditemukan.",
      },
      { status: 400 },
    )
  }

  if (orderId.length > 50) {
    return NextResponse.json(
      {
        success: false,
        message:
          "Order ID tidak valid.",
      },
      { status: 400 },
    )
  }

  /*
   * ==========================================================
   * VALIDASI SIGNATURE
   * ==========================================================
   */

  if (
    typeof notification.signature_key !==
    "string" ||
    !notification.signature_key.trim()
  ) {
    return NextResponse.json(
      {
        success: false,
        message:
          "Signature Key Midtrans tidak ditemukan.",
      },
      { status: 401 },
    )
  }

  const signatureValid =
    verifySignature(
      notification,
      serverKey,
    )

  if (!signatureValid) {
    console.error(
      "MIDTRANS INVALID SIGNATURE:",
      orderId,
    )

    return NextResponse.json(
      {
        success: false,
        message:
          "Signature Key Midtrans tidak valid.",
      },
      { status: 401 },
    )
  }

  /*
   * ==========================================================
   * VALIDASI GROSS AMOUNT
   * ==========================================================
   */

  if (!grossAmount) {
    return NextResponse.json(
      {
        success: false,
        message:
          "Gross amount tidak ditemukan.",
      },
      { status: 400 },
    )
  }

  const notificationAmount =
    Number(grossAmount)

  if (
    !Number.isSafeInteger(
      notificationAmount,
    ) ||
    notificationAmount < 1
  ) {
    return NextResponse.json(
      {
        success: false,
        message:
          "Gross amount Midtrans tidak valid.",
      },
      { status: 400 },
    )
  }

  /*
   * ==========================================================
   * VALIDASI CURRENCY
   * ==========================================================
   */

  if (
    currency &&
    currency !== "idr"
  ) {
    console.error(
      "MIDTRANS CURRENCY TIDAK SESUAI:",
      {
        orderId,
        currency,
      },
    )

    return NextResponse.json(
      {
        success: false,
        message:
          "Mata uang transaksi tidak sesuai.",
      },
      { status: 400 },
    )
  }

  /*
   * Payment type hanya dicatat.
   * Jangan menolak transaksi berdasarkan payment type.
   */

  if (!paymentType) {
    console.warn(
      "MIDTRANS PAYMENT TYPE TIDAK DIKIRIM:",
      orderId,
    )
  }

  /*
   * ==========================================================
   * DATABASE CONNECTION
   * ==========================================================
   */

  let connection:
    | DbConnection
    | null = null

  try {
    connection =
      await pool.getConnection()

    await connection.beginTransaction()

    /*
     * ========================================================
     * AMBIL TRANSAKSI DENGAN LOCK
     * ========================================================
     */

    const current =
      await getTransactionForUpdate(
        connection,
        orderId,
      )

    if (!current) {
      await connection.rollback()

      console.error(
        "MIDTRANS ORDER TIDAK DITEMUKAN:",
        orderId,
      )

      return NextResponse.json(
        {
          success: false,
          message:
            "Transaksi dengan Order ID tersebut tidak ditemukan.",
        },
        { status: 404 },
      )
    }

    /*
     * ========================================================
     * VALIDASI NOMINAL DATABASE
     * ========================================================
     */

    const databaseAmount =
      Number(current.nominal)

    if (
      !Number.isSafeInteger(
        databaseAmount,
      ) ||
      databaseAmount < 1
    ) {
      await connection.rollback()

      console.error(
        "DATABASE TRANSACTION AMOUNT INVALID:",
        {
          orderId,
          databaseAmount,
        },
      )

      return NextResponse.json(
        {
          success: false,
          message:
            "Nominal transaksi di database tidak valid.",
        },
        { status: 500 },
      )
    }

    /*
     * ========================================================
     * NOMINAL MIDTRANS HARUS SAMA DENGAN DATABASE
     * ========================================================
     */

    if (
      databaseAmount !==
      notificationAmount
    ) {
      await connection.rollback()

      console.error(
        "MIDTRANS AMOUNT MISMATCH:",
        {
          orderId,
          databaseAmount,
          midtransAmount:
            notificationAmount,
        },
      )

      return NextResponse.json(
        {
          success: false,
          message:
            "Nominal pembayaran tidak sesuai dengan transaksi.",
        },
        { status: 400 },
      )
    }

    /*
     * ========================================================
     * IDEMPOTENCY
     * ========================================================
     */

    if (
      current.status === "PAID"
    ) {
      await connection.commit()

      console.log(
        "MIDTRANS DUPLICATE NOTIFICATION:",
        orderId,
      )

      return NextResponse.json({
        success: true,
        message:
          "Transaksi sudah PAID. Notifikasi duplikat diabaikan.",
        transaction:
          mapTransaction(current),
      })
    }

    /*
     * ========================================================
     * STATUS TERMINAL LOKAL
     * ========================================================
     */

    if (
      current.status ===
        "EXPIRED" ||
      current.status ===
        "CANCELLED"
    ) {
      await connection.commit()

      console.warn(
        "MIDTRANS NOTIFICATION UNTUK TRANSAKSI TERMINAL:",
        {
          orderId,
          currentStatus:
            current.status,
          transactionStatus,
        },
      )

      return NextResponse.json({
        success: true,
        message:
          "Transaksi sudah berada pada status terminal.",
        transaction:
          mapTransaction(current),
      })
    }

    /*
     * ========================================================
     * PENDING
     * ========================================================
     */

    if (
      transactionStatus ===
      "pending"
    ) {
      await connection.commit()

      console.log(
        "MIDTRANS PAYMENT PENDING:",
        {
          orderId,
          paymentType:
            paymentType || null,
        },
      )

      return NextResponse.json({
        success: true,
        message:
          "Notifikasi pembayaran pending diterima.",
        transaction:
          mapTransaction(current),
        midtransStatus:
          "pending",
      })
    }

    /*
     * ========================================================
     * DENY
     * ========================================================
     *
     * Jangan langsung CANCELLED.
     * Snap dapat melakukan retry pembayaran dengan order ID
     * yang sama.
     */

    if (
      transactionStatus ===
      "deny"
    ) {
      await connection.commit()

      console.log(
        "MIDTRANS PAYMENT ATTEMPT DENIED:",
        {
          orderId,
          paymentType:
            paymentType || null,
          statusCode,
          fraudStatus:
            fraudStatus || null,
          settlementTime:
            notification.settlement_time ??
            null,
        },
      )

      return NextResponse.json({
        success: true,
        message:
          "Percobaan pembayaran ditolak. Transaksi tetap menunggu percobaan berikutnya.",
        transaction:
          mapTransaction(current),
        midtransStatus:
          "deny",
      })
    }

    /*
     * ========================================================
     * EXPIRE
     * ========================================================
     */

    if (
      transactionStatus ===
      "expire"
    ) {
      const updated =
        await updateTerminalStatus(
          connection,
          current,
          "EXPIRED",
        )

      await connection.commit()

      console.log(
        "MIDTRANS PAYMENT EXPIRED:",
        orderId,
      )

      return NextResponse.json({
        success: true,
        message:
          "Transaksi pembayaran sudah kedaluwarsa.",
        transaction:
          mapTransaction(updated),
        midtransStatus:
          "expire",
      })
    }

    /*
     * ========================================================
     * CANCEL
     * ========================================================
     */

    if (
      transactionStatus ===
      "cancel"
    ) {
      const updated =
        await updateTerminalStatus(
          connection,
          current,
          "CANCELLED",
        )

      await connection.commit()

      console.log(
        "MIDTRANS PAYMENT CANCELLED:",
        orderId,
      )

      return NextResponse.json({
        success: true,
        message:
          "Transaksi pembayaran dibatalkan.",
        transaction:
          mapTransaction(updated),
        midtransStatus:
          "cancel",
      })
    }

    /*
     * ========================================================
     * FAILURE
     * ========================================================
     *
     * Failure tidak digunakan sebagai PAID.
     * Transaksi tetap dapat menunggu status berikutnya.
     */

    if (
      transactionStatus ===
      "failure"
    ) {
      await connection.commit()

      console.warn(
        "MIDTRANS PAYMENT FAILURE:",
        {
          orderId,
          paymentType:
            paymentType || null,
          statusCode,
        },
      )

      return NextResponse.json({
        success: true,
        message:
          "Notifikasi kegagalan pembayaran diterima. Transaksi tetap menunggu status akhir Midtrans.",
        transaction:
          mapTransaction(current),
        midtransStatus:
          "failure",
      })
    }

    /*
     * ========================================================
     * SETTLEMENT
     * ========================================================
     *
     * HANYA settlement yang boleh mengubah:
     *
     * PENDING -> PAID
     *
     * dengan syarat:
     *
     * 1. transaction_status = settlement
     * 2. status_code = 200
     * 3. fraud_status kosong atau accept
     * 4. gross_amount sama
     * 5. settlement_time tidak melewati deadline voting
     */

    const isSuccessfulPayment =
      statusCode === "200" &&
      transactionStatus ===
        "settlement" &&
      (!fraudStatus ||
        fraudStatus ===
          "accept")

    if (
      isSuccessfulPayment
    ) {
      /*
       * ======================================================
       * CEK DEADLINE VOTING
       * ======================================================
       *
       * PENTING:
       *
       * Jangan menggunakan waktu webhook diterima.
       *
       * Yang diperiksa adalah settlement_time dari Midtrans.
       *
       * Contoh:
       *
       * Voting tutup:
       * 25 Oktober 2026 12:00:00 WIB
       *
       * settlement_time:
       * 25 Oktober 2026 11:59:59 WIB
       *
       * webhook masuk:
       * 25 Oktober 2026 12:00:30 WIB
       *
       * -> pembayaran tetap sah.
       *
       * Tetapi jika settlement_time:
       * 25 Oktober 2026 12:00:01 WIB
       *
       * -> pembayaran tidak dihitung sebagai vote.
       */

      const votingCloseAt =
        getVotingCloseAt()

      const settlementAt =
        parseMidtransTime(
          notification.settlement_time,
        )

      if (votingCloseAt) {
        /*
         * settlement_time wajib tersedia jika deadline
         * voting dikonfigurasi.
         */

        if (!settlementAt) {
          await connection.rollback()

          console.error(
            "MIDTRANS SETTLEMENT TIME TIDAK VALID:",
            {
              orderId,
              settlementTime:
                notification.settlement_time ??
                null,
            },
          )

          return NextResponse.json(
            {
              success: false,
              message:
                "Waktu settlement pembayaran tidak valid.",
            },
            { status: 400 },
          )
        }

        /*
         * ==================================================
         * TRANSAKSI HARUS DIBUAT SEBELUM DEADLINE
         * ==================================================
         *
         * Ini lapisan pengaman kedua.
         */

        const transactionCreatedAt =
          new Date(
            toIso(
              current.created_at,
            ),
          )

        if (
          transactionCreatedAt >=
          votingCloseAt
        ) {
          await connection.rollback()

          console.error(
            "TRANSAKSI DIBUAT SETELAH VOTING DITUTUP:",
            {
              orderId,
              transactionCreatedAt:
                transactionCreatedAt.toISOString(),
              votingCloseAt:
                votingCloseAt.toISOString(),
            },
          )

          return NextResponse.json(
            {
              success: false,
              message:
                "Transaksi dibuat setelah voting ditutup sehingga vote tidak dapat dihitung.",
            },
            { status: 409 },
          )
        }

        /*
         * ==================================================
         * SETTLEMENT HARUS SEBELUM / TEPAT DEADLINE
         * ==================================================
         */

        if (
          settlementAt >
          votingCloseAt
        ) {
          await connection.rollback()

          console.error(
            "PEMBAYARAN SETTLEMENT SETELAH VOTING DITUTUP:",
            {
              orderId,
              settlementTime:
                settlementAt.toISOString(),
              votingCloseAt:
                votingCloseAt.toISOString(),
            },
          )

          /*
           * Jangan mengubah PENDING menjadi PAID.
           *
           * Pembayaran memang telah settlement di Midtrans,
           * tetapi menurut aturan voting pembayaran tersebut
           * tidak boleh menghasilkan vote.
           *
           * Kondisi ini perlu direkonsiliasi oleh admin
           * karena dana sudah masuk Midtrans.
           */

          return NextResponse.json(
            {
              success: false,
              message:
                "Pembayaran diterima setelah voting ditutup sehingga vote tidak dihitung.",
              transaction: {
                orderId,
              },
              midtransStatus:
                "settlement_after_deadline",
            },
            { status: 409 },
          )
        }
      }

      /*
       * ======================================================
       * HANYA PENDING BOLEH MENJADI PAID
       * ======================================================
       */

      if (
        current.status !==
        "PENDING"
      ) {
        await connection.rollback()

        console.warn(
          "MIDTRANS SETTLEMENT TIDAK DAPAT MENGUBAH STATUS:",
          {
            orderId,
            currentStatus:
              current.status,
          },
        )

        return NextResponse.json({
          success: true,
          message:
            "Notifikasi settlement diterima tetapi status lokal sudah berubah.",
          transaction:
            mapTransaction(
              current,
            ),
          midtransStatus:
            "settlement",
        })
      }

      /*
       * ======================================================
       * PENDING -> PAID
       * ======================================================
       *
       * paid_at menggunakan settlement_time Midtrans,
       * bukan waktu webhook diterima.
       */

      const settlementDate =
        parseMidtransTime(
          notification.settlement_time,
        )

      const [updateResult] =
        await connection.execute<ResultSetHeader>(
          `
            UPDATE transactions
            SET
              status = 'PAID',
              paid_at = COALESCE(
                ?,
                NOW()
              ),
              updated_at = NOW()
            WHERE id = ?
              AND status = 'PENDING'
          `,
          [
            settlementDate ??
              new Date(),
            current.id,
          ],
        )

      if (
        updateResult.affectedRows !==
        1
      ) {
        await connection.rollback()

        console.error(
          "MIDTRANS UPDATE TO PAID FAILED:",
          orderId,
        )

        return NextResponse.json(
          {
            success: false,
            message:
              "Status transaksi gagal diperbarui.",
          },
          { status: 500 },
        )
      }

      /*
       * ======================================================
       * BACA DATA TERBARU
       * ======================================================
       */

      const [updatedRows] =
        await connection.execute<
          TransactionRow[]
        >(
          `
            SELECT
              id,
              order_id,
              team_id,
              voter_name,
              jumlah_vote,
              nominal,
              status,
              paid_at,
              created_at
            FROM transactions
            WHERE id = ?
            LIMIT 1
          `,
          [current.id],
        )

      if (
        !updatedRows.length
      ) {
        await connection.rollback()

        console.error(
          "MIDTRANS UPDATE BERHASIL TETAPI DATA TIDAK TERBACA:",
          orderId,
        )

        return NextResponse.json(
          {
            success: false,
            message:
              "Pembayaran berhasil tetapi transaksi gagal dibaca kembali.",
          },
          { status: 500 },
        )
      }

      const transaction =
        mapTransaction(
          updatedRows[0],
        )

      /*
       * ======================================================
       * COMMIT
       * ======================================================
       */

      await connection.commit()

      console.log(
        "MIDTRANS PAYMENT SETTLED:",
        {
          orderId,
          transactionId:
            notification.transaction_id ??
            null,
          amount:
            notificationAmount,
          voteQuantity:
            transaction.voteQuantity,
          teamId:
            transaction.teamId,
          paymentType:
            paymentType || null,
          fraudStatus:
            fraudStatus || null,
          settlementTime:
            notification.settlement_time ??
            null,
        },
      )

      return NextResponse.json({
        success: true,
        message:
          "Notifikasi pembayaran Midtrans berhasil diproses.",
        transaction,
        midtransStatus:
          "settlement",
        paymentType:
          paymentType || null,
        transactionId:
          notification.transaction_id ??
          null,
      })
    }

    /*
     * ========================================================
     * STATUS LAIN
     * ========================================================
     *
     * Status yang tidak dikenal tidak boleh dianggap PAID.
     */

    await connection.commit()

    console.warn(
      "MIDTRANS STATUS TIDAK DIPROSES:",
      {
        orderId,
        transactionStatus:
          transactionStatus ||
          null,
        statusCode:
          statusCode || null,
        paymentType:
          paymentType || null,
        fraudStatus:
          fraudStatus || null,
      },
    )

    return NextResponse.json({
      success: true,
      message:
        "Notifikasi Midtrans diterima tetapi belum menghasilkan pembayaran PAID.",
      transaction:
        mapTransaction(current),
      midtransStatus:
        transactionStatus ||
        "unknown",
    })
  } catch (error) {
    if (connection) {
      try {
        await connection.rollback()
      } catch (rollbackError) {
        console.error(
          "MIDTRANS ROLLBACK ERROR:",
          rollbackError,
        )
      }
    }

    console.error(
      "MIDTRANS NOTIFICATION ERROR:",
      error,
    )

    return NextResponse.json(
      {
        success: false,
        message:
          "Gagal memproses notifikasi pembayaran.",
        error:
          process.env.NODE_ENV ===
            "development" &&
          error instanceof Error
            ? error.message
            : undefined,
      },
      { status: 500 },
    )
  } finally {
    if (connection) {
      connection.release()
    }
  }
}