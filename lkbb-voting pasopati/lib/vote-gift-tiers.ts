export const VOTE_GIFT_TIERS = [
  {
    tier: 0,
    minVotes: 10,
    label: "SPARK",
  },
  {
    tier: 1,
    minVotes: 25,
    label: "ROCKET",
  },
  {
    tier: 2,
    minVotes: 50,
    label: "STAR BURST",
  },
  {
    tier: 3,
    minVotes: 100,
    label: "CROWN",
  },
  {
    tier: 4,
    minVotes: 500,
    label: "TROPHY",
  },
  {
    tier: 5,
    minVotes: 1000,
    label: "FIREWORKS",
  },
] as const

export type VoteGiftTier =
  (typeof VOTE_GIFT_TIERS)[number]

export function getVoteGiftTier(
  amount: number,
): VoteGiftTier {
  for (
    let index = VOTE_GIFT_TIERS.length - 1;
    index >= 0;
    index -= 1
  ) {
    const tier = VOTE_GIFT_TIERS[index]

    if (amount >= tier.minVotes) {
      return tier
    }
  }

  return VOTE_GIFT_TIERS[0]
}
