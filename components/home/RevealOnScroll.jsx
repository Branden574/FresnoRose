'use client'

import { useRef, useEffect } from 'react'

export default function RevealOnScroll({ children, className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed')

          const staggerItems = entry.target.querySelectorAll('.stagger-item')
          staggerItems.forEach((item, i) => {
            setTimeout(() => {
              item.classList.add('revealed')
            }, i * 120)
          })
        }
      })
    }, { threshold: 0.1 })

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className={`reveal-section ${className}`}>
      {children}
    </div>
  )
}
