'use client'

import RevealOnScroll from './RevealOnScroll'

const faqItems = [
  {
    question: 'Dress Code',
    answer: 'Upscale cocktail attire required. Designer clothing, dress shoes, and sophisticated evening wear. No athletic wear, shorts, or casual footwear.',
  },
  {
    question: 'Reservations',
    answer: 'Advanced reservations highly recommended. VIP tables and private dining require 48-hour notice. Walk-ins subject to availability.',
  },
  {
    question: 'Age Policy',
    answer: '21+ only for nightlife events. Private events and weddings may accommodate younger guests with proper arrangements.',
  },
  {
    question: 'Parking',
    answer: 'Complimentary valet service available. Self-parking options in our secure private lot with direct venue access.',
  },
]

export default function FaqSection() {
  return (
    <RevealOnScroll>
      <section className="section">
        <div className="section-content">
          <div className="section-header">
            <h2 className="section-title">Essential Information</h2>
            <p className="section-subtitle">
              Everything you need to know for your visit to The Ros&egrave;.
            </p>
          </div>
          <div className="faq-grid">
            {faqItems.map((item) => (
              <div key={item.question} className="faq-item stagger-item">
                <h4 className="faq-question">{item.question}</h4>
                <p className="faq-answer">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </RevealOnScroll>
  )
}
