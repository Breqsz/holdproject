export const dynamic = 'force-dynamic'

type Review = {
  authorAttribution?: { displayName?: string; uri?: string }
  originalText?: { text?: string }
  rating?: number
  googleMapsUri?: string
}

export async function GET() {
  const key = process.env.GOOGLE_PLACES_API_KEY
  const place = process.env.GOOGLE_PLACE_ID
  const headers = { 'Cache-Control': 'private, no-store' }
  const unavailable = () => new Response(null, { status: 204, headers })
  if (!key || !place) return unavailable()
  try {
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
      const text = r.originalText?.text
      if (!name || !text || !r.rating || !Number.isInteger(r.rating) || r.rating < 1 || r.rating > 5) return []
      return [{ name, text, rating: r.rating, author: r.authorAttribution?.uri, url: r.googleMapsUri }]
    })
    return Response.json({ rating, count, reviews, url: data.googleMapsUri }, { headers })
  } catch {
    return unavailable()
  }
}
