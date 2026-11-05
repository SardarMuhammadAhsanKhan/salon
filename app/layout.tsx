import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Elysian Beauty Atelier — Lahore',
  description: 'A slower kind of beautiful. Book your next beauty ritual at Elysian Beauty Atelier.',
}

export const viewport: Viewport = { colorScheme: 'light', themeColor: '#f7f5ef' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className="antialiased">{children}</body></html>
}
