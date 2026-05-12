'use client'

import { useEffect, useRef } from 'react'

export function StarField() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const stars: { x: number; y: number; r: number; opacity: number; speed: number; hue: number }[] = []
    for (let i = 0; i < 180; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.4 + 0.3,
        opacity: Math.random() * 0.7 + 0.1,
        speed: Math.random() * 0.012 + 0.004,
        hue: [185, 100, 270][Math.floor(Math.random() * 3)],
      })
    }

    let frame = 0
    let animId: number

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      frame++

      stars.forEach((s, i) => {
        const pulse = Math.sin(frame * s.speed + i) * 0.4 + 0.6
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r * pulse, 0, Math.PI * 2)
        ctx.fillStyle = `hsla(${s.hue}, 90%, 80%, ${s.opacity * pulse})`
        ctx.fill()

        // subtle glow
        if (s.r > 1) {
          ctx.beginPath()
          ctx.arc(s.x, s.y, s.r * 3 * pulse, 0, Math.PI * 2)
          const grd = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 3 * pulse)
          grd.addColorStop(0, `hsla(${s.hue}, 90%, 80%, ${s.opacity * 0.3})`)
          grd.addColorStop(1, `hsla(${s.hue}, 90%, 80%, 0)`)
          ctx.fillStyle = grd
          ctx.fill()
        }
      })

      animId = requestAnimationFrame(draw)
    }

    draw()
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute', inset: 0,
        width: '100%', height: '100%',
        pointerEvents: 'none',
        opacity: 0.9,
      }}
      aria-hidden="true"
    />
  )
}
