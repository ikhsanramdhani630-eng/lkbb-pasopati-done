import { formatNumber } from "@/lib/constants"
import type { Team } from "@/lib/types"
import GoldOrbitPanel from "../common/GoldOrbitPanel"
import TeamArtwork from "../teams/TeamArtwork"

export default function Podium({
  teams,
}: {
  teams: Team[]
}) {
  const order = [teams[1], teams[0], teams[2]]

  return (
    <div className="mt-8 grid grid-cols-3 items-end gap-1 sm:gap-3">
      {order.map((team, index) => {
        if (!team) {
          return <div key={index} />
        }

        const rank =
          index === 0 ? 2 : index === 1 ? 1 : 3

        const content = (
          <>
            <TeamArtwork
              framed
              className="h-24"
              team={team}
            />

            <h3
              className={`mt-3 break-words text-[11px] font-extrabold uppercase leading-tight ${
                rank === 1
                  ? "text-black"
                  : "text-[#FBF6EA]"
              }`}
            >
              {team.school}
            </h3>

            <p
              className={`mt-4 text-[12px] font-extrabold ${
                rank === 1
                  ? "text-black"
                  : "text-[#FCE38A]"
              }`}
            >
              {formatNumber(team.totalVotes)} VOTE
            </p>
          </>
        )

        return (
          <div
            className="min-w-0 text-center"
            key={team.id}
          >
            <svg
              aria-hidden="true"
              focusable="false"
              className={`mx-auto mb-1 ${
                rank === 1
                  ? "size-7 text-[#FCE38A]"
                  : "size-5 text-[#FBF6EA]"
              }`}
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              viewBox="0 0 24 24"
            >
              <path d="m3 7 4 4 5-7 5 7 4-4-2 13H5L3 7Z" />
            </svg>

            <div
              className={`display mb-2 text-xl ${
                rank === 1
                  ? "text-[#FCE38A]"
                  : rank === 3
                    ? "text-[#D4AF37]"
                    : "text-[#FBF6EA]"
              }`}
            >
              #{rank}
            </div>

            {rank === 1 ? (
              <GoldOrbitPanel
                tone="gold"
                shape="podium"
                className="h-72 p-2 text-black"
              >
                {content}
              </GoldOrbitPanel>
            ) : (
              <div
                className={`rounded-t-[18px] border border-[rgba(212,175,55,0.38)] bg-[#0F0A06] p-2 ${
                  rank === 2 ? "h-60" : "h-52"
                }`}
              >
                {content}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}