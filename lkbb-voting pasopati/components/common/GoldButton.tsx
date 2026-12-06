import Link from "next/link"
import type { ButtonHTMLAttributes, ReactNode } from "react"
import styles from "./GoldButton.module.css"

type Props = {
  children: ReactNode
  href?: string
  className?: string
  variant?: "default" | "orbit"
} & ButtonHTMLAttributes<HTMLButtonElement>

export default function GoldButton({
  children,
  href,
  className = "",
  variant = "default",
  disabled,
  ...props
}: Props) {
  const classes = `
    ${variant === "orbit" ? styles.orbit : "gold-button gold-action-btn"}
    display
    inline-flex
    min-h-11
    items-center
    justify-center
    rounded-xl
    px-6
    text-center
    text-sm
    uppercase
    transition
    cursor-pointer
    touch-manipulation
    select-none
    ${className}
  `

  const content =
    variant === "orbit" ? (
      <span className={styles.label}>{children}</span>
    ) : (
      children
    )

  if (href && disabled) {
    return (
      <span
        className={classes}
        role="link"
        aria-disabled="true"
      >
        {content}
      </span>
    )
  }

  if (href) {
    return (
      <Link className={classes} href={href}>
        {content}
      </Link>
    )
  }

  return (
    <button
      className={classes}
      disabled={disabled}
      {...props}
    >
      {content}
    </button>
  )
}