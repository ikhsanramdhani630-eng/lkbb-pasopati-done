const DEFAULT_VOTING_CLOSE_AT = "2026-12-31T12:00:00+07:00"

export function getVotingCloseAt(): Date {
  const raw =
    process.env.NEXT_PUBLIC_VOTING_CLOSE_AT?.trim() ||
    process.env.VOTING_CLOSE_AT?.trim() ||
    DEFAULT_VOTING_CLOSE_AT

  const closeAt = new Date(raw)

  if (Number.isNaN(closeAt.getTime())) {
    return new Date(DEFAULT_VOTING_CLOSE_AT)
  }

  return closeAt
}

export function hasVotingEnded(): boolean {
  return Date.now() >= getVotingCloseAt().getTime()
}
