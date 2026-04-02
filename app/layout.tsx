import type { Metadata } from 'next'
import { Cormorant_Garamond, Jost } from 'next/font/google'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const jost = Jost({
  subsets: ['latin'],
  weight: ['200', '300', '400', '500', '600', '700'],
  variable: '--font-jost',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'ORA Wellness — Douala, Cameroun',
    template: '%s | ORA Wellness',
  },
  description:
    'ORA Wellness — Complexe de bien-être de luxe à Bonapriso, Douala. Gym, Spa, Pilates & Café. Vivez l\'expérience ORA.',
  keywords: [
    'spa douala',
    'gym douala',
    'pilates douala',
    'wellness cameroun',
    'ORA wellness',
    'salle de sport bonapriso',
    'spa cameroun',
    'bien-être douala',
  ],
  authors: [{ name: 'ORA Wellness' }],
  creator: 'ORA Wellness',
  openGraph: {
    type: 'website',
    locale: 'fr_CM',
    url: 'https://ora-wellness.cm',
    siteName: 'ORA Wellness',
    title: 'ORA Wellness — Complexe de Bien-Être à Douala',
    description:
      'Gym, Spa, Pilates & Café au cœur de Bonapriso, Douala. L\'expérience wellness de luxe au Cameroun.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ORA Wellness — Douala',
    description: 'Complexe de bien-être de luxe à Bonapriso, Douala.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="fr"
      className={`${cormorant.variable} ${jost.variable}`}
    >
      <body className="bg-ora-black text-ora-white font-jost antialiased">
        {children}
      </body>
    </html>
  )
}
