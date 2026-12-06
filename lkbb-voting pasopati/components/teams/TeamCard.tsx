import { formatNumber } from "@/lib/constants"
import type { Team } from "@/lib/types"
import Badge from "../common/Badge"
import GoldButton from "../common/GoldButton"
import GoldOrbitPanel from "../common/GoldOrbitPanel"
import TeamArtwork from "./TeamArtwork"

export default function TeamCard({
  team,
}: {
  team: Team
}) {
  return (
    <GoldOrbitPanel className="overflow-hidden p-3">
      <div className="relative">
        <TeamArtwork
          framed
          className="h-44 w-full"
          team={team}
        />

        <div className="absolute right-2 top-2">
          <Badge>{team.category}</Badge>
        </div>
      </div>

      <div className="px-1 pb-1 pt-4 text-center">
        <h2 className="display text-lg font-bold uppercase leading-tight text-[#FCE38A]">
          {team.school}
        </h2>

        <div className="mt-4 flex items-center justify-between text-[13px] font-semibold">
          <span className="text-[#FBF6EA]">
            {formatNumber(team.totalVotes)} suara
          </span>

          <span className="text-[13px] font-bold text-[#FCE38A]">
            {team.percentage.toFixed(1)}%
          </span>
        </div>

        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[var(--bg-espresso)]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#9E6E16] to-[#FFF7D6]"
            style={{
              width: `${Math.max(team.percentage, 2)}%`,
            }}
          />
        </div>

        <GoldButton
          variant="default"
          href={`/vote/${team.id}`}
          className="mt-4 w-full rounded-xl py-3 text-sm font-extrabold"
        >
          DUKUNG TIM INI
        </GoldButton>
      </div>
    </GoldOrbitPanel>
  )
}