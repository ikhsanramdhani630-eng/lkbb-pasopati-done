import { NextResponse } from "next/server"
import type { RowDataPacket } from "mysql2"
import pool from "@/lib/db"

export const dynamic = "force-dynamic"
export const runtime = "nodejs"

type GiftRow = RowDataPacket & {
  id: string
  team_id: string
  team_name: string
  voter_name: string
  jumlah_vote: number | string
  confirmed_at: number | string
}

export async function GET() {
  const headers = {
    "Cache-Control": "no-store, max-age=0",
  }

  try {
    const [rows] = await pool.query<GiftRow[]>(`
      SELECT
        CAST(tr.id AS CHAR) AS id,
        CAST(tr.team_id AS CHAR) AS team_id,
        t.nama_pasukan AS team_name,
        tr.voter_name,
        tr.jumlah_vote,
        UNIX_TIMESTAMP(
          COALESCE(
            tr.updated_at,
            tr.paid_at,
            tr.created_at
          )
        ) * 1000 AS confirmed_at
      FROM transactions tr
      INNER JOIN teams t
        ON t.id = tr.team_id
      WHERE tr.status = 'PAID'
        AND COALESCE(
          tr.updated_at,
          tr.paid_at,
          tr.created_at
        ) >= DATE_SUB(
          CURRENT_TIMESTAMP(),
          INTERVAL 90 SECOND
        )
      ORDER BY
        COALESCE(
          tr.updated_at,
          tr.paid_at,
          tr.created_at
        ) DESC,
        tr.id DESC
      LIMIT 100
    `)

    const gifts = rows.reverse().flatMap((row) => {
      const amount = Number(row.jumlah_vote)
      const timestamp = Number(row.confirmed_at)

      if (
        !Number.isSafeInteger(amount) ||
        amount < 1 ||
        !Number.isFinite(timestamp)
      ) {
        return []
      }

      return [
        {
          id: `vote-${row.id}`,
          teamId: row.team_id,
          teamName: row.team_name,
          voterName:
            row.voter_name.trim().slice(0, 48) ||
            "Pendukung",
          amount,
          timestamp,
        },
      ]
    })

    return NextResponse.json(
      {
        success: true,
        gifts,
      },
      { headers },
    )
  } catch (error) {
    console.error("VOTE GIFT FEED ERROR:", error)

    return NextResponse.json(
      {
        success: false,
        gifts: [],
        message:
          "Notifikasi vote sementara tidak tersedia.",
      },
      {
        status: 503,
        headers,
      },
    )
  }
}