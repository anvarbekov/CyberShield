'use client'

/**
 * CyberShield — Particle Field
 * Animated floating particles with connection lines.
 * Used on Hero and Landing sections for depth & atmosphere.
 */

import { useEffect, useRef, useCallback } from 'react'

const PARTICLE_COUNT = 80
const CONNECTION_DISTANCE = 120
const PARTICLE_SPEED = 0.4

export default function ParticleField({
  color    = '#00d4cc',
  opacity  = 0.6,
  className = '',
}) {
  const canvasRef = useRef(null)
  const stateRef  = useRef({ particles: [], animId: null, mouse: { x: -9999, y: -9999 } })

  class Particle {
    constructor(w, h) {
      this.reset(w, h)
    }

    reset(w, h) {
      this.x  = Math.random() * w
      this.y  = Math.random() * h
      this.vx = (Math.random() - 0.5) * PARTICLE_SPEED
      this.vy = (Math.random() - 0.5) * PARTICLE_SPEED
      this.r  = Math.random() * 1.5 + 0.5
      this.alpha = Math.random() * 0.5 + 0.2
    }

    update(w, h) {
      this.x += this.vx
      this.y += this.vy
      if (this.x < 0 || this.x > w) this.vx *= -1
      if (this.y < 0 || this.y > h) this.vy *= -1
    }
  }

  const init = useCallback((canvas) => {
    const ctx  = canvas.getContext('2d')
    const w    = canvas.width
    const h    = canvas.height
    const state = stateRef.current

    state.particles = Array.from({ length: PARTICLE_COUNT }, () => new Particle(w, h))

    const draw = () => {
      ctx.clearRect(0, 0, w, h)

      const { mouse } = state

      // Draw connections
      for (let i = 0; i < state.particles.length; i++) {
        for (let j = i + 1; j < state.particles.length; j++) {
          const p1 = state.particles[i]
          const p2 = state.particles[j]
          const dx = p1.x - p2.x
          const dy = p1.y - p2.y
          const dist = Math.sqrt(dx * dx + dy * dy)

          if (dist < CONNECTION_DISTANCE) {
            const lineAlpha = (1 - dist / CONNECTION_DISTANCE) * 0.15
            ctx.beginPath()
            ctx.strokeStyle = color
            ctx.globalAlpha = lineAlpha
            ctx.lineWidth   = 0.5
            ctx.moveTo(p1.x, p1.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.stroke()
          }
        }

        // Mouse interaction
        const p = state.particles[i]
        const mdx = p.x - mouse.x
        const mdy = p.y - mouse.y
        const mDist = Math.sqrt(mdx * mdx + mdy * mdy)

        if (mDist < 150) {
          const lineAlpha = (1 - mDist / 150) * 0.35
          ctx.beginPath()
          ctx.strokeStyle = color
          ctx.globalAlpha = lineAlpha
          ctx.lineWidth   = 1
          ctx.moveTo(p.x, p.y)
          ctx.lineTo(mouse.x, mouse.y)
          ctx.stroke()
        }
      }

      // Draw particles
      for (const p of state.particles) {
        p.update(w, h)
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = color
        ctx.globalAlpha = p.alpha * opacity
        ctx.fill()
      }

      ctx.globalAlpha = 1
      state.animId = requestAnimationFrame(draw)
    }

    cancelAnimationFrame(state.animId)
    draw()
  }, [color, opacity])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const onMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      stateRef.current.mouse = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      }
    }

    const onMouseLeave = () => {
      stateRef.current.mouse = { x: -9999, y: -9999 }
    }

    const ro = new ResizeObserver(() => {
      canvas.width  = canvas.parentElement?.offsetWidth  || window.innerWidth
      canvas.height = canvas.parentElement?.offsetHeight || window.innerHeight
      init(canvas)
    })

    canvas.width  = canvas.parentElement?.offsetWidth  || window.innerWidth
    canvas.height = canvas.parentElement?.offsetHeight || window.innerHeight
    ro.observe(canvas.parentElement || canvas)
    init(canvas)

    window.addEventListener('mousemove', onMouseMove, { passive: true })
    window.addEventListener('mouseleave', onMouseLeave)

    return () => {
      ro.disconnect()
      cancelAnimationFrame(stateRef.current.animId)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseleave', onMouseLeave)
    }
  }, [init])

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
      aria-hidden="true"
    />
  )
}
