'use client'

import Link from 'next/link'
import RevealOnScroll from './RevealOnScroll'

export default function WeddingsSection() {
  return (
    <RevealOnScroll>
      <section className="section" id="weddings">
        <div className="section-content">
          <div className="section-header">
            <h2 className="section-title">Weddings &amp; Celebrations</h2>
            <p className="section-subtitle">
              Begin your forever story in a setting that matches the magnitude of your love.
            </p>
          </div>
          <div className="testimonial stagger-item">
            <blockquote className="testimonial-quote">
              &ldquo;The Ros&egrave; transformed our wedding into something beyond our wildest dreams. Every detail was perfection, every moment was magic.&rdquo;
            </blockquote>
            <cite className="testimonial-author">&mdash; Sarah &amp; Michael Chen</cite>
          </div>
          <div style={{ textAlign: 'center', marginTop: 48 }}>
            <Link href="/vip" className="cta-primary hoverable">Plan Your Wedding</Link>
          </div>
        </div>
      </section>
    </RevealOnScroll>
  )
}
