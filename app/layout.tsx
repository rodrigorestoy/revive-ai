import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Revive AI — Restore Old Photos in HD Color',
  description: 'Upload any old photo. Our AI delivers it in full HD color — as if taken today.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body style={{ backgroundColor: '#0F0A04' }}>{children}</body>
    </html>
  )
}
