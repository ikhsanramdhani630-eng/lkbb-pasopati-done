"use client"

import {
  VoteGiftIcon,
} from "@/components/animations/VoteGiftOverlay"
import {
  getVoteGiftTier,
  VOTE_GIFT_TIERS,
  type VoteGiftTier,
} from "@/lib/vote-gift-tiers"

type QuantityValue = number | ""

export default function VoteAnimationSelector({
  quantity,
  onSelect,
}: {
  quantity: QuantityValue
  onSelect: (value: number) => void
}) {
  const selectedTier =
    quantity === ""
      ? null
      : getVoteGiftTier(quantity).tier

  const renderTier = (
    tier: VoteGiftTier,
  ) => {
    const selected = selectedTier === tier.tier
    const premium = tier.tier >= 4

    return (
      <button
        key={tier.tier}
        type="button"
        aria-label={`Pilih efek ${tier.label}, ${tier.minVotes.toLocaleString("id-ID")} vote`}
        aria-pressed={selected}
        onClick={() => onSelect(tier.minVotes)}
        className={`relative flex aspect-square min-w-0 flex-col items-center justify-center gap-1 rounded-lg border p-2 text-center transition-colors ${
          selected
            ? "border-[#FCE38A] bg-gradient-to-br from-[#FFF7D6] to-[#E9C45C] text-[#172234] shadow-[0_0_16px_rgba(252,227,138,0.2)]"
            : "border-[rgba(212,175,55,0.45)] bg-[#101927]/85 text-[#FBF6EA] hover:border-[#FCE38A]"
        }`}
      >
        <span className="flex items-center justify-center gap-1">
          <span
            className={`flex size-6 shrink-0 items-center justify-center rounded-md border ${
              selected
                ? "border-[rgba(23,34,52,0.18)] bg-white/40"
                : "border-[rgba(212,175,55,0.25)] bg-[#0A1220]"
            }`}
            aria-hidden="true"
          >
            <VoteGiftIcon
              tier={tier.tier}
              className="h-5 w-5"
            />
          </span>
          <span
            className={`text-[7px] font-bold uppercase tracking-[0.08em] ${
              selected
                ? "text-[#66501B]"
                : "text-[#D4AF37]"
            }`}
          >
            {premium
              ? "PREMIUM"
              : `LEVEL ${String(tier.tier + 1).padStart(2, "0")}`}
          </span>
        </span>

        <span className="flex w-full flex-col items-center gap-1">
          <span
            className={`flex items-baseline gap-1 font-black leading-none ${
              selected ? "text-[#172234]" : "text-[#FFF7D6]"
            }`}
          >
            <span className="text-[13px] sm:text-sm">
              {tier.minVotes.toLocaleString("id-ID")}
            </span>
            <span className="text-[7px] font-bold uppercase tracking-wide">
              vote
            </span>
          </span>
          <span
            className={`max-w-full text-[10px] font-black leading-tight sm:text-[11px] ${
              selected ? "text-[#24344C]" : "text-[#FCE38A]"
            }`}
          >
            {tier.label}
          </span>
        </span>

        {selected && (
          <span
            className="display absolute right-1.5 top-1 text-xs font-black text-[#172234]"
            aria-hidden="true"
          >
            ✓
          </span>
        )}
      </button>
    )
  }

  return (
    <section
      className="mt-4"
      aria-labelledby="vote-animation-title"
    >
      <div className="mb-2 text-center">
        <h2
          id="vote-animation-title"
          className="display mx-auto max-w-[300px] text-[10px] font-extrabold leading-relaxed tracking-[0.08em] text-[#FCE38A] sm:text-xs"
        >
          PILIH JUMLAH VOTE UNTUK MENAMBAHKAN EFEK ANIMASI
        </h2>
        <p className="mt-1 text-[10px] leading-relaxed text-[#FBF6EA]/80">
          Pilih level efek; jumlah vote minimum akan terisi otomatis.
        </p>
      </div>

      <div className="mx-auto grid w-full max-w-[348px] grid-cols-3 gap-1.5">
        {VOTE_GIFT_TIERS.map((tier) =>
          renderTier(tier),
        )}
      </div>

      <p className="mt-2 text-center text-[8px] leading-relaxed text-[#FCE38A]/80">
        Jumlah masih bisa disesuaikan manual. Efek tampil setelah pembayaran berhasil.
      </p>
    </section>
  )
}
