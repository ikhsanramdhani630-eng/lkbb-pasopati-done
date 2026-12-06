"use client"

import { useEffect, useState } from "react"
import { getVotingCloseAt } from "@/lib/voting"

type CountdownValues = {
  days: number
  hours: number
  minutes: number
  seconds: number
}

function getRemainingTime(targetTime: number): CountdownValues {
  const difference = targetTime - Date.now()

  if (difference <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    }
  }

  const totalSeconds = Math.floor(
    difference / 1000,
  )

  return {
    days: Math.floor(
      totalSeconds / (24 * 60 * 60),
    ),
    hours: Math.floor(
      (totalSeconds % (24 * 60 * 60)) /
        (60 * 60),
    ),
    minutes: Math.floor(
      (totalSeconds % (60 * 60)) / 60,
    ),
    seconds: totalSeconds % 60,
  }
}

function padNumber(value: number) {
  return String(value).padStart(2, "0")
}

export default function Countdown({
  compact = false,
}: {
  compact?: boolean
}) {
  const [time, setTime] =
    useState<CountdownValues>({
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    })

  const targetTime = getVotingCloseAt().getTime()

  useEffect(() => {
    const updateCountdown = () => {
      setTime(getRemainingTime(targetTime))
    }

    updateCountdown()

    const interval = window.setInterval(
      updateCountdown,
      1000,
    )

    return () => {
      window.clearInterval(interval)
    }
  }, [targetTime])

  const units = [
    ["HARI", padNumber(time.days)],
    ["JAM", padNumber(time.hours)],
    ["MENIT", padNumber(time.minutes)],
    ["DETIK", padNumber(time.seconds)],
  ]

  const isExpired =
    targetTime <= Date.now()

  return (
    <div
      className={`grid grid-cols-2 gap-2 ${
        compact ? "max-w-56" : "max-w-72"
      } mx-auto`}
    >
      {units.map(([label, value]) => (
        <div
          className="rounded-xl border border-[rgba(212,175,55,0.38)] bg-[var(--bg-obsidian)]/80 py-2 text-center"
          key={label}
        >
          <div className="text-[8px] font-bold text-[#FCE38A]">
            {label}
          </div>

          <div
            className={`${
              compact ? "text-lg" : "text-2xl"
            } font-bold text-[#FFF7D6]`}
          >
            {value}
          </div>
        </div>
      ))}

      {isExpired && (
        <div className="col-span-2 pt-1 text-center text-[9px] font-bold uppercase tracking-wide text-[#FCE38A]">
          Voting telah berakhir
        </div>
      )}
    </div>
  )
}