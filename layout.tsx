import type { Metadata } from 'next'
import { Inter, Space_Grotesk, Playfair_Display } from 'next/font/google'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({ 
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'AXD Immobilien | Premium Dubai Immobilien für DACH-Investoren',
  description: '20+ Jahre Expertise. €250M+ Transaktionsvolumen. RERA-zertifizierter Immobilienberater für anspruchsvolle deutsche, österreichische und Schweizer Investoren in Dubai.',
  keywords: ['Dubai Immobilien', 'Dubai Golden Visa', 'Immobilien Investment Dubai', 'Dubai Marina', 'Downtown Dubai', 'DACH Investoren', 'Dubai Wohnung kaufen'],
  authors: [{ name: 'AXD Immobilien' }],
  creator: 'AXD Immobilien',
  publisher: 'AXD Immobilien',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://axd-immobilien.de'),
  openGraph: {
    title: 'AXD Immobilien | Ihr Dubai Immobilien-Experte',
    description: 'Exklusive Dubai-Immobilien für anspruchsvolle Investoren. Über 20 Jahre Erfahrung.',
    url: 'https://axd-immobilien.de',
    siteName: 'AXD Immobilien',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'AXD Immobilien Dubai',
      },
    ],
    locale: 'de_DE',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AXD Immobilien | Premium Dubai Immobilien',
    description: '20+ Jahre Expertise in Dubai Immobilien-Investments',
    images: ['/twitter-image.jpg'],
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
  alternates: {
    canonical: 'https://axd-immobilien.de',
    languages: {
      'de-DE': 'https://axd-immobilien.de',
      'en-US': 'https://axd-immobilien.de/en',
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="de" className={`${inter.variable} ${spaceGrotesk.variable} ${playfair.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="#1A1A1A" />
      </head>
      <body className="page-loading">
        {children}
      </body>
    </html>
  )
}
