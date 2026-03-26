'use client'

import Link from 'next/link'

export default function FinalCta() {
  return (
    <section className="final-cta">
      <h2 className="final-cta-title">Your Extraordinary Evening Awaits</h2>
      <p className="final-cta-subtitle">
        Join us at The Ros&egrave;, where every moment is crafted to perfection and every experience becomes a treasured memory.
      </p>
      <div className="hero-ctas">
        <Link href="/events" className="cta-primary hoverable">Book Experience</Link>
        <Link href="/vip" className="cta-secondary hoverable">Contact Concierge</Link>
      </div>
    </section>
  )
}
