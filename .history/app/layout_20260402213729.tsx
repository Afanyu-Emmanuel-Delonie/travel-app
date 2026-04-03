import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Travel UI/UX app design for camping',
  description: 'Explore the world with Travel App',
}

export default function RootLayout(
  { children }: 
  { children: React.ReactNode })
  {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className='relative overflow-x-hidden'>
          {children}
          </main>
        <Footer />
        </body>
        
    </html>
  )
}
