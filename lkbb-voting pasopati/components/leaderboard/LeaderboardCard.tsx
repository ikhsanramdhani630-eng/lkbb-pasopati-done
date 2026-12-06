import { formatNumber } from "@/lib/constants"
import type { Team } from "@/lib/types"
import TeamArtwork from "../teams/TeamArtwork"

export default function LeaderboardCard({
  team,
  rank,
}: {
  team: Team
  rank: number
}) {
  return (
    <article className="gold-panel flex items-center gap-3 p-2.5">
      <span className="badge-number shrink-0">#{rank}</span>

      <TeamArtwork
        className="size-14 shrink-0"
        team={team}
      />

      <div className="min-w-0 flex-1">
        <h3 className="truncate text-sm font-bold uppercase leading-tight text-[#FBF6EA]">
          {team.school}
        </h3>

        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[var(--bg-espresso)]">
          <div
            className="h-full bg-[#FCE38A]"
            style={{
              width: `${Math.max(team.percentage, 2)}%`,
            }}
          />
        </div>
      </div>

      <span className="shrink-0 text-[12px] font-extrabold text-[#FCE38A]">
        {formatNumber(team.totalVotes)} VOTE
      </span>
    </article>
  )
}