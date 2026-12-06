"use client"

import Image from "next/image"
import type { Team } from "@/lib/types"

type TeamArtworkProps = {
  team: Pick<Team, "id" | "name">
  className?: string
  framed?: boolean
}

export default function TeamArtwork({
  team,
  className = "",
  framed = false,
}: TeamArtworkProps) {
  const teamId = String(team.id)

  return (
    <div
      className={`
        relative
        overflow-hidden
        rounded-xl
        bg-[var(--bg-obsidian)]
        ${framed ? "team-photo-frame" : ""}
        ${className}
      `}
    >
      <div className="team-artwork__photo relative h-full w-full overflow-hidden rounded-[inherit]">
        <Image
          src={`/assets/teams/${teamId}.jpg`}
          alt={team.name}
          fill
          priority={Number(teamId) <= 10}
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 400px"
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
      </div>

      {framed &&
        ["top-left", "top-right", "bottom-right", "bottom-left"].map(
          (corner) => (
            <svg
              key={corner}
              className={`team-photo-frame__corner team-photo-frame__corner--${corner}`}
              viewBox="0 0 32 32"
              fill="none"
              aria-hidden="true"
              focusable="false"
            >
              <path
                d="M2 29V12A10 10 0 0 1 12 2h17L24 7H13a6 6 0 0 0-6 6v11Z"
                fill="#140D04"
                stroke="#FFF7D6"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />

              <path
                d="M5 20c0-7 11-5 11-11a3 3 0 0 0-6 0c0 4 8 2 10-4"
                stroke="#D4AF37"
                strokeWidth="1.2"
                strokeLinecap="round"
              />

              <path
                d="m6 6 3-2 3 2-3 3Z"
                fill="#FFF7D6"
              />
            </svg>
          ),
        )}
    </div>
  )
}