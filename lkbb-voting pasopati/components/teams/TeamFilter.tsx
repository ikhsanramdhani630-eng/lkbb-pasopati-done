"use client"

import type { Category } from "@/lib/types"

export default function TeamFilter({
  value,
  onChange,
  all = false,
}: {
  value: Category | "SEMUA"
  onChange: (category: Category | "SEMUA") => void
  all?: boolean
}) {
  const options: Array<Category | "SEMUA"> = all
    ? ["SEMUA", "SD", "SMP", "SMA"]
    : ["SD", "SMP", "SMA"]

  return (
    <div
      className="relative z-50 flex flex-wrap justify-center gap-2"
      role="group"
      aria-label="Filter kategori"
    >
      {options.map((category) => {
        const label =
          category === "SD"
            ? "SD/MI"
            : category === "SMP"
              ? "SMP/MTs"
              : category === "SMA"
                ? "SMA/SMK/MA"
                : category

        return (
          <button
            key={category}
            type="button"
            className={`filter-tab-btn relative z-50 min-w-16 px-4 py-2 text-[11px] ${
              value === category ? "active" : ""
            }`}
            aria-pressed={value === category}
            onPointerUp={() => onChange(category)}
            onClick={() => onChange(category)}
          >
            {label}
          </button>
        )
      })}
    </div>
  )
}