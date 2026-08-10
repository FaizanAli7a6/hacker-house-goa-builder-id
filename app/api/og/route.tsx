import { ImageResponse } from 'next/og'
import { decodeCardParams } from '@/lib/share'

export const runtime = 'nodejs'

const GREEN_DEEP = '#0b3927'
const GREEN = '#124a34'
const YELLOW = '#f5ce18'
const PINK = '#ec1e7c'
const MINT = '#a6c58a'
const CREAM = '#f2ecd9'

/**
 * Load a Google font as an ArrayBuffer for satori (used by next/og).
 * Guarded so a network hiccup never 500s the whole image.
 */
async function loadGoogleFont(
  family: string,
  weight: number,
  text?: string,
): Promise<ArrayBuffer | null> {
  try {
    const q = new URLSearchParams({ family: `${family}:wght@${weight}` })
    if (text) q.set('text', text)
    const css = await fetch(`https://fonts.googleapis.com/css2?${q.toString()}`).then(
      (r) => r.text(),
    )
    const url = css.match(/src:\s*url\(([^)]+)\)/)?.[1]
    if (!url) return null
    return await fetch(url).then((r) => r.arrayBuffer())
  } catch {
    return null
  }
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const data = decodeCardParams(Object.fromEntries(searchParams.entries()))

  const first = (data.firstName || 'Your').trim()
  const last = (data.lastName || 'Name').trim()
  const fullName = `${first} ${last}`.toUpperCase()
  const title = (data.title || 'Builder').trim()
  const role = (data.role || 'Hacker House Goa 2026').trim()

  const latinText =
    fullName + title + role + 'HACKERHOUSEGOA INDIA BUILDER ID 28—31 OCT 2026 #FrameInGoa·'

  const [playfair, manrope, manropeBold, devanagari] = await Promise.all([
    loadGoogleFont('Playfair Display', 900, fullName + 'HACKERHOUSE'),
    loadGoogleFont('Manrope', 600, latinText),
    loadGoogleFont('Manrope', 800, latinText),
    loadGoogleFont('Baloo 2', 800, 'गोवा'),
  ])

  const fonts = [
    playfair && { name: 'Playfair', data: playfair, weight: 900 as const, style: 'normal' as const },
    manrope && { name: 'Manrope', data: manrope, weight: 600 as const, style: 'normal' as const },
    manropeBold && { name: 'Manrope', data: manropeBold, weight: 800 as const, style: 'normal' as const },
    devanagari && { name: 'Deva', data: devanagari, weight: 800 as const, style: 'normal' as const },
  ].filter(Boolean) as {
    name: string
    data: ArrayBuffer
    weight: 600 | 800 | 900
    style: 'normal'
  }[]

  // Size the name to fit the ~470px identity column on one line.
  const nameLen = Math.max(fullName.length, 1)
  const nameSize = Math.max(34, Math.min(94, Math.floor(468 / (nameLen * 0.56))))

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          background: GREEN_DEEP,
          padding: 28,
          fontFamily: 'Manrope',
        }}
      >
        {/* Outer double frame */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            border: `6px solid ${YELLOW}`,
            borderRadius: 28,
            padding: 10,
          }}
        >
          <div
            style={{
              flex: 1,
              display: 'flex',
              border: `2px solid rgba(245,206,24,0.4)`,
              borderRadius: 20,
              padding: '46px 64px',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            {/* Left: wordmark + badge */}
            <div style={{ display: 'flex', flexDirection: 'column', width: 470 }}>
              <div
                style={{
                  display: 'flex',
                  fontSize: 22,
                  letterSpacing: 8,
                  color: PINK,
                  fontWeight: 800,
                }}
              >
                GOA, INDIA
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', marginTop: 8, position: 'relative' }}>
                <span style={{ fontFamily: 'Playfair', fontSize: 118, lineHeight: 0.86, color: YELLOW, fontWeight: 900 }}>
                  HACKER
                </span>
                <span style={{ fontFamily: 'Playfair', fontSize: 118, lineHeight: 0.86, color: YELLOW, fontWeight: 900 }}>
                  HOUSE
                </span>
                <div
                  style={{
                    display: 'flex',
                    position: 'absolute',
                    top: 78,
                    left: 30,
                    background: PINK,
                    color: '#fff',
                    fontFamily: 'Deva',
                    fontSize: 62,
                    fontWeight: 800,
                    padding: '2px 20px 10px',
                    borderRadius: 12,
                    transform: 'rotate(-3deg)',
                  }}
                >
                  गोवा
                </div>
              </div>
              <div style={{ display: 'flex', marginTop: 26, fontSize: 20, letterSpacing: 4, color: MINT, fontWeight: 600 }}>
                28 — 31 OCT 2026
              </div>
            </div>

            {/* Divider */}
            <div style={{ display: 'flex', width: 2, height: 380, background: 'rgba(245,206,24,0.3)' }} />

            {/* Right: identity */}
            <div style={{ display: 'flex', flexDirection: 'column', width: 470, alignItems: 'flex-start' }}>
              <div style={{ display: 'flex', fontSize: 20, letterSpacing: 6, color: MINT, fontWeight: 600 }}>
                BUILDER ID
              </div>
              <div
                style={{
                  display: 'flex',
                  fontFamily: 'Playfair',
                  fontSize: nameSize,
                  lineHeight: 1,
                  color: CREAM,
                  fontWeight: 900,
                  marginTop: 14,
                  whiteSpace: 'nowrap',
                }}
              >
                {fullName}
              </div>
              <div
                style={{
                  display: 'flex',
                  marginTop: 26,
                  background: PINK,
                  color: '#fff',
                  fontSize: 30,
                  fontWeight: 800,
                  letterSpacing: 2,
                  padding: '10px 26px',
                  borderRadius: 999,
                  textTransform: 'uppercase',
                }}
              >
                {title}
              </div>
              <div style={{ display: 'flex', marginTop: 18, fontSize: 24, letterSpacing: 3, color: MINT, fontWeight: 600, textTransform: 'uppercase' }}>
                {role}
              </div>
              <div
                style={{
                  display: 'flex',
                  marginTop: 40,
                  paddingTop: 18,
                  borderTop: `1px solid rgba(245,206,24,0.35)`,
                  width: '100%',
                  justifyContent: 'space-between',
                  fontSize: 18,
                  letterSpacing: 2,
                  fontWeight: 800,
                }}
              >
                <span style={{ color: YELLOW }}>HACKER HOUSE GOA 2026</span>
                <span style={{ color: PINK }}>#FrameInGoa</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: fonts.length ? fonts : undefined,
    },
  )
}
