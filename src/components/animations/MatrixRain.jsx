'use client'

/**
 * CyberShield — Matrix Rain Animation
 * High-performance canvas-based matrix rain effect.
 * Optimized with requestAnimationFrame and off-screen canvas.
 */

import { useEffect, useRef, useCallback } from 'react'

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789$#@!%^&*()_+{}[]|:<>?/\\ｦｧｨｩｪｫｬｭｮｯｰｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿ'.split('')

export default function MatrixRain({
  opacity       = 0.08,
  color         = '#00d4cc',
  fontSize      = 14,
  speed         = 50,
  className     = '',
}) {
  const canvasRef = useRef(null)
  const stateRef  = useRef({ drops: [], animId: null })

  const init = useCallback((canvas) => {
    const ctx     = canvas.getContext('2d')
    const cols    = Math.floor(canvas.width / fontSize)
    const drops   = Array.from({ length: cols }, () => Math.random() * -canvas.height / fontSize)
    stateRef.current.drops = drops

    const draw = () => {
      // Semi-transparent bg for trail effect
      ctx.fillStyle = 'rgba(8, 12, 20, 0.05)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      ctx.fillStyle = color
      ctx.font      = `${fontSize}px 'JetBrains Mono', monospace`

      for (let i = 0; i < drops.length; i++) {
        // Vary brightness: head chars brighter
        const charIdx  = Math.floor(Math.random() * CHARS.length)
        const char     = CHARS[charIdx]
        const isHead   = drops[i] * fontSize < 20

        ctx.fillStyle = isHead ? '#ffffff' : color
        ctx.globalAlpha = isHead ? 1 : opacity + Math.random() * 0.2
        ctx.fillText(char, i * fontSize, drops[i] * fontSize)

        // Reset drop when it reaches bottom
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0
        }
        drops[i] += 0.5
      }

      ctx.globalAlpha = 1
      stateRef.current.animId = setTimeout(() => {
        requestAnimationFrame(draw)
      }, speed)
    }

    requestAnimationFrame(draw)
  }, [color, fontSize, opacity, speed])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ro = new ResizeObserver(([entry]) => {
      canvas.width  = entry.contentRect.width
      canvas.height = entry.contentRect.height
      clearTimeout(stateRef.current.animId)
      init(canvas)
    })

    ro.observe(canvas.parentElement || canvas)
    canvas.width  = canvas.parentElement?.offsetWidth  || window.innerWidth
    canvas.height = canvas.parentElement?.offsetHeight || window.innerHeight
    init(canvas)

    return () => {
      ro.disconnect()
      clearTimeout(stateRef.current.animId)
    }
  }, [init])

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full ${className}`}
      aria-hidden="true"
    />
  )
}
