import { formatNumber } from "@/lib/constants"
import type { Team } from "@/lib/types"
import GoldButton from "../common/GoldButton"
import GoldOrbitPanel from "../common/GoldOrbitPanel"
import TeamArtwork from "./TeamArtwork"

export default function TrendingCard({
  team,
  rank,
}: {
  team: Team
  rank: number
}) {
  return (
    <GoldOrbitPanel className="mx-auto w-full max-w-[330px] overflow-hidden p-3">
      <div className="mb-2 text-center">
        <span className="badge-number h-auto whitespace-nowrap rounded-full px-4 py-1 text-[10px] leading-none">
          TRENDING #{rank} TINGKAT {team.category}
        </span>
      </div>

      <TeamArtwork
        framed
        className="h-56"
        team={team}
      />

      <div className="relative -mt-12 mx-3 rounded-2xl border border-[rgba(212,175,55,0.3)] bg-[#0F0A06]/95 px-3 py-3 text-center backdrop-blur-sm">
        <h3 className="display text-base font-bold uppercase text-[#FCE38A]">
          {team.school}
        </h3>

        <p className="mt-0.5 text-[11px] font-medium text-[#FBF6EA]">
          Total Suara: {formatNumber(team.totalVotes)}
        </p>
      </div>

      <div className="mt-4 px-1 pb-1">
        <GoldButton
          variant="default"
          href={`/vote/${team.id}`}
          className="w-full rounded-xl py-3 text-sm font-extrabold"
        >
          DUKUNG TIM INI
        </GoldButton>
      </div>
    </GoldOrbitPanel>
  )
}