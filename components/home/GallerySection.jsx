'use client'

import RevealOnScroll from './RevealOnScroll'

const galleryItems = [
  'Luxury Interior',
  'VIP Lounge',
  'Main Floor',
  'Private Dining',
  'Rose Garden Terrace',
  'Crystal Ballroom',
]

export default function GallerySection() {
  return (
    <RevealOnScroll>
      <section className="section">
        <div className="section-content">
          <div className="section-header">
            <h2 className="section-title">Gallery</h2>
            <p className="section-subtitle">
              Step into a world where every corner tells a story of elegance and sophistication.
            </p>
          </div>
          <div className="gallery-grid">
            {galleryItems.map((item) => (
              <div key={item} className="gallery-item stagger-item hoverable">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>
    </RevealOnScroll>
  )
}
