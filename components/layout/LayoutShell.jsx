'use client'

import { usePathname } from 'next/navigation'
import Header from './Header'
import Footer from './Footer'
import CustomCursor from '../home/CustomCursor'

export default function LayoutShell({ children }) {
  const pathname = usePathname()
  const isHomepage = pathname === '/'

  return (
    <>
      <CustomCursor />
      <Header />
      <main className={isHomepage ? '' : 'flex-grow'}>
        {children}
      </main>
      {!isHomepage && <Footer />}
    </>
  )
}
