import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Playfair_Display, Manrope, Baloo_2 } from 'next/font/google'
import './globals.css'

const display = Playfair_Display({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800', '900'],
  style: ['normal', 'italic'],
  variable: '--font-display',
})

const body = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-body',
})

const deva = Baloo_2({
  subsets: ['devanagari', 'latin'],
  weight: ['600', '700', '800'],
  variable: '--font-deva',
})

export const metadata: Metadata = {
  title: 'Builder ID — Hacker House Goa 2026',
  description:
    'Generate your personalized Builder ID Card for Hacker House Goa 2026. Goa, India · 28–31 Oct 2026. #FrameInGoa',
  generator: 'v0.app',
  openGraph: {
    title: 'Builder ID — Hacker House Goa 2026',
    description:
      'Generate your personalized Builder ID Card for Hacker House Goa 2026. #FrameInGoa',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Builder ID — Hacker House Goa 2026',
    description:
      'Generate your personalized Builder ID Card for Hacker House Goa 2026. #FrameInGoa',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0b3927',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${deva.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
