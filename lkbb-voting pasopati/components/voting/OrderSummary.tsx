import { formatRupiah } from "@/lib/constants"
import type { VoteTransaction } from "@/lib/types"
import GoldPanel from "../common/GoldPanel"

export default function OrderSummary({
  transaction,
}: {
  transaction: VoteTransaction
}) {
  return (
    <GoldPanel className="mt-4 p-4 text-xs">
      <div className="text-[rgba(252,227,138,0.78)]">Order ID</div>
      <div className="mt-1 break-all font-bold text-[#FCE38A]">
        {transaction.orderId}
      </div>
      <div className="mt-3 flex justify-between">
        <span>{transaction.voteQuantity} vote</span>
        <span>{formatRupiah(transaction.amount)}</span>
      </div>
      <div className="mt-2 text-[10px] uppercase text-[#FCE38A]">
        Status: {transaction.status}
      </div>
    </GoldPanel>
  )
}
