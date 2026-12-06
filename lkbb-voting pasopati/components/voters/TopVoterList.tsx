import type { TopVoter } from "@/lib/types"
import EmptyState from "../common/EmptyState"
import TopVoterCard from "./TopVoterCard"

export default function TopVoterList({ voters }: { voters: TopVoter[] }) {
  if (!voters.length)
    return (
      <EmptyState
        description="Belum ada dukungan yang tercatat."
        title="BELUM ADA VOTER"
      />
    )
  return (
    <div className="space-y-2.5">
      {voters.map((voter, index) => (
        <TopVoterCard key={voter.name} rank={index + 4} voter={voter} />
      ))}
    </div>
  )
}
