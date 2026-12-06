export type Category = "SD" | "SMP" | "SMA"

export type TopVoterCategory = Category | "PURNA"

export type TransactionStatus =
  | "PENDING"
  | "PAID"
  | "EXPIRED"
  | "CANCELLED"

export interface Team {
  id: string
  name: string
  school: string
  category: Category
  location: string
  image: string
  totalVotes: number
  percentage: number
  status: "ACTIVE" | "CLOSED"
}

export type TeamSeed = Omit<
  Team,
  "totalVotes" | "percentage"
>

export interface VoteTransaction {
  id: string
  orderId: string
  teamId: string
  voterName: string
  voteQuantity: number
  amount: number
  status: TransactionStatus
  createdAt: string
  paidAt: string | null
}

export type TopVoterTeam = Omit<
  Team,
  "category"
> & {
  category: TopVoterCategory
}

export interface TopVoter {
  name: string
  totalVotes: number
  supportedTeam: TopVoterTeam
}