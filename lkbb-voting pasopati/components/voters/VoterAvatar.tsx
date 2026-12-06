type Props = {
  className?: string
}

export default function VoterAvatar({
  className = "",
}: Props) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center overflow-hidden rounded-xl border border-[var(--gold-mid)] bg-gradient-to-br from-[var(--bg-espresso)] to-[var(--bg-obsidian)] text-[var(--gold-bright)] ${className}`}
    >
      <svg
        className="h-3/4 w-3/4 max-w-20"
        fill="none"
        focusable="false"
        viewBox="0 0 80 80"
      >
        <circle
          cx="40"
          cy="40"
          r="34"
          stroke="currentColor"
          strokeOpacity="0.25"
          strokeWidth="2"
        />

        <circle
          cx="40"
          cy="29"
          r="11"
          fill="currentColor"
        />

        <path
          d="M20 61c0-11 8.5-18 20-18s20 7 20 18"
          fill="currentColor"
        />
      </svg>
    </div>
  )
}