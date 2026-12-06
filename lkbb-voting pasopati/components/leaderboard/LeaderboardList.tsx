import type { Team } from "@/lib/types"
import EmptyState from "../common/EmptyState"
import LeaderboardCard from "./LeaderboardCard"

export default function LeaderboardList({
  teams,
  startAt = 4,
}: {
  teams: Team[]
  startAt?: number
}) {
  if (!teams.length)
    return (
      <EmptyState
        description="Data peringkat akan muncul setelah voting dimulai."
        title="BELUM ADA PERINGKAT"
      />
    )
  return (
    <div className="mt-5 space-y-2.5">
      {teams.map((team, index) => (
        <LeaderboardCard key={team.id} rank={startAt + index} team={team} />
      ))}
    </div>
  )
}
