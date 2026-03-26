'use client'

import Link from 'next/link'
import RevealOnScroll from './RevealOnScroll'

export default function VipSection() {
  return (
    <RevealOnScroll>
      <section className="section" id="vip">
        <div className="section-content">
          <div className="vip-section">
            <h2 className="vip-title">VIP Experience</h2>
            <p className="section-subtitle">
              Elevate your evening with our exclusive VIP packages, designed for those who demand nothing but the finest.
            </p>
            <div className="vip-features">
              <div className="vip-feature stagger-item">
                <div className="vip-feature-icon">🥂</div>
                <h4 className="vip-feature-title">Premium Service</h4>
                <p className="vip-feature-desc">Dedicated concierge and bottle service throughout your evening</p>
              </div>
              <div className="vip-feature stagger-item">
                <div className="vip-feature-icon">💎</div>
                <h4 className="vip-feature-title">Exclusive Access</h4>
                <p className="vip-feature-desc">Private entrance and reserved seating in our most coveted areas</p>
              </div>
              <div className="vip-feature stagger-item">
                <div className="vip-feature-icon">🌹</div>
                <h4 className="vip-feature-title">Signature Touches</h4>
                <p className="vip-feature-desc">Personalized amenities and luxury details that define The Ros&egrave; experience</p>
              </div>
            </div>
            <Link href="/vip" className="cta-primary hoverable">Reserve VIP Table</Link>
          </div>
        </div>
      </section>
    </RevealOnScroll>
  )
}
