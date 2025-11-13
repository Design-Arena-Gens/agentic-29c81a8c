import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Global Export Solutions - International Trade Experts',
  description: 'Leading export company specializing in international trade, logistics, and global business solutions.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
