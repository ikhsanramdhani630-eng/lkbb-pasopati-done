import { formatNumber } from "@/lib/constants"
import type { TopVoter } from "@/lib/types"
import VoterAvatar from "./VoterAvatar"

export default function TopVoterCard({
  voter,
  rank,
}: {
  voter: TopVoter
  rank: number
}) {
  return (
    <article className="gold-panel flex items-center gap-3 p-3">
      <span className="badge-number shrink-0">#{rank}</span>

      <VoterAvatar className="size-12 shrink-0" />

      <div className="min-w-0 flex-1">
        <h3
          className="truncate text-sm font-extrabold uppercase leading-tight text-[#FBF6EA]"
          title={voter.name}
        >
          {voter.name}
        </h3>

        <p className="mt-1 truncate text-[9px] font-semibold uppercase leading-tight text-[#D4AF37]">
          DUKUNGAN TERBANYAK: {voter.supportedTeam.school}
        </p>
      </div>

      <span className="shrink-0 text-[12px] font-extrabold text-[#FCE38A]">
        {formatNumber(voter.totalVotes)} VOTE
      </span>
    </article>
  )
}