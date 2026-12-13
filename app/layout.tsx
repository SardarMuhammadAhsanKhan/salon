import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'The Edit Atelier — Arjan, Dubai',
  description: 'A considered beauty atelier in Arjan, Dubai. Discover treatments and book your next visit.'
}

export const viewport: Viewport = { colorScheme: 'light', themeColor: '#fff7fa' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className="bg-background"><body className="antialiased">{children}</body></html>
}
