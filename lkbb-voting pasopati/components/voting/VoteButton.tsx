"use client"

import type { ButtonHTMLAttributes, ReactNode } from "react"

type VoteButtonProps = {
  children?: ReactNode
} & ButtonHTMLAttributes<HTMLButtonElement>

export default function VoteButton({
  children = "LANJUT KE PEMBAYARAN",
  disabled = false,
  className = "",
  ...props
}: VoteButtonProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      className={`
        gold-action-btn
        mt-5
        flex
        min-h-12
        w-full
        rounded-xl
        px-6
        text-sm
        touch-manipulation
        select-none
        ${disabled ? "cursor-not-allowed" : "cursor-pointer"}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  )
}
