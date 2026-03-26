'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import RevealOnScroll from './RevealOnScroll'

export default function EventsSection() {
  const [events, setEvents] = useState([])

  useEffect(() => {
    fetch('/api/events')
      .then(res => res.json())
      .then(data => setEvents(data.slice(0, 3)))
      .catch(() => setEvents([]))
  }, [])

  return (
    <RevealOnScroll>
      <section className="section" id="events">
        <div className="section-content">
          <div className="section-header">
            <h2 className="section-title">Upcoming Events</h2>
            <p className="section-subtitle">
              Experience the pinnacle of nightlife with our curated selection of exclusive events and performances.
            </p>
          </div>
          <div className="events-grid">
            {events.map((event) => (
              <div key={event.id} className="event-card stagger-item hoverable">
                <div className="event-date">
                  {new Date(event.date).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
                </div>
                <h3 className="event-title">{event.title}</h3>
                <p className="event-description">{event.description}</p>
                {event.price && <div className="event-price">From ${event.price}</div>}
                <Link href={`/events/${event.id}`} className="btn-event hoverable">
                  Get Tickets
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </RevealOnScroll>
  )
}
