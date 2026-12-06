import { formatNumber, formatRupiah, VOTE_PRICE } from "@/lib/constants"

export default function VoteSummary({ quantity }: { quantity: number }) {
  return (
    <div className="gold-panel mt-4 p-5 text-xs">
      <div className="flex justify-between border-b border-[rgba(212,175,55,0.28)] pb-3 text-[rgba(252,227,138,0.78)]">
        <span>Harga per Vote</span>
        <strong className="text-[#FCE38A]">{formatRupiah(VOTE_PRICE)}</strong>
      </div>
      <div className="flex justify-between border-b border-[rgba(212,175,55,0.28)] py-3 text-[rgba(252,227,138,0.78)]">
        <span>Jumlah Vote</span>
        <strong className="text-[#FCE38A]">{formatNumber(quantity)}</strong>
      </div>
      <div className="flex items-end justify-between pt-4">
        <span className="text-[rgba(252,227,138,0.78)]">Total Pembayaran</span>
        <strong className="text-xl text-[#FCE38A]">
          {formatRupiah(quantity * VOTE_PRICE)}
        </strong>
      </div>
    </div>
  )
}
