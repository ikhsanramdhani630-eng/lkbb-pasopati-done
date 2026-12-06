"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import type { CSSProperties } from "react"
import NavIcon from "./NavIcon"
import styles from "./NavigationBar.module.css"

const links = [
  ["/", "BERANDA", "home"],
  ["/dukung", "DUKUNG", "support"],
  ["/peringkat", "PERINGKAT", "rank"],
  ["/top-voter", "TOP VOTER", "voter"],
] as const

interface NavigationBarProps {
  variant?: "desktop" | "mobile"
  className?: string
}

export default function NavigationBar({
  variant,
  className = "",
}: NavigationBarProps) {
  const pathname = usePathname()

  const activeIndex = links.findIndex(
    ([href]) =>
      pathname === href ||
      (href !== "/" && pathname.startsWith(`${href}/`)) ||
      (href === "/dukung" && pathname.startsWith("/vote/")),
  )

  const variantClass =
    variant === "mobile"
      ? styles.mobile
      : variant === "desktop"
        ? styles.desktop
        : ""

  return (
    <nav
      aria-label="Navigasi utama"
      className={`${styles.navigation} ${variantClass} ${className}`.trim()}
      style={{ "--index": Math.max(activeIndex, 0) } as CSSProperties}
    >
      <div
        className={styles.floatingTrack}
        aria-hidden="true"
        data-visible={activeIndex >= 0}
      />

      {links.map(([href, label, icon], index) => {
        const active = activeIndex === index

        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={styles.link}
          >
            <span className={styles.iconWrap}>
              <NavIcon type={icon} />
            </span>

            <span className={styles.label}>{label}</span>
          </Link>
        )
      })}
    </nav>
  )
}
