import type { ReactNode } from "react"

export default function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-lg border border-[rgba(212,175,55,0.45)] bg-[var(--bg-obsidian)] px-2.5 py-1 text-[10px] font-bold text-[var(--gold-bright)]">
      {children}
    </span>
  )
}
