'use client'

import Link from 'next/link'
import RevealOnScroll from './RevealOnScroll'

export default function PrivateEventsSection() {
  return (
    <RevealOnScroll>
      <section className="section" id="private">
        <div className="section-content">
          <div className="section-header">
            <h2 className="section-title">Private Events</h2>
            <p className="section-subtitle">
              Transform your special occasion into an extraordinary experience with our bespoke private event services.
            </p>
          </div>
          <div className="events-grid">
            <div className="event-card stagger-item hoverable">
              <h3 className="event-title">Corporate Gatherings</h3>
              <p className="event-description">
                Sophisticated venues for executive meetings, product launches, and corporate celebrations that leave lasting impressions.
              </p>
              <Link href="/vip" className="btn-event hoverable">Learn More</Link>
            </div>
            <div className="event-card stagger-item hoverable">
              <h3 className="event-title">Milestone Celebrations</h3>
              <p className="event-description">
                Birthday parties, anniversaries, and personal achievements deserve a venue as exceptional as the moment itself.
              </p>
              <Link href="/vip" className="btn-event hoverable">Learn More</Link>
            </div>
            <div className="event-card stagger-item hoverable">
              <h3 className="event-title">Exclusive Experiences</h3>
              <p className="event-description">
                Custom-designed events that reflect your vision, from intimate gatherings to grand celebrations.
              </p>
              <Link href="/vip" className="btn-event hoverable">Learn More</Link>
            </div>
          </div>
        </div>
      </section>
    </RevealOnScroll>
  )
}
