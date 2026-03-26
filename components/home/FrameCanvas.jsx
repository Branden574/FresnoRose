'use client'

import { useRef, useEffect, useState } from 'react'

const TOTAL_FRAMES = 320
const LERP_SPEED = 0.15
const FRAME_PHASE = 0.36
const FADE_START = FRAME_PHASE + 0.012
const FADE_END = FRAME_PHASE + 0.11

function framePath(i) {
  return '/frames-webp/frame_' + String(i + 1).padStart(6, '0') + '.webp'
}

export default function FrameCanvas() {
  const canvasRef = useRef(null)
  const imagesRef = useRef([])
  const stateRef = useRef({ currentFrame: 0, targetFrame: 0, isReady: false, rafId: null })
  const [loadProgress, setLoadProgress] = useState(0)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let loaded = 0

    // Resize canvas
    function resize() {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    window.addEventListener('resize', resize)
    resize()

    // Preload frames
    const images = new Array(TOTAL_FRAMES)
    imagesRef.current = images

    function onFrameLoad() {
      loaded++
      setLoadProgress(loaded / TOTAL_FRAMES)
      if (loaded >= TOTAL_FRAMES) {
        stateRef.current.isReady = true
        setIsLoaded(true)
        animate()
      }
    }

    for (let i = 0; i < TOTAL_FRAMES; i++) {
      images[i] = new Image()
      images[i].onload = onFrameLoad
      images[i].onerror = onFrameLoad
      images[i].src = framePath(i)
    }

    // Drawing
    function drawFrame(img) {
      if (!img || !img.naturalWidth) return
      const cw = canvas.width, ch = canvas.height
      if (cw < 10 || ch < 10) return
      ctx.clearRect(0, 0, cw, ch)
      const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight)
      const w = img.naturalWidth * scale
      const h = img.naturalHeight * scale
      ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h)
    }

    // Scroll math
    function pageScroll01() {
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1)
      return Math.min(Math.max(window.scrollY / maxScroll, 0), 1)
    }

    function getFrameScrubT() {
      const p = pageScroll01()
      return p <= FRAME_PHASE ? p / FRAME_PHASE : 1
    }

    function getFrameToStaticMix() {
      const p = pageScroll01()
      if (p <= FADE_START) return 0
      if (p >= FADE_END) return 1
      return (p - FADE_START) / (FADE_END - FADE_START)
    }

    // Animation loop
    function animate() {
      const state = stateRef.current
      if (state.isReady) {
        state.targetFrame = getFrameScrubT() * (TOTAL_FRAMES - 1)
      }
      state.currentFrame += (state.targetFrame - state.currentFrame) * LERP_SPEED
      const idx = Math.round(state.currentFrame)
      if (idx >= 0 && idx < TOTAL_FRAMES) drawFrame(images[idx])

      const mix = getFrameToStaticMix()
      const bgWrap = document.getElementById('bgWrap')
      const backdrop = document.getElementById('postFrameBackdrop')
      if (bgWrap) bgWrap.style.opacity = String(1 - mix)
      if (backdrop) backdrop.style.opacity = String(mix)

      // Hero fade
      const scrubT = getFrameScrubT()
      const hero = document.getElementById('heroContent')
      if (hero) {
        const o = Math.max(0, 1 - scrubT * 3.2)
        const s = 1 - scrubT * 0.08
        const y = -scrubT * 48
        hero.style.opacity = o
        hero.style.transform = 'translateY(' + y + 'px) scale(' + s + ')'
        hero.style.pointerEvents = o < 0.08 ? 'none' : 'auto'
      }

      state.rafId = requestAnimationFrame(animate)
    }

    return () => {
      window.removeEventListener('resize', resize)
      if (stateRef.current.rafId) cancelAnimationFrame(stateRef.current.rafId)
    }
  }, [])

  return (
    <>
      {/* Loader */}
      {!isLoaded && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 9999, background: '#000',
          display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column'
        }}>
          <div style={{ width: 200, height: 2, background: 'rgba(255,255,255,0.1)', borderRadius: 9, overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${loadProgress * 100}%`, background: 'white', transition: 'width 0.3s' }} />
          </div>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 12, marginTop: 12, fontFamily: 'monospace' }}>
            Loading frames...
          </p>
        </div>
      )}

      {/* Canvas wrapper */}
      <div id="bgWrap">
        <canvas id="bgCanvas" ref={canvasRef} />
      </div>

      {/* Post-frame backdrop */}
      <div id="postFrameBackdrop" aria-hidden="true" />

      {/* Noise overlay */}
      <div className="noise-overlay" aria-hidden="true" />
    </>
  )
}
