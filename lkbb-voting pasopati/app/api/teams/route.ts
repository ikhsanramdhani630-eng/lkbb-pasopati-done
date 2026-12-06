import { NextResponse } from "next/server"
import { getTeams } from "@/lib/teams"

export const dynamic = "force-dynamic"
export const runtime = "nodejs"

export async function GET() {
  try {
    const teams = await getTeams()

    return NextResponse.json({
      success: true,
      total: teams.length,
      teams,
    })
  } catch (error) {
    console.error(
      "GET TEAMS ERROR:",
      error,
    )

    return NextResponse.json(
      {
        success: false,
        message:
          "Gagal mengambil data peserta.",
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