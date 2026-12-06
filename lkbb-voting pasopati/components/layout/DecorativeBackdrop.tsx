"use client"

import { useEffect, useRef } from "react"

type Particle = {
  x: number
  y: number
  r: number
  vx: number
  vy: number
  a: number
}

export default function DecorativeBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const goldRgb = getComputedStyle(document.documentElement)
      .getPropertyValue("--gold-rgb")
      .trim()
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches

    const particles: Particle[] = []
    let frame = 0
    let width = 0
    let height = 0

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.round(width * ratio)
      canvas.height = Math.round(height * ratio)
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
    }

    resize()
    window.addEventListener("resize", resize)

    for (let i = 0; i < 42; i += 1) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.7 + Math.random() * 1.6,
        vx: (Math.random() - 0.5) * 0.18,
        vy: -0.14 - Math.random() * 0.25,
        a: 0.2 + Math.random() * 0.55,
      })
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)

      for (const p of particles) {
        if (!reducedMotion) {
          p.x += p.vx
          p.y += p.vy

          if (p.y < -8) {
            p.y = height + 8
            p.x = Math.random() * width
          }
          if (p.x < -8) p.x = width + 8
          if (p.x > width + 8) p.x = -8
        }

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${goldRgb}, ${p.a})`
        ctx.fill()
      }

      if (!reducedMotion) frame = window.requestAnimationFrame(draw)
    }

    draw()

    return () => {
      window.removeEventListener("resize", resize)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <>
      <div className="pasopati-ambient" aria-hidden="true" />
      <div
        className="pasopati-column pasopati-column-left"
        aria-hidden="true"
      />
      <div
        className="pasopati-column pasopati-column-right"
        aria-hidden="true"
      />
      <canvas
        id="pasopatiParticleCanvas"
        className="bg-particle-canvas"
        ref={canvasRef}
        aria-hidden="true"
      />
      <div className="event-ornament-layer" aria-hidden="true">
        <img
          className="event-ornament event-curtain event-curtain-left"
          src="/assets/event-ornaments/curtain-left.webp"
          alt=""
          loading="lazy"
          decoding="async"
        />
        <img
          className="event-ornament event-curtain event-curtain-right"
          src="/assets/event-ornaments/curtain-right.webp"
          alt=""
          loading="lazy"
          decoding="async"
        />
        <img
          className="event-ornament event-statue event-statue-left"
          src="/assets/event-ornaments/trident-king-left.webp"
          alt=""
          loading="lazy"
          decoding="async"
        />
        <img
          className="event-ornament event-statue event-statue-right"
          src="/assets/event-ornaments/muse-right.webp"
          alt=""
          loading="lazy"
          decoding="async"
        />
        <img
          className="event-ornament event-vase event-vase-left"
          src="/assets/event-ornaments/vase-gold-left.webp"
          alt=""
          loading="lazy"
          decoding="async"
        />
        <img
          className="event-ornament event-vase event-vase-right"
          src="/assets/event-ornaments/vase-gold-right.webp"
          alt=""
          loading="lazy"
          decoding="async"
        />
        <img
          className="event-ornament event-emblem"
          src="/assets/event-ornaments/laurel-emblem.webp"
          alt=""
          loading="lazy"
          decoding="async"
        />
        <img
          className="event-ornament event-flourish"
          src="/assets/event-ornaments/fleur-de-lis.webp"
          alt=""
          loading="lazy"
          decoding="async"
        />
      </div>
    </>
  )
}
