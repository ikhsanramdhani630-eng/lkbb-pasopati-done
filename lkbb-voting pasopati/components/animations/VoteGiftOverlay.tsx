"use client"

import { useEffect, useId, useRef } from "react"
import {
  useVoteGift,
  type VoteGift,
} from "@/contexts/VoteGiftContext"
import { getVoteGiftTier } from "@/lib/vote-gift-tiers"
import styles from "./VoteGiftOverlay.module.css"

const DURATIONS = [2100, 2600, 3100, 3600, 4100, 4600]

const GOLD = [
  "#FCE38A",
  "#FFF7D6",
  "#D4AF37",
  "#FCE38A",
  "#FFF7D6",
]

const formatter = new Intl.NumberFormat("id-ID")

const clamp = (
  value: number,
  min = 0,
  max = 1,
) => Math.max(min, Math.min(max, value))

type Particle = {
  kind: "spark" | "star" | "confetti"
  x: number
  y: number
  vx: number
  vy: number
  born: number
  life: number
  size: number
  color: string
  spin?: number
}

export function VoteGiftIcon({
  tier,
  className,
}: {
  tier: number
  className?: string
}) {
  const id = useId().replace(
    /[^A-Za-z0-9_-]/g,
    "",
  )

  const gold = `url(#gold-${id})`
  const light = `url(#light-${id})`

  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient
          id={`gold-${id}`}
          x1="0"
          y1="0"
          x2="0.8"
          y2="1"
        >
          <stop stopColor="#FFF7D6" />
          <stop
            offset="0.35"
            stopColor="#D4AF37"
          />
          <stop
            offset="0.65"
            stopColor="#9E6E16"
          />
          <stop
            offset="1"
            stopColor="#ffe69d"
          />
        </linearGradient>

        <linearGradient
          id={`light-${id}`}
          x1="0"
          y1="0"
          x2="0"
          y2="1"
        >
          <stop stopColor="#FFF7D6" />
          <stop
            offset="1"
            stopColor="#D4AF37"
          />
        </linearGradient>
      </defs>

      {tier === 0 && (
        <>
          <path
            d="M50 8 60 38 91 50 60 60 50 92 40 60 9 50 40 38Z"
            fill={gold}
            stroke="#FFF7D6"
            strokeWidth="1.5"
          />
          <path
            d="m80 8 3 10 10 3-10 4-3 10-3-10-10-4 10-3Z"
            fill="#FFF7D6"
          />
        </>
      )}

      {tier === 1 && (
        <>
          <path
            d="m27 66-8 23 24-11Z"
            fill="#D4AF37"
          />
          <path
            d="m28 70-4 11 12-5Z"
            fill="#FFF7D6"
          />
          <path
            d="m32 41-16 8-2 22 24-12M56 65l-8 20 21-4 8-19"
            fill={gold}
            stroke="#f5d281"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M29 63C26 41 50 14 83 12c0 31-21 56-43 59Z"
            fill={light}
            stroke="#FFF7D6"
            strokeWidth="2"
          />
          <path
            d="M67 16c8-3 12-3 16-4 0 7-2 14-4 18Z"
            fill="#9E6E16"
          />
          <circle
            cx="59"
            cy="37"
            r="9"
            fill="#111a29"
            stroke="#D4AF37"
            strokeWidth="3"
          />
          <path
            d="m55 33 3-2"
            stroke="#FFF7D6"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="m31 62 9 9-9 6-6-6Z"
            fill="#9E6E16"
            stroke="#FCE38A"
          />
          <path
            d="M7 61 21 47M4 78l12-12M28 93l13-13"
            stroke="#FFF7D6"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </>
      )}

      {tier === 2 && (
        <>
          <path
            d="m50 4 6 27 17-15-8 24 29 10-29 8 8 26-17-15-6 27-7-27-18 15 9-26L5 50l29-10-9-24 18 15Z"
            fill={gold}
            stroke="#FFF7D6"
          />
          <circle
            cx="50"
            cy="50"
            r="13"
            fill="#FFF7D6"
          />
        </>
      )}

      {tier === 3 && (
        <>
          <path
            d="m13 30 21 19 16-29 17 29 21-19-9 47H23Z"
            fill={gold}
            stroke="#FFF7D6"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M25 73h53v12H25Z"
            fill={light}
            stroke="#FFF7D6"
            strokeWidth="2"
          />
          <path
            d="m49 43 8 11-8 11-8-11Z"
            fill="#FFF7D6"
            stroke="#b77b26"
          />
          <g fill={light}>
            <circle cx="13" cy="27" r="5" />
            <circle cx="50" cy="16" r="5" />
            <circle cx="89" cy="27" r="5" />
          </g>
        </>
      )}

      {tier >= 4 && (
        <>
          <path
            d="M26 22H13v15c0 13 13 20 25 20M74 22h13v15c0 13-13 20-25 20"
            fill="none"
            stroke="#D4AF37"
            strokeWidth="7"
          />
          <path
            d="M27 15h46v27c0 17-12 27-23 27S27 59 27 42Z"
            fill={gold}
            stroke="#FFF7D6"
            strokeWidth="2"
          />
          <path
            d="M44 68h12v14H44Z"
            fill={gold}
          />
          <path
            d="M31 83h38v9H31Z"
            fill={light}
            stroke="#D4AF37"
          />
          <path
            d="m50 28 4 9 10 1-8 7 3 10-9-5-9 5 3-10-8-7 10-1Z"
            fill="#FFF7D6"
            stroke="#9E6E16"
          />

          {tier === 5 && (
            <>
              <path
                d="m15 61-7 8 4 8-5 5 11 4M85 61l7 8-4 8 5 5-11 4"
                fill="none"
                stroke="#D4AF37"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="m50 0 2 6 7 2-7 2-2 6-2-6-7-2 7-2Z"
                fill="#FFF7D6"
              />
            </>
          )}
        </>
      )}
    </svg>
  )
}

function GiftAnimation({
  gift,
  onDone,
}: {
  gift: VoteGift
  onDone: (id: string) => void
}) {
  const tier = getVoteGiftTier(gift.amount).tier

  const cardRef = useRef<HTMLElement>(null)
  const sceneRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const iconRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const card = cardRef.current
    const scene = sceneRef.current
    const canvas = canvasRef.current
    const icon = iconRef.current

    if (!card || !scene || !canvas || !icon) {
      return
    }

    const ctx = canvas.getContext("2d")
    const duration = DURATIONS[tier]

    if (!ctx) {
      card.style.opacity = "1"

      const fallback = window.setTimeout(
        () => onDone(gift.id),
        duration,
      )

      return () => {
        window.clearTimeout(fallback)
      }
    }

    const media = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    )

    let reduced = media.matches
    let width = 104
    let height = 104
    let seed = 497
    let raf = 0
    let stopped = false
    let particles: Particle[] = []

    const started = performance.now()

    const random = () => {
      seed = (seed * 16807) % 2147483647
      return (seed - 1) / 2147483646
    }

    const burst = (
      x: number,
      y: number,
      count: number,
      born: number,
      speed: number,
    ) => {
      for (let i = 0; i < count; i++) {
        const angle =
          Math.PI * 2 * i / count +
          random() * 0.15

        particles.push({
          kind: "star",
          x,
          y,
          vx:
            Math.cos(angle) *
            speed *
            (0.5 + random() * 0.5),
          vy:
            Math.sin(angle) *
            speed *
            (0.5 + random() * 0.5),
          born,
          life: 1.2 + random() * 0.8,
          size: 1 + random() * 1.5,
          color: GOLD[i % 5],
        })
      }
    }

    const fit = () => {
      const rect = scene.getBoundingClientRect()

      const dpr = Math.min(
        window.devicePixelRatio || 1,
        2,
      )

      width = rect.width
      height = rect.height

      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      seed =
        497 +
        (gift.amount % 1000000) +
        tier * 17

      particles = []

      if (tier <= 1) {
        const count = tier === 0 ? 12 : 16

        for (let i = 0; i < count; i++) {
          particles.push({
            kind: "spark",
            x: width * (
              0.15 + random() * 0.55
            ),
            y: height * (
              0.35 + random() * 0.45
            ),
            vx:
              tier === 0
                ? (random() - 0.5) * 8
                : -7 - random() * 7,
            vy:
              tier === 0
                ? -6 - random() * 12
                : 9 + random() * 9,
            born:
              random() *
              (tier === 0 ? 0.3 : 1.7),
            life:
              tier === 0
                ? 1.2 + random() * 0.6
                : 0.65 + random() * 0.4,
            size:
              tier === 0
                ? 2 + random() * 3
                : 0.8 + random() * 0.8,
            color: GOLD[i % 5],
          })
        }
      }

      if (tier === 2) {
        burst(
          width * 0.5,
          height * 0.45,
          34,
          0.1,
          width * 0.65,
        )

        burst(
          width * 0.5,
          height * 0.45,
          16,
          0.65,
          width * 0.4,
        )
      }

      if (tier >= 3) {
        const count = tier === 3 ? 34 : 48

        for (let i = 0; i < count; i++) {
          particles.push({
            kind: "confetti",
            x: random() * width,
            y:
              -30 -
              random() * height * 0.25,
            vx: (random() - 0.5) * 35,
            vy:
              height *
              (0.18 + random() * 0.22),
            born: random() * 0.9,
            life: 4,
            size: 3 + random() * 3,
            color: GOLD[i % 5],
            spin: random() * 6,
          })
        }
      }

      if (tier === 5) {
        burst(
          width * 0.22,
          height * 0.25,
          32,
          0.2,
          width * 0.4,
        )

        burst(
          width * 0.8,
          height * 0.3,
          32,
          0.85,
          width * 0.4,
        )

        burst(
          width * 0.5,
          height * 0.15,
          38,
          1.55,
          width * 0.46,
        )

        burst(
          width * 0.27,
          height * 0.43,
          26,
          2.3,
          width * 0.3,
        )

        burst(
          width * 0.76,
          height * 0.43,
          26,
          2.8,
          width * 0.3,
        )
      }
    }

    const drawParticle = (
      particle: Particle,
      elapsed: number,
    ) => {
      const t = elapsed - particle.born

      if (t < 0 || t > particle.life) {
        return
      }

      const x =
        particle.x +
        particle.vx * t +
        (
          particle.kind === "confetti"
            ? Math.sin(
                t * 3 + (particle.spin || 0),
              ) * 12
            : 0
        )

      const y =
        particle.y +
        particle.vy * t +
        (
          particle.kind === "star"
            ? height * 0.0175 * t * t
            : 0
        )

      const alpha =
        Math.min(1, t * 9) *
        Math.pow(
          1 - t / particle.life,
          0.6,
        )

      ctx.save()
      ctx.globalAlpha = alpha
      ctx.translate(x, y)

      if (particle.kind === "confetti") {
        ctx.rotate(
          t * 3 + (particle.spin || 0),
        )

        ctx.scale(
          Math.cos(
            t * 5 + (particle.spin || 0),
          ),
          1,
        )

        ctx.fillStyle = particle.color

        ctx.fillRect(
          -particle.size * 0.5,
          -particle.size,
          particle.size,
          particle.size * 2,
        )
      } else {
        if (particle.kind === "star") {
          ctx.globalAlpha = alpha * 0.3
          ctx.strokeStyle = particle.color
          ctx.lineWidth = 1

          ctx.beginPath()
          ctx.moveTo(
            -particle.vx * 0.05,
            -particle.vy * 0.05,
          )
          ctx.lineTo(0, 0)
          ctx.stroke()

          ctx.globalAlpha = alpha
        }

        const size = particle.size

        ctx.fillStyle = particle.color
        ctx.shadowColor = particle.color

        ctx.shadowBlur =
          particle.kind === "spark" ? 7 : 4

        ctx.beginPath()
        ctx.moveTo(0, -size * 1.5)
        ctx.lineTo(size * 0.4, -size * 0.4)
        ctx.lineTo(size * 1.5, 0)
        ctx.lineTo(size * 0.4, size * 0.4)
        ctx.lineTo(0, size * 1.5)
        ctx.lineTo(-size * 0.4, size * 0.4)
        ctx.lineTo(-size * 1.5, 0)
        ctx.lineTo(-size * 0.4, -size * 0.4)
        ctx.closePath()
        ctx.fill()
      }

      ctx.restore()
    }

    const frame = (now: number) => {
      if (stopped) {
        return
      }

      const t = Math.min(
        now - started,
        duration,
      )

      const opacity = Math.min(
        clamp(t / 300),
        clamp((duration - t) / 450),
      )

      ctx.clearRect(0, 0, width, height)

      card.style.opacity = String(opacity)

      card.style.transform = reduced
        ? "none"
        : `translateX(${
            Math.pow(
              1 - clamp(t / 300),
              3,
            ) * 16
          }px)`

      icon.style.transform = "none"

      if (t >= duration) {
        stopped = true
        onDone(gift.id)
        return
      }

      if (!reduced) {
        if (tier === 1) {
          const progress = t / duration

          icon.style.transform = `
            translate(
              ${(progress - 0.5) * 26}px,
              ${12 - progress * 26}px
            )
            rotate(${
              -4 + Math.sin(t / 180) * 2
            }deg)
          `

          ctx.save()
          ctx.lineCap = "round"

          for (let i = 0; i < 4; i++) {
            const shift =
              (t / 650 + i * 0.27) % 1

            ctx.globalAlpha =
              (1 - shift) * 0.55 * opacity

            ctx.strokeStyle =
              i % 2
                ? "#FFF7D6"
                : "#D4AF37"

            ctx.lineWidth = 1.2

            ctx.beginPath()

            ctx.moveTo(
              width * (0.53 - shift * 0.1),
              height * (
                0.48 +
                shift * 0.1 +
                i * 0.08
              ),
            )

            ctx.quadraticCurveTo(
              width * (0.25 - shift * 0.1),
              height * (
                0.7 +
                shift * 0.14 +
                i * 0.05
              ),
              width * 0.06,
              height * (
                0.75 +
                shift * 0.15 +
                i * 0.06
              ),
            )

            ctx.stroke()
          }

          ctx.restore()
        }

        if (tier >= 4) {
          ctx.save()

          ctx.translate(
            width * 0.5,
            height * 0.4,
          )

          ctx.rotate(t / 8500)
          ctx.globalAlpha = opacity * 0.16

          for (let i = 0; i < 10; i++) {
            ctx.rotate(Math.PI / 5)

            const gradient =
              ctx.createLinearGradient(
                0,
                0,
                0,
                -height * 0.7,
              )

            gradient.addColorStop(
              0,
              "#FFF7D6",
            )

            gradient.addColorStop(
              1,
              "#FFF7D600",
            )

            ctx.fillStyle = gradient

            ctx.beginPath()
            ctx.moveTo(0, 0)

            ctx.lineTo(
              -width * 0.1,
              -height * 0.7,
            )

            ctx.lineTo(
              width * 0.1,
              -height * 0.7,
            )

            ctx.closePath()
            ctx.fill()
          }

          ctx.restore()
        }

        if (tier === 2) {
          const progress = clamp(t / 1800)

          ctx.save()

          ctx.globalAlpha =
            opacity * (1 - progress) * 0.5

          ctx.strokeStyle = "#FFF7D6"
          ctx.lineWidth = 2

          ctx.beginPath()

          ctx.arc(
            width * 0.5,
            height * 0.45,
            4 + progress * width * 0.45,
            0,
            Math.PI * 2,
          )

          ctx.stroke()
          ctx.restore()
        }

        particles.forEach((particle) => {
          drawParticle(
            particle,
            t / 1000,
          )
        })
      }

      raf = window.requestAnimationFrame(frame)
    }

    const updateMotion = () => {
      reduced = media.matches
    }

    const observer = new ResizeObserver(fit)

    observer.observe(scene)

    media.addEventListener(
      "change",
      updateMotion,
    )

    fit()

    raf = window.requestAnimationFrame(frame)

    return () => {
      stopped = true
      window.cancelAnimationFrame(raf)
      observer.disconnect()

      media.removeEventListener(
        "change",
        updateMotion,
      )

      ctx.clearRect(0, 0, width, height)
    }
  }, [
    gift.id,
    gift.amount,
    onDone,
    tier,
  ])

  return (
    <article
      ref={cardRef}
      className={styles.card}
      data-tier={tier}
    >
      <div
        ref={sceneRef}
        className={styles.scene}
        aria-hidden="true"
      >
        <canvas
          ref={canvasRef}
          className={styles.canvas}
        />

        <div
          ref={iconRef}
          className={styles.icon}
        >
          <VoteGiftIcon tier={tier} />
        </div>
      </div>

      <div className={styles.copy}>
        <p className={styles.name}>
          {gift.voterName || "Pendukung"}
        </p>

        <p className={styles.count}>
          <strong>
            +{formatter.format(gift.amount)}
          </strong>
          <span>VOTE</span>
        </p>

        <p className={styles.team}>
          untuk {gift.teamName}
        </p>
      </div>
    </article>
  )
}

export default function VoteGiftOverlay() {
  const {
    currentGift,
    finishGift,
  } = useVoteGift()

  return (
    <div
      className={styles.slot}
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      {currentGift && (
        <GiftAnimation
          key={currentGift.id}
          gift={currentGift}
          onDone={finishGift}
        />
      )}
    </div>
  )
}