const WINDOW_MS = 10 * 60 * 1000
const MAX_REQUESTS_PER_WINDOW = 5

const requestCounts = new Map<string, { count: number; resetAt: number }>()

export function getClientKey(request: Request) {
  const forwardedFor = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim()
  return forwardedFor || request.headers.get('x-real-ip') || 'unknown'
}

export function isRateLimited(key: string, now = Date.now()) {
  for (const [storedKey, entry] of requestCounts) {
    if (entry.resetAt <= now) requestCounts.delete(storedKey)
  }

  const entry = requestCounts.get(key)
  if (!entry) {
    requestCounts.set(key, { count: 1, resetAt: now + WINDOW_MS })
    return false
  }

  if (entry.count >= MAX_REQUESTS_PER_WINDOW) return true

  entry.count += 1
  return false
}
