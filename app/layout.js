import './globals.css'
import LayoutShell from '@/components/layout/LayoutShell'

export const metadata = {
  title: 'The Rosè | Ultra-Luxury Nightlife & Events',
  description: 'Exclusive private events, world-class nightlife, and premium hospitality.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased min-h-screen flex flex-col">
        <LayoutShell>
          {children}
        </LayoutShell>
      </body>
    </html>
  )
}
