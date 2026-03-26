'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'

export default function Header() {
  const [navHidden, setNavHidden] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const lastScrollY = useRef(0)
  const pathname = usePathname()

  const isAdmin = pathname.startsWith('/admin')
  const isHomepage = pathname === '/'

  useEffect(() => {
    function handleScroll() {
      const currentY = window.scrollY
      if (currentY > lastScrollY.current && currentY > 100) {
        setNavHidden(true)
      } else {
        setNavHidden(false)
      }
      lastScrollY.current = currentY
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  if (isAdmin) return null

  const navLinks = [
    { name: 'Events', href: isHomepage ? '#events' : '/events' },
    { name: 'VIP', href: isHomepage ? '#vip' : '/vip' },
    { name: 'Private', href: isHomepage ? '#private' : '/vip' },
    { name: 'Weddings', href: isHomepage ? '#weddings' : '/vip' },
    { name: 'Contact', href: isHomepage ? '#contact' : '/vip' },
  ]

  return (
    <>
      <nav className={`nav-pill ${navHidden ? 'nav-hidden' : ''}`}>
        <Link href="/" className="nav-logo hoverable">
          The Ros&egrave;
        </Link>
        <ul className="nav-links hidden md:flex">
          {navLinks.map((link) => (
            <li key={link.name}>
              {isHomepage ? (
                <a href={link.href} className="hoverable">{link.name}</a>
              ) : (
                <Link href={link.href} className="hoverable">{link.name}</Link>
              )}
            </li>
          ))}
        </ul>
        <button
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          style={{ color: '#f5f0eb', background: 'none', border: 'none', cursor: 'pointer' }}
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 999,
          background: '#0a0808', display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center', gap: 32
        }}>
          <button
            onClick={() => setMobileMenuOpen(false)}
            style={{ position: 'absolute', top: 32, right: 32, color: '#f5f0eb', background: 'none', border: 'none', cursor: 'pointer' }}
          >
            <X size={24} />
          </button>
          {navLinks.map((link) => (
            isHomepage ? (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 28, color: '#f5f0eb', textDecoration: 'none' }}
              >
                {link.name}
              </a>
            ) : (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 28, color: '#f5f0eb', textDecoration: 'none' }}
              >
                {link.name}
              </Link>
            )
          ))}
        </div>
      )}
    </>
  )
}
