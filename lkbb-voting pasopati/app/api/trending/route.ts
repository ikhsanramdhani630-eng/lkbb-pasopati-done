import { NextResponse } from "next/server"
import { getTrendingTeams } from "@/lib/teams"

export const dynamic = "force-dynamic"

export async function GET() {
  try {
    const trending = await getTrendingTeams()

    return NextResponse.json({
      success: true,
      total: trending.length,
      trending,
    })
  } catch (error) {
    console.error("TRENDING API ERROR:", error)

    return NextResponse.json(
      {
        success: false,
        message: "Gagal mengambil data trending.",
        error:
          error instanceof Error
            ? error.message
            : "Unknown database error",
      },
      {
        status: 500,
      },
    )
  }
}