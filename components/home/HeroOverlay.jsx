'use client'

import Link from 'next/link'

export default function HeroOverlay() {
  return (
    <div id="overlay" style={{ position: 'fixed', inset: 0, zIndex: 10, pointerEvents: 'none' }}>
      <div id="heroContent">
        <h1 className="hero-title">The Ros&egrave;</h1>
        <p className="hero-subtitle">
          Fresno&apos;s most exclusive nightlife destination. Where luxury meets unforgettable experiences.
        </p>
        <div className="hero-ctas">
          <Link href="/events" className="cta-primary hoverable">Buy Tickets</Link>
          <Link href="/vip" className="cta-secondary hoverable">Reserve Table</Link>
        </div>
      </div>
    </div>
  )
}
