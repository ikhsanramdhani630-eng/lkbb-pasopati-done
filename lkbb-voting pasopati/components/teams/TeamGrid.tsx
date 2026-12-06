import type { Team } from "@/lib/types"
import EmptyState from "../common/EmptyState"
import TeamCard from "./TeamCard"

export default function TeamGrid({ teams }: { teams: Team[] }) {
  if (!teams.length)
    return (
      <EmptyState
        description="Coba gunakan nama atau kategori yang berbeda."
        title="PASUKAN TIDAK DITEMUKAN"
      />
    )
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {teams.map((team) => (
        <TeamCard key={team.id} team={team} />
      ))}
    </div>
  )
}
