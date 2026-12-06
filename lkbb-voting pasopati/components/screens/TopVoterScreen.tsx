"use client"

import { useEffect, useState } from "react"
import GoldPanel from "../common/GoldPanel"
import SectionTitle from "../common/SectionTitle"
import TopVoterList from "../voters/TopVoterList"
import VoterPodium from "../voters/VoterPodium"

type SupportedTeam = {
  id: string
  name: string
  school: string
  category: "SD" | "SMP" | "SMA" | "PURNA"
  location: string
  image: string
  totalVotes: number
  percentage: number
  status: "ACTIVE"
}

type TopVoter = {
  rank: number
  name: string
  totalVotes: number
  supportedTeam: SupportedTeam
}

export default function TopVoterScreen() {
  const [voters, setVoters] = useState<TopVoter[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    let cancelled = false

    async function loadTopVoters() {
      try {
        setLoading(true)
        setError("")

        const response = await fetch("/api/top-voters", {
          method: "GET",
          cache: "no-store",
        })

        if (!response.ok) {
          throw new Error("Gagal mengambil data Top Voter.")
        }

        const data = await response.json()

        if (!data.success) {
          throw new Error(
            data.message || "Gagal mengambil data Top Voter.",
          )
        }

        if (!cancelled) {
          setVoters(data.voters ?? [])
        }
      } catch (err) {
        console.error("TOP VOTER ERROR:", err)

        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Terjadi kesalahan saat mengambil data Top Voter.",
          )
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    loadTopVoters()

    return () => {
      cancelled = true
    }
  }, [])

  const voterCount = Math.min(voters.length, 50)

  const subtitle =
    loading
      ? "Memuat data Top Voter..."
      : error
        ? "Data Top Voter tidak dapat dimuat."
        : voterCount > 0
          ? `${voterCount} voter dengan dukungan terbesar.`
          : "Belum ada voter."

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <GoldPanel className="mx-auto max-w-sm p-5">
        <SectionTitle
          title="Top Voter"
          subtitle={subtitle}
        />
      </GoldPanel>

      {loading && (
        <div className="mt-8 rounded-xl border border-[rgba(212,175,55,0.42)] bg-[var(--bg-obsidian)]/85 p-6 text-center text-sm text-[#F7F2E9]">
          Memuat data Top Voter...
        </div>
      )}

      {!loading && error && (
        <div
          className="gold-panel mt-8 p-6 text-center text-sm text-[#FBF6EA]"
          role="alert"
        >
          {error}
        </div>
      )}

      {!loading && !error && voters.length === 0 && (
        <div className="mt-8 rounded-xl border border-[rgba(212,175,55,0.42)] bg-[var(--bg-obsidian)]/85 p-6 text-center text-sm text-[#F7F2E9]">
          Belum ada data Top Voter.
        </div>
      )}

      {!loading && !error && voters.length > 0 && (
        <>
          <VoterPodium voters={voters.slice(0, 3)} />

          {voters.length > 3 && (
            <TopVoterList voters={voters.slice(3)} />
          )}
        </>
      )}
    </div>
  )
}