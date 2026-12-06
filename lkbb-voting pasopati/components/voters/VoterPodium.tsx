import { formatNumber } from "@/lib/constants"
import type { TopVoter } from "@/lib/types"
import GoldOrbitPanel from "../common/GoldOrbitPanel"
import VoterAvatar from "./VoterAvatar"

export default function VoterPodium({
  voters,
}: {
  voters: TopVoter[]
}) {
  const order = [voters[1], voters[0], voters[2]]

  return (
    <div className="my-10 grid grid-cols-3 items-end gap-1.5 sm:gap-3">
      {order.map((voter, index) => {
        if (!voter) {
          return <div key={index} />
        }

        const rank =
          index === 0 ? 2 : index === 1 ? 1 : 3

        const content = (
          <>
            <VoterAvatar className="h-24 w-full" />

            <h3
              className="mt-4 truncate px-1 text-[11px] font-extrabold uppercase leading-tight sm:text-xs"
              title={voter.name}
            >
              {voter.name}
            </h3>

            <p
              className={`mt-2 px-1 text-[8px] font-semibold uppercase leading-tight sm:text-[9px] ${
                rank === 1
                  ? "text-black/70"
                  : "text-[#D4AF37]"
              }`}
            >
              DUKUNGAN TERBANYAK:
              <br />
              {voter.supportedTeam.school}
            </p>

            <p
              className={`mt-4 text-[11px] font-extrabold sm:text-xs ${
                rank === 1
                  ? "text-black"
                  : "text-[#FCE38A]"
              }`}
            >
              {formatNumber(voter.totalVotes)} VOTE
            </p>
          </>
        )

        return (
          <div
            className="min-w-0 text-center"
            key={`${voter.name}-${rank}`}
          >
            <div
              className={`display mb-2 text-xl font-bold ${
                rank === 1
                  ? "text-[#FCE38A]"
                  : rank === 3
                    ? "text-[#D4AF37]"
                    : "text-[#FBF6EA]"
              }`}
            >
              <svg
                aria-hidden="true"
                focusable="false"
                className="mx-auto mb-1 size-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                viewBox="0 0 24 24"
              >
                <path d="m3 7 4 4 5-7 5 7 4-4-2 13H5L3 7Z" />
              </svg>

              #{rank}
            </div>

            {rank === 1 ? (
              <GoldOrbitPanel
                tone="gold"
                shape="podium"
                className="h-72 min-w-0 px-1.5 py-3 text-black sm:px-2"
              >
                {content}
              </GoldOrbitPanel>
            ) : (
              <div
                className={`${
                  rank === 2 ? "h-60" : "h-52"
                } min-w-0 rounded-t-[18px] border border-[rgba(212,175,55,0.38)] bg-[#0F0A06] px-1.5 py-3 sm:px-2`}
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