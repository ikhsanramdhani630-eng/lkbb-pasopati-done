"use client"

import { useEffect, useRef } from "react"
import { useVoteGift } from "@/contexts/VoteGiftContext"
import type { Team } from "@/lib/types"

interface UseVoteGiftTriggerOptions {
  teams: Team[]
  threshold?: number
  enabled?: boolean
}

export function useVoteGiftTrigger({ teams, threshold = 10, enabled = true }: UseVoteGiftTriggerOptions) {
  const { triggerGift } = useVoteGift()
  const previousVotesRef = useRef<Record<string, number>>({})
  const isFirstLoadRef = useRef(true)

  useEffect(() => {
    if (!enabled || teams.length === 0) return

    const currentVotes: Record<string, number> = {}
    for (const team of teams) {
      currentVotes[team.id] = team.totalVotes || 0
    }

    if (isFirstLoadRef.current) {
      previousVotesRef.current = currentVotes
      isFirstLoadRef.current = false
      return
    }

    for (const team of teams) {
      const prev = previousVotesRef.current[team.id] ?? team.totalVotes ?? 0
      const curr = team.totalVotes ?? 0
      const diff = curr - prev

      if (diff >= threshold) {
        triggerGift({
          teamId: team.id,
          teamName: team.name || team.school || team.id,
          amount: diff,
        })
      }
    }

    previousVotesRef.current = currentVotes
  }, [teams, threshold, enabled, triggerGift])
}
