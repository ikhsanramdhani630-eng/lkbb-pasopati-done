import type { ReactNode } from "react"

export default function GoldPanel({
  children,
  className = "",
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div className={`gold-panel ${className}`}>{children}</div>
  )
}
