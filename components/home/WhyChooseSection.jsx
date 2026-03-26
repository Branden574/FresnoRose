'use client'

import RevealOnScroll from './RevealOnScroll'

const features = [
  { icon: '🏛️', title: 'Architectural Excellence', desc: 'Stunning design that creates the perfect backdrop for any occasion' },
  { icon: '👨‍🍳', title: 'Culinary Mastery', desc: 'Award-winning chefs and mixologists crafting exceptional experiences' },
  { icon: '🎵', title: 'Audio Excellence', desc: 'State-of-the-art sound systems and lighting for immersive experiences' },
  { icon: '🛡️', title: 'Discrete Security', desc: 'Professional security ensuring your privacy and peace of mind' },
]

export default function WhyChooseSection() {
  return (
    <RevealOnScroll>
      <section className="section">
        <div className="section-content">
          <div className="section-header">
            <h2 className="section-title">Why Choose The Ros&egrave;</h2>
            <p className="section-subtitle">
              More than a venue, we are curators of unforgettable experiences.
            </p>
          </div>
          <div className="vip-features">
            {features.map((f) => (
              <div key={f.title} className="vip-feature stagger-item">
                <div className="vip-feature-icon">{f.icon}</div>
                <h4 className="vip-feature-title">{f.title}</h4>
                <p className="vip-feature-desc">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </RevealOnScroll>
  )
}
