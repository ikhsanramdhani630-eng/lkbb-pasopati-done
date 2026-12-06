type RateLimitEntry = {
  count: number
  resetAt: number
}

const store = new Map<string, RateLimitEntry>()

const WINDOW_MS = 10 * 60 * 1000 // 10 menit
const MAX_REQUESTS = 10

export type RateLimitResult = {
  allowed: boolean
  remaining: number
  retryAfterSeconds: number
}

export function checkRateLimit(
  key: string,
): RateLimitResult {
  const now = Date.now()

  const current = store.get(key)

  // Belum pernah melakukan request
  if (!current) {
    store.set(key, {
      count: 1,
      resetAt: now + WINDOW_MS,
    })

    return {
      allowed: true,
      remaining: MAX_REQUESTS - 1,
      retryAfterSeconds: 0,
    }
  }

  // Window sudah habis → mulai ulang
  if (now >= current.resetAt) {
    store.set(key, {
      count: 1,
      resetAt: now + WINDOW_MS,
    })

    return {
      allowed: true,
      remaining: MAX_REQUESTS - 1,
      retryAfterSeconds: 0,
    }
  }

  // Batas sudah tercapai
  if (current.count >= MAX_REQUESTS) {
    const retryAfterSeconds = Math.ceil(
      (current.resetAt - now) / 1000,
    )

    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds,
    }
  }

  // Tambah jumlah request
  current.count += 1

  return {
    allowed: true,
    remaining: MAX_REQUESTS - current.count,
    retryAfterSeconds: 0,
  }
}