"use client"

import { formatNumber } from "@/lib/constants"

const quick = [10, 50, 100, 500, 1000]

export default function VoteQuantity({
  quantity,
  onChange,
  error,
}: {
  quantity: number
  onChange: (value: number) => void
  error?: string
}) {
  const update = (value: number) => {
    onChange(Math.max(1, Math.trunc(value)))
  }

  return (
    <fieldset>
      {/* =====================================================
          JUDUL JUMLAH VOTE
          ===================================================== */}

      <legend className="ornament-line display w-full text-center text-sm text-[#FCE38A]">
        PILIH JUMLAH VOTE
      </legend>

      {/* =====================================================
          INPUT JUMLAH VOTE
          ===================================================== */}

      <div className="gold-panel mt-4 flex items-center justify-between rounded-xl bg-[#0F0A06] px-8 py-4">
        {/* TOMBOL KURANG */}

        <button
          aria-label="Kurangi jumlah vote"
          className="filter-tab-btn flex size-10 items-center justify-center rounded-xl text-xl"
          onClick={() => update(quantity - 1)}
          type="button"
        >
          −
        </button>

        {/* INPUT JUMLAH */}

        <input
          aria-label="Jumlah vote"
          className="form-input w-28 border-transparent bg-transparent text-center text-3xl font-bold text-[#FFF7D6]"
          inputMode="numeric"
          min="1"
          onChange={(event) => {
            const raw = event.target.value

            if (/^\d+$/.test(raw)) {
              onChange(Number(raw))
            }
          }}
          step="1"
          type="number"
          value={quantity}
        />

        {/* TOMBOL TAMBAH */}

        <button
          aria-label="Tambah jumlah vote"
          className="filter-tab-btn flex size-10 items-center justify-center rounded-xl text-xl"
          onClick={() => update(quantity + 1)}
          type="button"
        >
          +
        </button>
      </div>

      {/* =====================================================
          QUICK VOTE
          ===================================================== */}

      <div className="mt-3 grid grid-cols-5 gap-1.5">
        {quick.map((value) => (
          <button
            className={`filter-tab-btn py-2.5 text-[10px] ${
              quantity === value ? "active" : ""
            }`}
            key={value}
            onClick={() => update(value)}
            type="button"
          >
            {formatNumber(value)}
          </button>
        ))}
      </div>

      {/* =====================================================
          ERROR
          ===================================================== */}

      {error && (
        <p
          className="mt-2 text-xs text-[#D4AF37]"
          role="alert"
        >
          {error}
        </p>
      )}
    </fieldset>
  )
}