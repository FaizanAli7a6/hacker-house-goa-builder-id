export interface CardData {
  firstName: string
  lastName: string
  role: string
  title: string
}

/** Build the query string for a public, shareable card link. */
export function encodeCardParams(data: CardData): string {
  const params = new URLSearchParams()
  if (data.firstName) params.set('f', data.firstName)
  if (data.lastName) params.set('l', data.lastName)
  if (data.role) params.set('r', data.role)
  if (data.title) params.set('t', data.title)
  return params.toString()
}

type RawParams = Record<string, string | string[] | undefined>

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? ''

/** Decode card data from URL search params (server or client). */
export function decodeCardParams(params: RawParams): CardData {
  return {
    firstName: first(params.f),
    lastName: first(params.l),
    role: first(params.r),
    title: first(params.t),
  }
}
