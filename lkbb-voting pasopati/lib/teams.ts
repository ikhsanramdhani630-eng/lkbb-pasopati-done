import type { RowDataPacket } from "mysql2"
import pool from "@/lib/db"
import type { Team } from "@/lib/types"

type TeamRow = RowDataPacket & {
  id: number
  nama_pasukan: string
  sekolah: string
  tingkatan: "SD" | "SMP" | "SMA"
  foto: string | null
  total_vote: number | string | null
}

type TrendingRow = RowDataPacket & {
  id: number
  nama_pasukan: string
  sekolah: string
  tingkatan: "SD" | "SMP" | "SMA"
  foto: string | null
  total_vote: number | string | null
  grand_total: number | string | null
}

export type TrendingTeam = Team & {
  rank: number
}

export async function getTeams(): Promise<Team[]> {
  const [rows] = await pool.query<TeamRow[]>(
    `
      SELECT
        t.id,
        t.nama_pasukan,
        t.sekolah,
        t.tingkatan,
        t.foto,
        COALESCE(
          SUM(
            CASE
              WHEN tr.status = 'PAID' THEN tr.jumlah_vote
              ELSE 0
            END
          ),
          0
        ) AS total_vote
      FROM teams t
      LEFT JOIN transactions tr
        ON tr.team_id = t.id
      WHERE t.tingkatan IN ('SD', 'SMP', 'SMA')
      GROUP BY
        t.id,
        t.nama_pasukan,
        t.sekolah,
        t.tingkatan,
        t.foto
      ORDER BY t.id ASC
    `,
  )

  const grandTotal = rows.reduce(
    (total, team) => total + Number(team.total_vote ?? 0),
    0,
  )

  return rows.map((team) => {
    const totalVotes = Number(team.total_vote ?? 0)

    return {
      id: String(team.id),
      name: team.nama_pasukan,
      school: team.sekolah,
      category: team.tingkatan,
      location: "",
      image: team.foto ?? "",
      totalVotes,
      percentage:
        grandTotal > 0
          ? (totalVotes / grandTotal) * 100
          : 0,
      status: "ACTIVE" as const,
    }
  })
}

export async function getTrendingTeams(): Promise<TrendingTeam[]> {
  const [rows] = await pool.query<TrendingRow[]>(
    `
      WITH team_votes AS (
        SELECT
          t.id,
          t.nama_pasukan,
          t.sekolah,
          t.tingkatan,
          t.foto,
          COALESCE(SUM(tr.jumlah_vote), 0) AS total_vote
        FROM teams t
        LEFT JOIN transactions tr
          ON tr.team_id = t.id
          AND tr.status = 'PAID'
        WHERE t.tingkatan IN ('SD', 'SMP', 'SMA')
        GROUP BY
          t.id,
          t.nama_pasukan,
          t.sekolah,
          t.tingkatan,
          t.foto
      ),
      ranked_teams AS (
        SELECT
          id,
          nama_pasukan,
          sekolah,
          tingkatan,
          foto,
          total_vote,
          SUM(total_vote) OVER () AS grand_total,
          ROW_NUMBER() OVER (
            PARTITION BY tingkatan
            ORDER BY total_vote DESC, id ASC
          ) AS team_rank
        FROM team_votes
      )
      SELECT
        id,
        nama_pasukan,
        sekolah,
        tingkatan,
        foto,
        total_vote,
        grand_total
      FROM ranked_teams
      WHERE team_rank = 1
      ORDER BY FIELD(tingkatan, 'SD', 'SMP', 'SMA')
    `,
  )

  return rows.map((team) => {
    const totalVotes = Number(team.total_vote ?? 0)
    const grandTotal = Number(team.grand_total ?? 0)

    return {
      rank: 1,
      id: String(team.id),
      name: team.nama_pasukan,
      school: team.sekolah,
      category: team.tingkatan,
      location: "",
      image: team.foto ?? "",
      totalVotes,
      percentage:
        grandTotal > 0
          ? (totalVotes / grandTotal) * 100
          : 0,
      status: "ACTIVE" as const,
    }
  })
}
