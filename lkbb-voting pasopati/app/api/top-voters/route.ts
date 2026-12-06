import { NextResponse } from "next/server"
import type { RowDataPacket } from "mysql2"
import pool from "@/lib/db"

export const dynamic = "force-dynamic"
export const runtime = "nodejs"

type TopVoterRow = RowDataPacket & {
  voter_name: string
  total_votes: number | string
  team_id: number
  team_name: string
  school: string
  category: "SD" | "SMP" | "SMA" | "PURNA"
  image: string | null
}

export async function GET() {
  try {
    const [rows] = await pool.query<TopVoterRow[]>(
      `
      WITH voter_totals AS (
        SELECT
          voter_name,
          SUM(jumlah_vote) AS total_votes
        FROM transactions
        WHERE status = 'PAID'
        GROUP BY voter_name
      ),

      voter_team_totals AS (
        SELECT
          voter_name,
          team_id,
          SUM(jumlah_vote) AS team_votes
        FROM transactions
        WHERE status = 'PAID'
        GROUP BY voter_name, team_id
      ),

      preferred_team AS (
        SELECT
          voter_name,
          team_id,
          ROW_NUMBER() OVER (
            PARTITION BY voter_name
            ORDER BY team_votes DESC, team_id ASC
          ) AS team_rank
        FROM voter_team_totals
      )

      SELECT
        vt.voter_name,
        vt.total_votes,
        t.id AS team_id,
        t.nama_pasukan AS team_name,
        t.sekolah AS school,
        t.tingkatan AS category,
        t.foto AS image
      FROM voter_totals vt
      INNER JOIN preferred_team pt
        ON pt.voter_name = vt.voter_name
       AND pt.team_rank = 1
      INNER JOIN teams t
        ON t.id = pt.team_id
      ORDER BY
        vt.total_votes DESC,
        vt.voter_name ASC
      LIMIT 50
      `,
    )

    const voters = rows.map((row, index) => ({
      rank: index + 1,
      name: row.voter_name,
      totalVotes: Number(row.total_votes),
      supportedTeam: {
        id: String(row.team_id),
        name: row.team_name,
        school: row.school,
        category: row.category,
        location: "",
        image: row.image ?? "",
        totalVotes: 0,
        percentage: 0,
        status: "ACTIVE" as const,
      },
    }))

    return NextResponse.json(
      {
        success: true,
        total: voters.length,
        voters,
      },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      },
    )
  } catch (error) {
    console.error("GET TOP VOTERS ERROR:", error)

    return NextResponse.json(
      {
        success: false,
        message: "Gagal mengambil data top voter.",
        error:
          process.env.NODE_ENV === "development" &&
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
  }
}