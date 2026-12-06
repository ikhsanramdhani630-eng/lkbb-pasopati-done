"use client"

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react"

export interface VoteGift {
  id: string
  teamId: string
  teamName: string
  amount: number
  timestamp: number
  voterName?: string
}

type GiftInput = Omit<VoteGift, "id" | "timestamp">

interface VoteGiftContextType {
  triggerGift: (gift: GiftInput) => void
  currentGift: VoteGift | null
  finishGift: (id: string) => void
}

const VoteGiftContext = createContext<
  VoteGiftContextType | undefined
>(undefined)

const POLL_INTERVAL = 5000
const REQUEST_TIMEOUT = 8000
const MAX_QUEUE = 12
const MAX_SEEN = 4000

function isVoteGift(value: unknown): value is VoteGift {
  if (!value || typeof value !== "object") {
    return false
  }

  const gift = value as Partial<VoteGift>

  return (
    typeof gift.id === "string" &&
    gift.id.length > 0 &&
    typeof gift.teamId === "string" &&
    typeof gift.teamName === "string" &&
    typeof gift.amount === "number" &&
    Number.isSafeInteger(gift.amount) &&
    gift.amount > 0 &&
    typeof gift.timestamp === "number" &&
    Number.isFinite(gift.timestamp) &&
    (
      gift.voterName === undefined ||
      typeof gift.voterName === "string"
    )
  )
}

export function useVoteGift() {
  const context = useContext(VoteGiftContext)

  if (!context) {
    throw new Error(
      "useVoteGift must be used within VoteGiftProvider",
    )
  }

  return context
}

export default function VoteGiftProvider({
  children,
}: {
  children: ReactNode
}) {
  const [queue, setQueue] = useState<VoteGift[]>([])

  const refreshRef = useRef<() => void>(() => {})

  /*
   * Pemanggil triggerGift yang lama tetap didukung.
   * Gift selalu dibaca dan diverifikasi dari server.
   */
  const triggerGift = useCallback((_gift: GiftInput) => {
    refreshRef.current()
  }, [])

  const finishGift = useCallback((id: string) => {
    setQueue((previous) =>
      previous[0]?.id === id
        ? previous.slice(1)
        : previous,
    )
  }, [])

  useEffect(() => {
    let active = true
    let initialized = false
    let inFlight = false

    let timer:
      | ReturnType<typeof setTimeout>
      | undefined

    let controller: AbortController | undefined

    const seen = new Set<string>()

    async function poll() {
      if (
        !active ||
        document.hidden ||
        inFlight
      ) {
        return
      }

      inFlight = true
      clearTimeout(timer)

      const request = new AbortController()
      controller = request

      const timeout = setTimeout(
        () => request.abort(),
        REQUEST_TIMEOUT,
      )

      try {
        const response = await fetch(
          "/api/vote-gifts",
          {
            cache: "no-store",
            headers: {
              Accept: "application/json",
            },
            signal: request.signal,
          },
        )

        if (!response.ok) {
          return
        }

        const data: unknown = await response.json()

        if (
          !active ||
          request.signal.aborted ||
          document.hidden
        ) {
          return
        }

        if (!data || typeof data !== "object") {
          return
        }

        const payload = data as {
          success?: unknown
          gifts?: unknown
        }

        if (
          payload.success !== true ||
          !Array.isArray(payload.gifts)
        ) {
          return
        }

        const gifts = payload.gifts.filter(isVoteGift)

        const unseen = gifts.filter(
          (gift) => !seen.has(gift.id),
        )

        gifts.forEach((gift) => {
          seen.add(gift.id)
        })

        while (seen.size > MAX_SEEN) {
          const oldest = seen.values().next().value

          if (oldest === undefined) {
            break
          }

          seen.delete(oldest)
        }

        /*
         * Snapshot pertama menjadi baseline.
         * Vote lama tidak diputar ulang saat halaman dibuka.
         */
        if (!initialized) {
          initialized = true
          return
        }

        if (unseen.length > 0) {
          setQueue((previous) => {
            const next = [
              ...previous,
              ...unseen,
            ]

            if (next.length <= MAX_QUEUE) {
              return next
            }

            /*
             * Saat ramai, pertahankan gift aktif
             * dan dukungan terbaru.
             */
            return [
              next[0],
              ...next.slice(-(MAX_QUEUE - 1)),
            ]
          })
        }
      } catch {
        /*
         * Kegagalan notifikasi tidak menghalangi
         * pengisian atau pembayaran vote.
         */
      } finally {
        clearTimeout(timeout)
        inFlight = false

        if (controller === request) {
          controller = undefined
        }

        if (active && !document.hidden) {
          timer = setTimeout(
            () => void poll(),
            POLL_INTERVAL,
          )
        }
      }
    }

    function refresh() {
      clearTimeout(timer)
      void poll()
    }

    function onVisibilityChange() {
      if (document.hidden) {
        clearTimeout(timer)
        controller?.abort()
        initialized = false
        setQueue([])
      } else {
        refresh()
      }
    }

    refreshRef.current = refresh

    document.addEventListener(
      "visibilitychange",
      onVisibilityChange,
    )

    void poll()

    return () => {
      active = false
      clearTimeout(timer)
      controller?.abort()

      refreshRef.current = () => {}

      document.removeEventListener(
        "visibilitychange",
        onVisibilityChange,
      )
    }
  }, [])

  const currentGift = queue[0] ?? null

  const value = useMemo(
    () => ({
      triggerGift,
      currentGift,
      finishGift,
    }),
    [
      triggerGift,
      currentGift,
      finishGift,
    ],
  )

  return (
    <VoteGiftContext.Provider value={value}>
      {children}
    </VoteGiftContext.Provider>
  )
}