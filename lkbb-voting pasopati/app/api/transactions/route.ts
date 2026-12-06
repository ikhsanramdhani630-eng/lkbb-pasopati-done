import { randomUUID } from "node:crypto"
import { isIP } from "node:net"
import { NextResponse } from "next/server"
import type { ResultSetHeader, RowDataPacket } from "mysql2"
import pool from "@/lib/db"
import { VOTE_PRICE } from "@/lib/constants"
import { createSnapToken } from "@/lib/midtrans"
import { checkRateLimit } from "@/lib/rate-limit"
import type { VoteTransaction } from "@/lib/types"

export const dynamic = "force-dynamic"
export const runtime = "nodejs"

type TeamRow = RowDataPacket & {
  id: number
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

function toIso(value: Date | string | null) {
  if (!value) {
    return new Date().toISOString()
  }

  if (value instanceof Date) {
    return value.toISOString()
  }

  return new Date(value).toISOString()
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

function getVotingCloseAt() {
  const raw = process.env.VOTING_CLOSE_AT?.trim()

  if (!raw) {
    return null
  }

  const closeAt = new Date(raw)

  if (Number.isNaN(closeAt.getTime())) {
    throw new Error(
      "VOTING_CLOSE_AT tidak valid. Gunakan format ISO, misalnya 2026-10-25T12:00:00+07:00.",
    )
  }

  return closeAt
}

function formatVotingCloseAt(closeAt: Date) {
  return closeAt.toLocaleString("id-ID", {
    timeZone: "Asia/Jakarta",
    dateStyle: "long",
    timeStyle: "medium",
  })
}

function createServerOrderId() {
  const date = new Date()
    .toISOString()
    .slice(0, 10)
    .replaceAll("-", "")

  const unique = randomUUID()
    .replaceAll("-", "")
    .slice(0, 12)
    .toUpperCase()

  return `LKBB-${date}-${unique}`
}

function getClientIp(request: Request) {
  /*
   * ============================================================
   * CLIENT IP
   * ============================================================
   *
   * Aplikasi berjalan di belakang ngrok.
   *
   * Prioritas:
   *
   * 1. X-Real-IP
   *    Digunakan apabila proxy tepercaya seperti ngrok
   *    meneruskan IP asli client melalui header ini.
   *
   * 2. X-Forwarded-For
   *    Digunakan sebagai fallback.
   *    Jika terdapat beberapa IP, gunakan IP paling kanan
   *    yang valid.
   *
   * Jangan menggunakan entry pertama X-Forwarded-For
   * karena nilai tersebut dapat berasal dari client.
   */

  // ============================================================
  // PRIORITAS 1: X-REAL-IP
  // ============================================================

  const realIp =
    request.headers.get("x-real-ip")?.trim()

  if (realIp && isIP(realIp)) {
    return realIp
  }

  // ============================================================
  // PRIORITAS 2: X-FORWARDED-FOR
  // ============================================================

  const forwardedFor =
    request.headers.get("x-forwarded-for")

  if (forwardedFor) {
    const forwardedIps = forwardedFor
      .split(",")
      .map((ip) => ip.trim())
      .filter(Boolean)

    /*
     * Ambil IP paling kanan yang valid.
     *
     * Dengan proxy tepercaya yang menambahkan IP client
     * ke bagian akhir chain, ini menghindari nilai palsu
     * yang sengaja diletakkan di bagian awal oleh client.
     */

    for (
      let index = forwardedIps.length - 1;
      index >= 0;
      index -= 1
    ) {
      const candidate = forwardedIps[index]

      if (candidate && isIP(candidate)) {
        return candidate
      }
    }
  }

  // ============================================================
  // FALLBACK
  // ============================================================

  return "unknown"
}

export async function POST(request: Request) {
  /*
   * ============================================================
   * RATE LIMIT / ANTI-SPAM
   * ============================================================
   *
   * Satu alamat IP dibatasi maksimal 10 request
   * dalam waktu 10 menit.
   *
   * Tujuannya mencegah seseorang menembak endpoint
   * pembuatan transaksi berkali-kali dari browser.
   */

  const clientIp = getClientIp(request)

  const rateLimit =
    checkRateLimit(clientIp)

  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        success: false,
        message:
          "Terlalu banyak percobaan. Silakan tunggu beberapa menit sebelum mencoba lagi.",
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(
            rateLimit.retryAfterSeconds,
          ),
        },
      },
    )
  }

  let votingCloseAt: Date | null

  try {
    votingCloseAt = getVotingCloseAt()
  } catch (configurationError) {
    console.error(
      "VOTING CLOSE CONFIGURATION ERROR:",
      configurationError,
    )

    return NextResponse.json(
      {
        success: false,
        message:
          "Waktu penutupan voting belum dikonfigurasi dengan benar.",
      },
      { status: 500 },
    )
  }

  const requestReceivedAt = new Date()

  if (votingCloseAt && requestReceivedAt >= votingCloseAt) {
    return NextResponse.json(
      {
        success: false,
        message:
          `Voting sudah ditutup pada ${formatVotingCloseAt(votingCloseAt)} WIB. Transaksi baru tidak dapat dibuat.`,
      },
      { status: 410 },
    )
  }

  try {
    const body = (await request.json()) as {
      teamId?: string | number
      voterName?: string
      voteQuantity?: number
    }

    // ==============================
    // AMBIL DATA REQUEST
    // ==============================

    const rawTeamId =
      typeof body.teamId === "string" ||
      typeof body.teamId === "number"
        ? String(body.teamId)
        : ""

    const teamId = Number(rawTeamId)

    const voterName =
      typeof body.voterName === "string"
        ? body.voterName.trim()
        : ""

    const voteQuantity = body.voteQuantity

    // ==============================
    // VALIDASI TEAM ID
    // ==============================

    if (
      !Number.isInteger(teamId) ||
      teamId < 1
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "ID pasukan tidak valid.",
        },
        { status: 400 },
      )
    }

    // ==============================
    // VALIDASI NAMA VOTER
    // ==============================

    if (!voterName) {
      return NextResponse.json(
        {
          success: false,
          message: "Nama voter wajib diisi.",
        },
        { status: 400 },
      )
    }

    if (voterName.length > 255) {
      return NextResponse.json(
        {
          success: false,
          message: "Nama voter terlalu panjang.",
        },
        { status: 400 },
      )
    }

    // ==============================
    // VALIDASI JUMLAH VOTE
    // ==============================

    if (
      typeof voteQuantity !== "number" ||
      !Number.isSafeInteger(voteQuantity) ||
      voteQuantity < 1
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Jumlah vote minimal 1 dan harus berupa bilangan bulat.",
        },
        { status: 400 },
      )
    }

    // ==============================
    // HITUNG TOTAL PEMBAYARAN
    // Rp1.000 / vote
    // ==============================

    const amount =
      voteQuantity * VOTE_PRICE

    if (
      !Number.isSafeInteger(amount) ||
      amount > 2_147_483_647
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Jumlah vote terlalu besar.",
        },
        { status: 400 },
      )
    }

    // ==============================
    // CEK PASUKAN DI DATABASE
    // ==============================

    const [teamRows] =
      await pool.execute<TeamRow[]>(
        `
          SELECT id
          FROM teams
          WHERE id = ?
            AND tingkatan IN ('SD', 'SMP', 'SMA')
          LIMIT 1
        `,
        [teamId],
      )

    if (!teamRows.length) {
      return NextResponse.json(
        {
          success: false,
          message: "Pasukan tidak ditemukan.",
        },
        { status: 404 },
      )
    }

    // ==============================
    // CEK DEADLINE SEKALI LAGI
    // ==============================
    //
    // Request yang tiba sangat dekat dengan deadline
    // harus diperiksa kembali tepat sebelum transaksi
    // dibuat agar tidak ada transaksi baru yang lolos
    // setelah voting ditutup.
    // ==============================

    const transactionCreatedAt = new Date()

    if (votingCloseAt && transactionCreatedAt >= votingCloseAt) {
      return NextResponse.json(
        {
          success: false,
          message:
            `Voting sudah ditutup pada ${formatVotingCloseAt(votingCloseAt)} WIB. Transaksi baru tidak dapat dibuat.`,
        },
        { status: 410 },
      )
    }

    const remainingSeconds = votingCloseAt
      ? Math.max(
          0,
          Math.floor(
            (votingCloseAt.getTime() -
              transactionCreatedAt.getTime()) /
              1000,
          ),
        )
      : null

    // ==============================
    // BUAT ORDER ID UNIK
    // ==============================

    const orderId = createServerOrderId()

    // ==============================
    // SIMPAN TRANSAKSI PENDING
    // ==============================

    const [result] =
      await pool.execute<ResultSetHeader>(
        `
          INSERT INTO transactions (
            order_id,
            team_id,
            voter_name,
            jumlah_vote,
            nominal,
            status,
            paid_at,
            created_at,
            updated_at
          )
          VALUES (
            ?,
            ?,
            ?,
            ?,
            ?,
            'PENDING',
            NULL,
            NOW(),
            NOW()
          )
        `,
        [
          orderId,
          teamId,
          voterName,
          voteQuantity,
          amount,
        ],
      )

    // ==============================
    // BUAT SNAP TOKEN MIDTRANS
    // ==============================

    /*
      Transaksi PENDING tidak langsung dihapus
      apabila request Midtrans gagal.

      Hal ini mencegah kondisi ketika transaksi
      sebenarnya sudah tercatat di Midtrans,
      tetapi respons dari Midtrans gagal diterima
      oleh server kita.

      Webhook Midtrans masih dapat menggunakan
      order_id tersebut untuk memperbarui transaksi.
    */

    const snapToken =
      await createSnapToken({
        orderId,
        teamId: String(teamId),
        voterName,
        voteQuantity,
        grossAmount: amount,
      })

    // ==============================
    // AMBIL TRANSAKSI TERBARU
    // ==============================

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
          WHERE id = ?
          LIMIT 1
        `,
        [result.insertId],
      )

    if (!rows.length) {
      throw new Error(
        "Transaksi berhasil dibuat tetapi gagal dibaca kembali.",
      )
    }

    // ==============================
    // KIRIM DATA KE FRONTEND
    // ==============================

    return NextResponse.json(
      {
        success: true,
        message:
          "Transaksi pembayaran berhasil dibuat.",
        transaction:
          mapTransaction(rows[0]),
        snapToken,
        votingCloseAt:
          votingCloseAt?.toISOString() ?? null,
        votingRemainingSeconds:
          remainingSeconds,
      },
      { status: 201 },
    )
  } catch (error) {
    console.error(
      "CREATE MIDTRANS TRANSACTION ERROR:",
      error,
    )

    /*
      Jangan menghapus transaksi PENDING di sini.

      Jika request ke Midtrans mengalami timeout
      atau masalah jaringan, transaksi bisa saja
      sebenarnya sudah berhasil dibuat di Midtrans.

      Webhook Midtrans nantinya membutuhkan
      order_id tersebut untuk mengubah status
      transaksi menjadi PAID.
    */

    return NextResponse.json(
      {
        success: false,
        message:
          "Gagal membuat transaksi pembayaran.",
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