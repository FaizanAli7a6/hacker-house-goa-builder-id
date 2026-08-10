import { toPng } from 'html-to-image'

const BG = '#0b3927'

/** Render a DOM node to a high-resolution PNG data URL. */
export async function cardToPngDataUrl(node: HTMLElement): Promise<string> {
  // Run twice — the first pass warms up fonts/images so the second is crisp.
  const opts = {
    pixelRatio: 3,
    cacheBust: true,
    backgroundColor: BG,
    width: node.offsetWidth,
    height: node.offsetHeight,
  }
  await toPng(node, opts)
  return toPng(node, opts)
}

export async function downloadCardPng(node: HTMLElement, fileName: string) {
  const dataUrl = await cardToPngDataUrl(node)
  const link = document.createElement('a')
  link.download = fileName
  link.href = dataUrl
  link.click()
}

function dataUrlToFile(dataUrl: string, fileName: string): File {
  const [header, base64] = dataUrl.split(',')
  const mime = header.match(/:(.*?);/)?.[1] ?? 'image/png'
  const bin = atob(base64)
  const bytes = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i)
  return new File([bytes], fileName, { type: mime })
}

export const SHARE_TEXT =
  'Just got my Builder ID for Hacker House Goa 2026. 🚀\n\n#FrameInGoa #HackerHouse'

/**
 * Share the generated card. On supported devices, shares the actual PNG file
 * via the Web Share API; otherwise falls back to the X (Twitter) intent.
 */
export async function shareCard(node: HTMLElement, fileName: string) {
  const shareUrl = typeof window !== 'undefined' ? window.location.href : ''

  try {
    const dataUrl = await cardToPngDataUrl(node)
    const file = dataUrlToFile(dataUrl, fileName)

    if (
      typeof navigator !== 'undefined' &&
      navigator.canShare &&
      navigator.canShare({ files: [file] })
    ) {
      await navigator.share({
        files: [file],
        title: 'Hacker House Goa 2026 — Builder ID',
        text: SHARE_TEXT,
      })
      return
    }
  } catch (err) {
    // User cancelled a native share sheet — don't fall through to a popup.
    if (err instanceof DOMException && err.name === 'AbortError') return
    console.log('[v0] web share unavailable, falling back to X intent:', err)
  }

  const intent = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    SHARE_TEXT,
  )}${shareUrl ? `&url=${encodeURIComponent(shareUrl)}` : ''}`
  window.open(intent, '_blank', 'noopener,noreferrer')
}
