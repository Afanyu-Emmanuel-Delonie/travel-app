import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Travel UI/UX app design for camping',
  description: 'Explore the world with Travel App',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar
        {children}</body>
    </html>
  )
}
