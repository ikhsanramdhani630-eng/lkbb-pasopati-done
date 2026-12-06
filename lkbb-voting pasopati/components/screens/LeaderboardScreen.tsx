"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import type { Category, Team } from "@/lib/types"
import Countdown from "../common/Countdown"
import GoldPanel from "../common/GoldPanel"
import SectionTitle from "../common/SectionTitle"
import TeamFilter from "../teams/TeamFilter"
import LeaderboardList from "../leaderboard/LeaderboardList"
import Podium from "../leaderboard/Podium"
import { useVoteGiftTrigger } from "@/hooks/useVoteGiftTrigger"

interface TeamsResponse {
  success: boolean
  total: number
  teams: Team[]
  message?: string
}

export default function LeaderboardScreen() {
  const [teams, setTeams] = useState<Team[]>([])
  const [category, setCategory] = useState<Category>("SD")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useVoteGiftTrigger({ teams, threshold: 10 })

  const loadTeams = useCallback(async () => {
    try {
      const response = await fetch("/api/teams", {
        cache: "no-store",
      })

      const data: TeamsResponse = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Gagal mengambil data peserta.")
      }

      setTeams(Array.isArray(data.teams) ? data.teams : [])
      setError("")
    } catch (err) {
      console.error("LEADERBOARD ERROR:", err)

      setError(
        err instanceof Error
          ? err.message
          : "Gagal mengambil data peringkat.",
      )
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadTeams()

    // Refresh ranking otomatis setiap 5 detik
    const interval = setInterval(() => {
      loadTeams()
    }, 5000)

    return () => clearInterval(interval)
  }, [loadTeams])

  const ranked = useMemo(() => {
    return teams
      .filter((team) => team.category === category)
      .sort((a, b) => {
        const voteDifference = b.totalVotes - a.totalVotes

        if (voteDifference !== 0) {
          return voteDifference
        }

        return Number(a.id) - Number(b.id)
      })
  }, [teams, category])

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <GoldPanel className="mx-auto max-w-md p-5">
        <SectionTitle title="Peringkat Pasukan" />

        <TeamFilter
          value={category}
          onChange={(value) => {
            if (value !== "SEMUA") {
              setCategory(value)
            }
          }}
        />

        <div className="mt-5">
          <Countdown compact />
        </div>

        {loading && (
          <p className="mt-4 text-center text-xs text-[#D4AF37]">
            Memuat data peringkat...
          </p>
        )}

        {error && (
          <p
            className="mt-4 rounded-xl border border-[rgba(212,175,55,0.42)] bg-[var(--bg-obsidian)]/85 p-3 text-center text-xs text-[#F7F2E9]"
            role="alert"
          >
            {error}
          </p>
        )}
      </GoldPanel>

      <Podium teams={ranked.slice(0, 3)} />

      <LeaderboardList teams={ranked.slice(3)} />
    </div>
  )
}