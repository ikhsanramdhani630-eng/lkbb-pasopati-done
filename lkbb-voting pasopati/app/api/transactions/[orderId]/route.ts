import { NextResponse } from "next/server"
import type {
  ResultSetHeader,
  RowDataPacket,
} from "mysql2"
import pool from "@/lib/db"
import { checkRateLimit } from "@/lib/rate-limit"
import type { VoteTransaction } from "@/lib/types"

export const dynamic = "force-dynamic"
export const runtime = "nodejs"

const ORDER_ID_PATTERN =
  /^LKBB-\d{8}-[A-Za-z0-9]{8,32}$/

const MIDTRANS_TIMEOUT_MS = 10_000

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

type MidtransStatusResponse = {
  order_id?: string
  transaction_id?: string
  transaction_status?: string
  payment_type?: string
  fraud_status?: string
  gross_amount?: string
  currency?: string
  status_code?: string
  status_message?: string
}

function toIso(value: Date | string | null): string {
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
    paidAt: row.paid_at
      ? toIso(row.paid_at)
      : null,
  }
}

function isValidOrderId(orderId: string): boolean {
  if (!orderId || orderId.length > 64) {
    return false
  }

  return ORDER_ID_PATTERN.test(orderId)
}

function rateLimitResponse(
  retryAfterSeconds: number,
  remaining: number,
) {
  return NextResponse.json(
    {
      success: false,
      message:
        "Terlalu banyak permintaan pemeriksaan status. Silakan coba lagi nanti.",
      retryAfterSeconds,
    },
    {
      status: 429,
      headers: {
        "Retry-After": String(
          retryAfterSeconds,
        ),
        "X-RateLimit-Remaining": String(
          remaining,
        ),
        "Cache-Control": "no-store",
      },
    },
  )
}

async function getTransactionByOrderId(
  orderId: string,
) {
  const [rows] =
    await pool.execute<TransactionRow[]>(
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
      `,
      [orderId],
    )

  return rows[0] ?? null
}

async function checkAndSyncPaymentStatus(
  orderId: string,
) {
  /*
   * ============================================================
   * RATE LIMIT
   * ============================================================
   *
   * Satu order hanya boleh diperiksa beberapa kali
   * dalam satu window agar endpoint tidak dapat
   * dipanggil terus-menerus.
   */

  const rateLimit =
    checkRateLimit(
      `payment-status:${orderId}`,
    )

  if (!rateLimit.allowed) {
    return rateLimitResponse(
      rateLimit.retryAfterSeconds,
      rateLimit.remaining,
    )
  }

  /*
   * ============================================================
   * AMBIL TRANSAKSI
   * ============================================================
   */

  const current =
    await getTransactionByOrderId(orderId)

  if (!current) {
    return NextResponse.json(
      {
        success: false,
        message: "Transaksi tidak ditemukan.",
      },
      {
        status: 404,
        headers: {
          "Cache-Control": "no-store",
        },
      },
    )
  }

  /*
   * ============================================================
   * JIKA SUDAH PAID
   * ============================================================
   *
   * Webhook Midtrans mungkin sudah lebih dahulu
   * mengubah transaksi menjadi PAID.
   *
   * Tidak perlu memanggil Midtrans lagi.
   */

  if (current.status === "PAID") {
    return NextResponse.json(
      {
        success: true,
        message: "Transaksi sudah PAID.",
        transaction:
          mapTransaction(current),
        midtransStatus: "settlement",
      },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      },
    )
  }

  /*
   * ============================================================
   * ENVIRONMENT MIDTRANS
   * ============================================================
   */

  const serverKey =
    process.env.MIDTRANS_SERVER_KEY?.trim()

  if (!serverKey) {
    return NextResponse.json(
      {
        success: false,
        message:
          "MIDTRANS_SERVER_KEY belum dikonfigurasi.",
      },
      {
        status: 500,
        headers: {
          "Cache-Control": "no-store",
        },
      },
    )
  }

  const environmentValue =
    process.env.MIDTRANS_IS_PRODUCTION
      ?.trim()
      .toLowerCase()

  /*
   * Production wajib menentukan environment
   * secara eksplisit agar tidak salah menggunakan
   * Sandbox ketika deployment.
   */

  if (
    process.env.NODE_ENV === "production" &&
    environmentValue !== "true" &&
    environmentValue !== "false"
  ) {
    return NextResponse.json(
      {
        success: false,
        message:
          "MIDTRANS_IS_PRODUCTION belum dikonfigurasi dengan benar.",
      },
      {
        status: 500,
        headers: {
          "Cache-Control": "no-store",
        },
      },
    )
  }

  const isProduction =
    environmentValue === "true"

  const midtransBaseUrl =
    isProduction
      ? "https://api.midtrans.com"
      : "https://api.sandbox.midtrans.com"

  /*
   * ============================================================
   * GET STATUS KE MIDTRANS
   * ============================================================
   */

  const midtransStatusUrl =
    `${midtransBaseUrl}/v2/${encodeURIComponent(
      orderId,
    )}/status`

  const authorization =
    Buffer.from(
      `${serverKey}:`,
    ).toString("base64")

  let midtransStatus:
    MidtransStatusResponse

  try {
    const response =
      await fetch(
        midtransStatusUrl,
        {
          method: "GET",
          headers: {
            Accept: "application/json",
            Authorization:
              `Basic ${authorization}`,
          },
          cache: "no-store",
          signal:
            AbortSignal.timeout(
              MIDTRANS_TIMEOUT_MS,
            ),
        },
      )

    const responseBody =
      (await response
        .json()
        .catch(() => null)) as
        | MidtransStatusResponse
        | {
            status_code?: string
            status_message?: string
          }
        | null

    if (!response.ok) {
      console.error(
        "MIDTRANS GET STATUS HTTP ERROR:",
        {
          orderId,
          httpStatus:
            response.status,
          statusCode:
            responseBody &&
            "status_code" in
              responseBody
              ? responseBody.status_code
              : null,
          statusMessage:
            responseBody &&
            "status_message" in
              responseBody
              ? responseBody.status_message
              : null,
        },
      )

      return NextResponse.json(
        {
          success: false,
          message:
            "Status pembayaran belum tersedia di Midtrans. Silakan selesaikan pembayaran QRIS terlebih dahulu.",
          transaction:
            mapTransaction(current),
          midtransStatus: "unknown",
        },
        {
          status: 409,
          headers: {
            "Cache-Control": "no-store",
          },
        },
      )
    }

    midtransStatus =
      responseBody as MidtransStatusResponse
  } catch (midtransError) {
    console.error(
      "MIDTRANS GET STATUS ERROR:",
      midtransError,
    )

    return NextResponse.json(
      {
        success: false,
        message:
          "Status pembayaran belum tersedia di Midtrans. Silakan selesaikan pembayaran QRIS terlebih dahulu.",
        transaction:
          mapTransaction(current),
      },
      {
        status: 409,
        headers: {
          "Cache-Control": "no-store",
        },
      },
    )
  }

  /*
   * ============================================================
   * VALIDASI ORDER ID DARI MIDTRANS
   * ============================================================
   */

  const responseOrderId =
    typeof midtransStatus.order_id ===
    "string"
      ? midtransStatus.order_id.trim()
      : ""

  if (
    !responseOrderId ||
    responseOrderId !== orderId
  ) {
    console.error(
      "MIDTRANS ORDER ID MISMATCH:",
      {
        requestedOrderId: orderId,
        responseOrderId:
          responseOrderId || null,
      },
    )

    return NextResponse.json(
      {
        success: false,
        message:
          "Order ID pembayaran tidak cocok.",
      },
      {
        status: 400,
        headers: {
          "Cache-Control": "no-store",
        },
      },
    )
  }

  /*
   * ============================================================
   * BACA RESPONSE MIDTRANS
   * ============================================================
   */

  const paymentType =
    typeof midtransStatus.payment_type ===
    "string"
      ? midtransStatus.payment_type
          .trim()
          .toLowerCase()
      : ""

  const statusCode =
    typeof midtransStatus.status_code ===
    "string"
      ? midtransStatus.status_code.trim()
      : ""

  const transactionStatus =
    typeof midtransStatus.transaction_status ===
    "string"
      ? midtransStatus.transaction_status
          .trim()
          .toLowerCase()
      : ""

  const statusMessage =
    typeof midtransStatus.status_message ===
    "string"
      ? midtransStatus.status_message.trim()
      : ""

  const currency =
    typeof midtransStatus.currency ===
    "string"
      ? midtransStatus.currency
          .trim()
          .toUpperCase()
      : ""

  /*
   * ============================================================
   * VALIDASI STATUS API MIDTRANS
   * ============================================================
   *
   * status_code = 200 berarti request Get Status
   * berhasil diproses.
   *
   * transaction_status tetap menjadi penentu
   * status pembayaran.
   */

  if (statusCode !== "200") {
    console.warn(
      "MIDTRANS STATUS CODE TIDAK 200:",
      {
        orderId,
        statusCode:
          statusCode || null,
        statusMessage:
          statusMessage || null,
      },
    )

    return NextResponse.json(
      {
        success: false,
        message:
          "Status pembayaran belum dapat dikonfirmasi dari Midtrans.",
        transaction:
          mapTransaction(current),
        midtransStatus:
          transactionStatus || "unknown",
        statusCode:
          statusCode || null,
        statusMessage:
          statusMessage || null,
      },
      {
        status: 409,
        headers: {
          "Cache-Control": "no-store",
        },
      },
    )
  }

  /*
   * ============================================================
   * VALIDASI CURRENCY
   * ============================================================
   *
   * Jika Midtrans mengirim currency, harus IDR.
   */

  if (
    currency &&
    currency !== "IDR"
  ) {
    console.error(
      "MIDTRANS CURRENCY MISMATCH:",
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
      {
        status: 400,
        headers: {
          "Cache-Control": "no-store",
        },
      },
    )
  }

  /*
   * ============================================================
   * VALIDASI STATUS TRANSAKSI
   * ============================================================
   *
   * Untuk pembayaran QRIS, settlement berarti
   * pembayaran berhasil.
   */

  if (
    transactionStatus !==
    "settlement"
  ) {
    console.log(
      "MIDTRANS PAYMENT BELUM SETTLEMENT:",
      {
        orderId,
        transactionStatus:
          transactionStatus || null,
        statusCode:
          statusCode || null,
        statusMessage:
          statusMessage || null,
        paymentType,
      },
    )

    let message =
      "Pembayaran belum berhasil. Silakan selesaikan pembayaran QRIS terlebih dahulu."

    if (
      transactionStatus ===
      "deny"
    ) {
      message =
        "Pembayaran QRIS ditolak oleh sistem pembayaran."
    } else if (
      transactionStatus ===
      "expire"
    ) {
      message =
        "Transaksi QRIS sudah kedaluwarsa. Silakan buat transaksi baru."
    } else if (
      transactionStatus ===
      "cancel"
    ) {
      message =
        "Transaksi QRIS dibatalkan."
    } else if (
      transactionStatus ===
      "failure"
    ) {
      message =
        "Pembayaran QRIS gagal diproses oleh sistem Midtrans."
    }

    return NextResponse.json(
      {
        success: false,
        message,
        transaction:
          mapTransaction(current),
        midtransStatus:
          transactionStatus ||
          "unknown",
        statusCode:
          statusCode || null,
        statusMessage:
          statusMessage || null,
        paymentType,
      },
      {
        status: 409,
        headers: {
          "Cache-Control": "no-store",
        },
      },
    )
  }

  /*
   * ============================================================
   * VALIDASI FRAUD STATUS
   * ============================================================
   *
   * QRIS dapat tidak mengirim fraud_status.
   *
   * Jika field tersedia, hanya ACCEPT yang aman.
   */

  const fraudStatus =
    typeof midtransStatus.fraud_status ===
    "string"
      ? midtransStatus.fraud_status
          .trim()
          .toLowerCase()
      : ""

  if (
    fraudStatus &&
    fraudStatus !== "accept"
  ) {
    console.warn(
      "MIDTRANS FRAUD STATUS TIDAK ACCEPT:",
      {
        orderId,
        fraudStatus,
      },
    )

    return NextResponse.json(
      {
        success: false,
        message:
          "Pembayaran belum dapat dikonfirmasi karena status keamanan transaksi tidak sesuai.",
        transaction:
          mapTransaction(current),
        midtransStatus:
          transactionStatus,
        fraudStatus,
        statusCode:
          statusCode || null,
        statusMessage:
          statusMessage || null,
      },
      {
        status: 409,
        headers: {
          "Cache-Control": "no-store",
        },
      },
    )
  }

  /*
   * ============================================================
   * VALIDASI NOMINAL MIDTRANS
   * ============================================================
   */

  const midtransAmount =
    Number(
      midtransStatus.gross_amount,
    )

  if (
    !Number.isSafeInteger(
      midtransAmount,
    ) ||
    midtransAmount < 1
  ) {
    console.error(
      "MIDTRANS GROSS AMOUNT INVALID:",
      {
        orderId,
        midtransAmount,
      },
    )

    return NextResponse.json(
      {
        success: false,
        message:
          "Nominal pembayaran dari Midtrans tidak valid.",
      },
      {
        status: 400,
        headers: {
          "Cache-Control": "no-store",
        },
      },
    )
  }

  /*
   * ============================================================
   * LOCK TRANSAKSI
   * ============================================================
   *
   * Webhook Midtrans dan tombol cek status
   * bisa terjadi hampir bersamaan.
   *
   * FOR UPDATE memastikan transaksi yang sama
   * tidak diproses secara bersamaan.
   */

  const connection =
    await pool.getConnection()

  try {
    await connection.beginTransaction()

    const [lockedRows] =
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

    if (!lockedRows.length) {
      await connection.rollback()

      return NextResponse.json(
        {
          success: false,
          message:
            "Transaksi tidak ditemukan.",
        },
        {
          status: 404,
          headers: {
            "Cache-Control": "no-store",
          },
        },
      )
    }

    const lockedTransaction =
      lockedRows[0]

    /*
     * ==========================================================
     * CEK ULANG STATUS DATABASE
     * ==========================================================
     */

    if (
      lockedTransaction.status ===
      "PAID"
    ) {
      await connection.commit()

      return NextResponse.json(
        {
          success: true,
          message:
            "Transaksi sudah PAID.",
          transaction:
            mapTransaction(
              lockedTransaction,
            ),
          midtransStatus:
            transactionStatus,
          paymentType,
          fraudStatus,
          transactionId:
            midtransStatus.transaction_id ??
            null,
        },
        {
          headers: {
            "Cache-Control": "no-store",
          },
        },
      )
    }

    /*
     * ==========================================================
     * HANYA PENDING YANG BOLEH MENJADI PAID
     * ==========================================================
     */

    if (
      lockedTransaction.status !==
      "PENDING"
    ) {
      await connection.rollback()

      return NextResponse.json(
        {
          success: false,
          message:
            `Transaksi tidak dapat diproses karena statusnya ${lockedTransaction.status}.`,
          transaction:
            mapTransaction(
              lockedTransaction,
            ),
        },
        {
          status: 409,
          headers: {
            "Cache-Control": "no-store",
          },
        },
      )
    }

    /*
     * ==========================================================
     * VALIDASI NOMINAL SETELAH LOCK
     * ==========================================================
     *
     * Ini penting untuk mencegah kondisi race:
     *
     * database nominal berubah setelah pengecekan awal
     * tetapi sebelum transaksi diubah menjadi PAID.
     */

    const databaseAmount =
      Number(
        lockedTransaction.nominal,
      )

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
        {
          status: 500,
          headers: {
            "Cache-Control": "no-store",
          },
        },
      )
    }

    if (
      midtransAmount !==
      databaseAmount
    ) {
      await connection.rollback()

      console.error(
        "MIDTRANS GROSS AMOUNT MISMATCH:",
        {
          orderId,
          databaseAmount,
          midtransAmount,
        },
      )

      return NextResponse.json(
        {
          success: false,
          message:
            "Nominal pembayaran tidak sesuai dengan transaksi.",
        },
        {
          status: 400,
          headers: {
            "Cache-Control": "no-store",
          },
        },
      )
    }

    /*
     * ==========================================================
     * UPDATE PENDING -> PAID
     * ==========================================================
     */

    const [updateResult] =
      await connection.execute<
        ResultSetHeader
      >(
        `
          UPDATE transactions
          SET
            status = 'PAID',
            paid_at = NOW(),
            updated_at = NOW()
          WHERE id = ?
            AND status = 'PENDING'
        `,
        [lockedTransaction.id],
      )

    if (
      updateResult.affectedRows !== 1
    ) {
      await connection.rollback()

      console.error(
        "MIDTRANS UPDATE TIDAK BERHASIL:",
        orderId,
      )

      return NextResponse.json(
        {
          success: false,
          message:
            "Status transaksi gagal diperbarui.",
        },
        {
          status: 500,
          headers: {
            "Cache-Control": "no-store",
          },
        },
      )
    }

    /*
     * ==========================================================
     * AMBIL DATA TRANSAKSI TERBARU
     * ==========================================================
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
        [lockedTransaction.id],
      )

    if (!updatedRows.length) {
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
        {
          status: 500,
          headers: {
            "Cache-Control": "no-store",
          },
        },
      )
    }

    const transaction =
      mapTransaction(
        updatedRows[0],
      )

    /*
     * ==========================================================
     * COMMIT
     * ==========================================================
     */

    await connection.commit()

    /*
     * ==========================================================
     * LOG
     * ==========================================================
     */

    console.log(
      "MIDTRANS PAYMENT CONFIRMED:",
      {
        orderId,
        transactionId:
          midtransStatus.transaction_id ??
          null,
        amount: midtransAmount,
        paymentType,
        fraudStatus:
          fraudStatus || null,
        transactionStatus,
      },
    )

    /*
     * ==========================================================
     * RESPONSE BERHASIL
     * ==========================================================
     */

    return NextResponse.json(
      {
        success: true,
        message:
          "Pembayaran berhasil dikonfirmasi dari Midtrans.",
        transaction,
        midtransStatus:
          transactionStatus,
        paymentType,
        fraudStatus:
          fraudStatus || null,
        transactionId:
          midtransStatus.transaction_id ??
          null,
      },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      },
    )
  } catch (error) {
    try {
      await connection.rollback()
    } catch (rollbackError) {
      console.error(
        "ROLLBACK ERROR:",
        rollbackError,
      )
    }

    console.error(
      "CHECK MIDTRANS PAYMENT ERROR:",
      error,
    )

    return NextResponse.json(
      {
        success: false,
        message:
          "Gagal memeriksa status pembayaran.",
        error:
          process.env.NODE_ENV ===
            "development" &&
          error instanceof Error
            ? error.message
            : undefined,
      },
      {
        status: 500,
        headers: {
          "Cache-Control": "no-store",
        },
      },
    )
  } finally {
    connection.release()
  }
}

/*
 * ==============================================================
 * GET
 * ==============================================================
 *
 * GET /api/transactions/[orderId]
 *
 * Digunakan frontend untuk memeriksa status
 * pembayaran langsung ke Midtrans.
 */

export async function GET(
  _request: Request,
  {
    params,
  }: {
    params: Promise<{
      orderId: string
    }>
  },
) {
  const {
    orderId: rawOrderId,
  } = await params

  const orderId =
    typeof rawOrderId === "string"
      ? rawOrderId.trim()
      : ""

  if (!isValidOrderId(orderId)) {
    return NextResponse.json(
      {
        success: false,
        message:
          "Order ID tidak valid.",
      },
      {
        status: 400,
        headers: {
          "Cache-Control": "no-store",
        },
      },
    )
  }

  return checkAndSyncPaymentStatus(
    orderId,
  )
}

/*
 * ==============================================================
 * PATCH
 * ==============================================================
 *
 * Tetap dipertahankan agar fungsi lama
 * di VotingProvider tidak rusak.
 *
 * PATCH tidak menerima nominal,
 * jumlah vote, atau status dari client.
 *
 * PATCH hanya melakukan pengecekan status
 * asli ke Midtrans.
 */

export async function PATCH(
  _request: Request,
  {
    params,
  }: {
    params: Promise<{
      orderId: string
    }>
  },
) {
  const {
    orderId: rawOrderId,
  } = await params

  const orderId =
    typeof rawOrderId === "string"
      ? rawOrderId.trim()
      : ""

  if (!isValidOrderId(orderId)) {
    return NextResponse.json(
      {
        success: false,
        message:
          "Order ID tidak valid.",
      },
      {
        status: 400,
        headers: {
          "Cache-Control": "no-store",
        },
      },
    )
  }

  return checkAndSyncPaymentStatus(
    orderId,
  )
}