import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Outfit AI - Your Personal Fashion Adviser',
  description: 'AI-powered fashion adviser that suggests daily outfits based on your wardrobe, weather, and occasions.',
  keywords: ['fashion', 'AI', 'outfit', 'wardrobe', 'style', 'clothing'],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
