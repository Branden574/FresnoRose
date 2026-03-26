'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Footer() {
  const pathname = usePathname()
  if (pathname.startsWith('/admin')) return null

  return (
    <footer style={{ background: '#141210', borderTop: '1px solid rgba(245, 240, 235, 0.12)', paddingTop: 80, paddingBottom: 40 }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <Link href="/" style={{ fontFamily: "'Cinzel', serif", fontSize: 28, fontWeight: 500, color: '#c49b7c', textDecoration: 'none', display: 'block', marginBottom: 24, letterSpacing: '0.05em' }}>
              The Ros&egrave;
            </Link>
            <p style={{ color: 'rgba(245, 240, 235, 0.6)', maxWidth: 380, lineHeight: 1.6 }}>
              Fresno&apos;s premier luxury nightlife and private event destination. An exquisite atmosphere tailored for those who demand the absolute best.
            </p>
          </div>

          <div>
            <h4 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 18, color: '#f5f0eb', marginBottom: 24 }}>Experiences</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 16 }}>
              <li><Link href="/events" style={{ color: 'rgba(245, 240, 235, 0.6)', textDecoration: 'none', fontSize: 14 }} className="hoverable">Upcoming Events</Link></li>
              <li><Link href="/vip" style={{ color: 'rgba(245, 240, 235, 0.6)', textDecoration: 'none', fontSize: 14 }} className="hoverable">VIP Bottle Service</Link></li>
              <li><Link href="/vip" style={{ color: 'rgba(245, 240, 235, 0.6)', textDecoration: 'none', fontSize: 14 }} className="hoverable">Private Events</Link></li>
              <li><Link href="/vip" style={{ color: 'rgba(245, 240, 235, 0.6)', textDecoration: 'none', fontSize: 14 }} className="hoverable">Corporate Booking</Link></li>
            </ul>
          </div>

          <div>
            <h4 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 18, color: '#f5f0eb', marginBottom: 24 }}>Information</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 16 }}>
              <li><Link href="#" style={{ color: 'rgba(245, 240, 235, 0.6)', textDecoration: 'none', fontSize: 14 }} className="hoverable">Dress Code</Link></li>
              <li><Link href="#" style={{ color: 'rgba(245, 240, 235, 0.6)', textDecoration: 'none', fontSize: 14 }} className="hoverable">FAQ</Link></li>
              <li><Link href="#" style={{ color: 'rgba(245, 240, 235, 0.6)', textDecoration: 'none', fontSize: 14 }} className="hoverable">Contact Us</Link></li>
              <li><Link href="/admin" style={{ color: 'rgba(245, 240, 235, 0.6)', textDecoration: 'none', fontSize: 14 }} className="hoverable">Admin Portal</Link></li>
            </ul>
          </div>
        </div>

        <div style={{ borderTop: '1px solid rgba(245, 240, 235, 0.12)', paddingTop: 32, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
          <p style={{ color: 'rgba(245, 240, 235, 0.4)', fontSize: 12, letterSpacing: '0.15em', textTransform: 'uppercase' }}>
            &copy; {new Date().getFullYear()} The Ros&egrave;. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: 24 }}>
            <Link href="#" style={{ color: 'rgba(245, 240, 235, 0.4)', fontSize: 12, letterSpacing: '0.15em', textTransform: 'uppercase', textDecoration: 'none' }} className="hoverable">Terms</Link>
            <Link href="#" style={{ color: 'rgba(245, 240, 235, 0.4)', fontSize: 12, letterSpacing: '0.15em', textTransform: 'uppercase', textDecoration: 'none' }} className="hoverable">Privacy</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
