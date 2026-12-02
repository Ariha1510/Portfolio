import type { Metadata, Viewport } from 'next'
import { Inter, Outfit } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://arihashree-portfolio.netlify.app'),
  title: 'Ariha Shree | Computer Science Undergraduate',
  description:
    'Ariha Shree is a Computer Science and Engineering undergraduate at VIT Bhopal building practical software across full-stack development, finance, healthcare, and AI-powered applications.',
  icons: {
    icon: '/icon.svg',
  },
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Ariha Shree | Computer Science Undergraduate',
    description:
      'Projects, technical skills, and experience of Ariha Shree, a Computer Science and Engineering undergraduate at VIT Bhopal.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#07110f',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} dark`}
    >
      <body>{children}</body>
    </html>
  )
}
