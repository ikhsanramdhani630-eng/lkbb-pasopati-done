const envVotePrice = Number(
  process.env.NEXT_PUBLIC_VOTE_PRICE ?? process.env.VOTE_PRICE,
)

export const VOTE_PRICE =
  Number.isFinite(envVotePrice) && envVotePrice > 0
    ? envVotePrice
    : 1

export const formatNumber = (value: number) =>
  new Intl.NumberFormat("id-ID").format(value)

export const formatRupiah = (value: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value)