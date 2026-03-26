'use client'

import { useRef, useEffect } from 'react'

export default function CustomCursor() {
  const cursorRef = useRef(null)

  useEffect(() => {
    const cursor = cursorRef.current
    if (!cursor) return

    let mouseX = 0, mouseY = 0
    let cursorX = 0, cursorY = 0
    let rafId

    function onMouseMove(e) {
      mouseX = e.clientX
      mouseY = e.clientY
    }

    function animateCursor() {
      cursorX += (mouseX - cursorX) * 0.35
      cursorY += (mouseY - cursorY) * 0.35
      cursor.style.left = cursorX + 'px'
      cursor.style.top = cursorY + 'px'
      rafId = requestAnimationFrame(animateCursor)
    }

    document.addEventListener('mousemove', onMouseMove)
    animateCursor()

    // Hover expand — use event delegation for dynamic elements
    function onMouseOver(e) {
      if (e.target.closest('a, button, .hoverable')) {
        cursor.classList.add('expand')
      }
    }
    function onMouseOut(e) {
      if (e.target.closest('a, button, .hoverable')) {
        cursor.classList.remove('expand')
      }
    }

    document.addEventListener('mouseover', onMouseOver)
    document.addEventListener('mouseout', onMouseOut)

    return () => {
      document.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseover', onMouseOver)
      document.removeEventListener('mouseout', onMouseOut)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [])

  return <div id="cursorDot" ref={cursorRef} />
}
