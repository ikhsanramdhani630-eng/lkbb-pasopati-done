import { VOTE_PRICE } from "./constants"
import type { VoteTransaction } from "./types"

export function createOrderId(teamId: string) {
  const date = new Date().toISOString().slice(0, 10).replaceAll("-", "")
  const entropy = `${teamId}-${Date.now()}`.split("").reduce((n, char) => {
    return (n * 31 + char.charCodeAt(0)) % 1_000_000
  }, 7)
  return `LKBB-${date}-${String(entropy).padStart(6, "0")}`
}

export function createVoteTransaction(input: {
  orderId: string
  teamId: string
  voterName: string
  voteQuantity: number
}): VoteTransaction {
  return {
    id: `trx-${input.orderId}`,
    ...input,
    amount: input.voteQuantity * VOTE_PRICE,
    status: "PENDING",
    createdAt: new Date().toISOString(),
    paidAt: null,
  }
}

export function markTransactionPaid(transaction: VoteTransaction) {
  return {
    ...transaction,
    status: "PAID" as const,
    paidAt: new Date().toISOString(),
  }
}

export function getVoteTransaction(
  orderId: string,
  transactions: VoteTransaction[],
) {
  return transactions.find((item) => item.orderId === orderId)
}
