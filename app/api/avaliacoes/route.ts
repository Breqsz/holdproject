export const dynamic = 'force-dynamic'

type Review = {
  authorAttribution?: { displayName?: string; uri?: string }
  text?: { text?: string; languageCode?: string }
  originalText?: { text?: string }
  rating?: number
  googleMapsUri?: string
}

// One shared, atomic counter across Vercel instances. Never call Places if unavailable.
async function reserveLookup(): Promise<boolean> {
  const url = process.env.HOLD_REDIS_REST_URL
  const token = process.env.HOLD_REDIS_REST_TOKEN
  if (!url || !token || !url.startsWith('https://')) return false
  const month = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Los_Angeles', year: 'numeric', month: '2-digit',
  }).format(new Date())
  const script = `
    local used = tonumber(redis.call('GET', KEYS[1]) or '0')
    if used >= 900 then return 0 end
    redis.call('INCR', KEYS[1])
    redis.call('EXPIRE', KEYS[1], 3456000)
    return 1
  `
  const response = await fetch(url, {
    method: 'POST', cache: 'no-store', redirect: 'error',
    signal: AbortSignal.timeout(2000),
    headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
    body: JSON.stringify(['EVAL', script, '1', 'hold:places:' + month]),
  })
  return response.ok && (await response.json()).result === 1
}

export async function GET() {
  const key = process.env.GOOGLE_PLACES_API_KEY
  const place = process.env.GOOGLE_PLACE_ID
  const headers = { 'Cache-Control': 'private, no-store' }
  const unavailable = () => new Response(null, { status: 204, headers })
  if (!key || !place) return unavailable()
  try {
    if (!(await reserveLookup())) return unavailable()
    const res = await fetch('https://places.googleapis.com/v1/places/' + encodeURIComponent(place) + '?languageCode=pt-BR', {
      cache: 'no-store',
      signal: AbortSignal.timeout(4500),
      headers: {
        'X-Goog-Api-Key': key,
        'X-Goog-FieldMask': 'rating,userRatingCount,reviews,googleMapsUri,attributions',
      },
    })
    if (!res.ok) {
      console.warn('Google Places status', res.status)
      return unavailable()
    }
    const data = await res.json()
    const { rating, userRatingCount: count } = data
    if (!Number.isFinite(rating) || rating < 1 || rating > 5 ||
        !Number.isSafeInteger(count) || count < 1 || data.attributions?.length) return unavailable()
    const reviews = (data.reviews || []).slice(0, 5).flatMap((r: Review) => {
      const name = r.authorAttribution?.displayName
      const text = r.originalText?.text || r.text?.text
      if (!name || !text || !r.rating || !Number.isInteger(r.rating) || r.rating < 1 || r.rating > 5) return []
      return [{ name, text, rating: r.rating, author: r.authorAttribution?.uri, url: r.googleMapsUri }]
    })
    return Response.json({ rating, count, reviews, url: data.googleMapsUri }, { headers })
  } catch {
    return unavailable()
  }
}
