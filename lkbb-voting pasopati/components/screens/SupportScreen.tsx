"use client"

import { useMemo, useState } from "react"
import type { Category } from "@/lib/types"
import Countdown from "../common/Countdown"
import GoldPanel from "../common/GoldPanel"
import SectionTitle from "../common/SectionTitle"
import { useVoting } from "../providers/VotingProvider"
import TeamFilter from "../teams/TeamFilter"
import TeamGrid from "../teams/TeamGrid"
import TeamSearch from "../teams/TeamSearch"

export default function SupportScreen() {
  const {
    teams: contextTeams,
    loading: contextLoading,
    error: contextError,
    refreshTeams,
  } = useVoting()
  const [category, setCategory] = useState<Category>("SD")
  const [search, setSearch] = useState("")
  const [retrying, setRetrying] = useState(false)
  const teams = contextTeams
  const loading = contextLoading
  const error = teams.length > 0 ? "" : contextError

  const filtered = useMemo(() => {
    const keyword = search.trim().toLowerCase()

    return teams.filter((team) => {
      const matchCategory = team.category === category

      const matchSearch =
        keyword === "" ||
        `${team.name} ${team.school}`
          .toLowerCase()
          .includes(keyword)

      return matchCategory && matchSearch
    })
  }, [teams, category, search])

  const retryLoadTeams = async () => {
    setRetrying(true)

    try {
      await refreshTeams()
    } catch (err) {
      console.error("RETRY TEAMS ERROR:", err)
    } finally {
      setRetrying(false)
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-10">
      <GoldPanel className="mx-auto mb-8 max-w-md p-5">
        <SectionTitle
          title="Pilih Pasukan"
          subtitle="Dukung pasukan terbaik pilihanmu."
        />

        <Countdown compact />
      </GoldPanel>

      <div className="mx-auto mb-7 max-w-2xl space-y-4">
        <TeamSearch
          value={search}
          onChange={setSearch}
        />

        <TeamFilter
          all={false}
          value={category}
          onChange={(value) => setCategory(value as Category)}
        />
      </div>

      {(loading || retrying) && (
        <div className="gold-panel p-6 text-center text-sm text-[#FCE38A]">
          MEMUAT DATA PESERTA...
        </div>
      )}

      {!loading && !retrying && error && (
        <div className="gold-panel p-6 text-center">
          <p className="text-sm text-[#FBF6EA]">
            Data peserta gagal dimuat: {error}
          </p>

          <button
            type="button"
            onClick={retryLoadTeams}
            disabled={retrying}
            className="gold-action-btn mt-4 min-h-11 rounded-xl px-6 text-sm"
          >
            COBA LAGI
          </button>
        </div>
      )}

      {!loading && !retrying && !error && (
        <TeamGrid teams={filtered} />
      )}

      {!loading &&
        !retrying &&
        !error &&
        teams.length > 0 &&
        filtered.length === 0 && (
          <div className="gold-panel mt-5 p-6 text-center">
            <p className="text-sm text-[#FBF6EA]">
              PASUKAN TIDAK DITEMUKAN
            </p>
          </div>
        )}
    </div>
  )
}