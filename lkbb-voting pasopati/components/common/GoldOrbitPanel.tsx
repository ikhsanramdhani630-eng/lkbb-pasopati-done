"use client"

import { useEffect, useRef, type ReactNode } from "react"
import styles from "./GoldOrbitPanel.module.css"

type Props = {
  children: ReactNode
  className?: string
  tone?: "dark" | "gold"
  shape?: "card" | "podium"
}

const panels = new Map<HTMLElement, boolean>()

let viewportObserver: IntersectionObserver | undefined

function updateMotion() {
  const pageVisible = document.visibilityState !== "hidden"

  panels.forEach((nearViewport, panel) => {
    const active = String(pageVisible && nearViewport)

    if (panel.dataset.orbitActive !== active) {
      panel.dataset.orbitActive = active
    }
  })
}

function observeMotion(panel: HTMLElement) {
  if (panels.size === 0) {
    document.addEventListener(
      "visibilitychange",
      updateMotion,
    )
  }

  panels.set(panel, false)

  if (typeof IntersectionObserver === "undefined") {
    panels.set(panel, true)
    updateMotion()
  } else {
    if (!viewportObserver) {
      viewportObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const target = entry.target as HTMLElement

            if (!panels.has(target)) return

            panels.set(target, entry.isIntersecting)
          })

          updateMotion()
        },
        {
          rootMargin: "80px 0px",
          threshold: 0,
        },
      )
    }

    viewportObserver.observe(panel)
  }

  return () => {
    viewportObserver?.unobserve(panel)
    panels.delete(panel)

    delete panel.dataset.orbitActive

    if (panels.size === 0) {
      viewportObserver?.disconnect()
      viewportObserver = undefined

      document.removeEventListener(
        "visibilitychange",
        updateMotion,
      )
    }
  }
}

export default function GoldOrbitPanel({
  children,
  className = "",
  tone = "dark",
  shape = "card",
}: Props) {
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const panel = panelRef.current

    if (!panel) return

    let previousSize = 0

    function updateSize() {
      if (!panel) return

      const { width, height } = panel.getBoundingClientRect()

      if (width <= 0 || height <= 0) return

      const size = Math.ceil(Math.hypot(width, height)) + 16

      if (size === previousSize) return

      previousSize = size

      panel.style.setProperty(
        "--lkbb-card-ring-size",
        `${size}px`,
      )
    }

    updateSize()

    const stopMotion = observeMotion(panel)

    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", updateSize)

      return () => {
        window.removeEventListener("resize", updateSize)
        stopMotion()
      }
    }

    const observer = new ResizeObserver(updateSize)

    observer.observe(panel)

    return () => {
      observer.disconnect()
      stopMotion()
    }
  }, [])

  const classes = [
    "gold-panel",
    styles.panel,
    tone === "gold" ? styles.gold : "",
    shape === "podium" ? styles.podium : "",
    className,
  ]
    .filter(Boolean)
    .join(" ")

  return (
    <div ref={panelRef} className={classes}>
      <div className={styles.content}>
        {children}
      </div>
    </div>
  )
}