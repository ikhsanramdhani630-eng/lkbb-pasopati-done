"use client"

import Script from "next/script"
import { useEffect, useMemo, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import type { VoteTransaction } from "@/lib/types"
import Badge from "../common/Badge"
import GoldButton from "../common/GoldButton"
import GoldPanel from "../common/GoldPanel"
import GoldOrbitPanel from "../common/GoldOrbitPanel"
import { useVoting } from "../providers/VotingProvider"
import TeamArtwork from "../teams/TeamArtwork"
import OrderSummary from "../voting/OrderSummary"
import VoteAnimationSelector from "../voting/VoteAnimationSelector"
import VoteButton from "../voting/VoteButton"
import VoteSummary from "../voting/VoteSummary"
import { VOTE_PRICE } from "@/lib/constants"
import { getVotingCloseAt } from "@/lib/voting"

type SnapTransactionResult = Record<string, unknown>

function formatSnapValue(value: unknown): string {
  if (value === null || value === undefined) {
    return ""
  }

  if (
    typeof value === "string" ||
    typeof value === "number" ||
    typeof value === "boolean"
  ) {
    return String(value)
  }

  if (Array.isArray(value)) {
    return value
      .map((item) => formatSnapValue(item))
      .filter(Boolean)
      .join(", ")
  }

  try {
    const serialized = JSON.stringify(value)

    return serialized ?? ""
  } catch {
    return String(value)
  }
}

function getSnapResultDetail(
  result: SnapTransactionResult,
): string {
  const fields: Array<[string, unknown]> = [
    ["Kode", result.status_code],
    ["Pesan", result.status_message],
    ["Status", result.transaction_status],
    ["Metode", result.payment_type],
    ["Order ID", result.order_id],
  ]

  return fields
    .map(([label, value]) => {
      const formatted = formatSnapValue(value)

      return formatted
        ? `${label}: ${formatted}`
        : ""
    })
    .filter(Boolean)
    .join(" • ")
}

type MidtransSnap = {
  pay: (
    snapToken: string,
    options?: {
      enabledPayments?: string[]
      language?: "id" | "en"
      onSuccess?: (
        result: SnapTransactionResult,
      ) => void
      onPending?: (
        result: SnapTransactionResult,
      ) => void
      onError?: (
        result: SnapTransactionResult,
      ) => void
      onClose?: () => void
    },
  ) => void
}

declare global {
  interface Window {
    snap?: MidtransSnap
  }
}

const MIDTRANS_CLIENT_KEY =
  process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY

const MIDTRANS_IS_PRODUCTION =
  process.env.NEXT_PUBLIC_MIDTRANS_IS_PRODUCTION ===
  "true"

const MIDTRANS_SNAP_URL =
  MIDTRANS_IS_PRODUCTION
    ? "https://app.midtrans.com/snap/snap.js"
    : "https://app.sandbox.midtrans.com/snap/snap.js"

function hasVotingEnded() {
  return Date.now() >= getVotingCloseAt().getTime()
}

type QuantityValue = number | ""

function VoteQuantityInput({
  quantity,
  onChange,
}: {
  quantity: QuantityValue
  onChange: (value: QuantityValue) => void
}) {
  const decrease = () => {
    if (quantity === "") {
      return
    }

    onChange(Math.max(1, quantity - 1))
  }

  const increase = () => {
    if (quantity === "") {
      onChange(1)
      return
    }

    onChange(quantity + 1)
  }

  return (
    <div>
      <div className="mb-3 flex items-center justify-center border-y border-[rgba(212,175,55,0.42)] py-3">
        <span className="display text-xs font-bold uppercase tracking-[0.08em] text-[#FCE38A]">
          JUMLAH VOTE
        </span>
      </div>

      <div className="rounded-xl border border-[rgba(212,175,55,0.42)] bg-[var(--bg-obsidian)] p-4">
        <div className="flex items-center justify-between gap-3">
          <button
            className="filter-tab-btn flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-lg disabled:cursor-not-allowed disabled:opacity-40"
            disabled={quantity === "" || quantity <= 1}
            onClick={decrease}
            type="button"
            aria-label="Kurangi jumlah vote"
          >
            −
          </button>

          <input
            className="form-input min-w-0 flex-1 border-transparent bg-transparent text-center text-base font-bold text-[#FFF7D6] placeholder:text-[rgba(252,227,138,0.5)]"
            inputMode="numeric"
            min={1}
            onChange={(event) => {
              const rawValue = event.target.value

              if (rawValue === "") {
                onChange("")
                return
              }

              if (!/^\d+$/.test(rawValue)) {
                return
              }

              const nextValue = Number(rawValue)

              if (
                Number.isSafeInteger(nextValue) &&
                nextValue >= 1
              ) {
                onChange(nextValue)
              }
            }}
            placeholder="Masukkan jumlah vote"
            type="number"
            value={quantity}
            aria-label="Jumlah vote"
          />

          <button
            className="filter-tab-btn flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-lg"
            onClick={increase}
            type="button"
            aria-label="Tambah jumlah vote"
          >
            +
          </button>
        </div>
      </div>

    </div>
  )
}

export default function VoteScreen({
  teamId,
}: {
  teamId: string
}) {
  const router = useRouter()

  const {
    teams,
    loading,
    error: teamsError,
    createTransaction,
    refreshTeams,
  } = useVoting()

  const team = useMemo(
    () =>
      teams.find(
        (item) => item.id === teamId,
      ),
    [teamId, teams],
  )

  const [quantity, setQuantity] = useState<number | "">("")

  const [voterName, setVoterName] =
    useState("")

  const [order, setOrder] =
    useState<VoteTransaction | null>(null)

  const [snapToken, setSnapToken] =
    useState("")

  const [snapReady, setSnapReady] =
    useState(false)

  const [message, setMessage] =
    useState("")

  const [error, setError] =
    useState("")

  const [submitting, setSubmitting] =
    useState(false)

  const [paying, setPaying] =
    useState(false)

  const [checkingStatus, setCheckingStatus] =
    useState(false)

  const [votingClosed, setVotingClosed] =
    useState(false)

  const submittingRef = useRef(false)
  const checkingStatusRef = useRef(false)
  const openingSnapRef = useRef(false)

  useEffect(() => {
    const updateVotingStatus = () => {
      setVotingClosed(hasVotingEnded())
    }

    updateVotingStatus()

    const timer = window.setInterval(
      updateVotingStatus,
      1000,
    )

    return () => {
      window.clearInterval(timer)
    }
  }, [])

  useEffect(() => {
    if (typeof window === "undefined") {
      return
    }

    if (window.snap) {
      setSnapReady(true)
      return
    }

    let attempts = 0
    const maxAttempts = 50

    const timer = window.setInterval(() => {
      attempts += 1

      if (window.snap) {
        setSnapReady(true)
        window.clearInterval(timer)
        return
      }

      if (attempts >= maxAttempts) {
        window.clearInterval(timer)
      }
    }, 200)

    return () => {
      window.clearInterval(timer)
    }
  }, [])

  const handleSnapLoad = () => {
    setSnapReady(Boolean(window.snap))
  }

  const handleSnapError = () => {
    setSnapReady(false)

    setError(
      "Gagal memuat sistem pembayaran Midtrans. Silakan refresh halaman lalu coba lagi.",
    )
  }

  const resetOrder = () => {
    if (
      submittingRef.current ||
      checkingStatusRef.current ||
      openingSnapRef.current
    ) {
      return
    }

    setOrder(null)
    setSnapToken("")
    setMessage("")
    setError("")
  }

  const checkPaymentStatus = async (
    orderId: string,
    showLoadingMessage = true,
  ) => {
    if (
      !orderId ||
      checkingStatusRef.current
    ) {
      return
    }

    checkingStatusRef.current = true
    setCheckingStatus(true)

    if (showLoadingMessage) {
      setError("")
      setMessage(
        "Memeriksa status pembayaran dengan server...",
      )
    }

    try {
      const maxAttempts = 15
      const intervalMs = 2000

      for (
        let attempt = 1;
        attempt <= maxAttempts;
        attempt += 1
      ) {
        try {
          const response = await fetch(
            `/api/transactions/${encodeURIComponent(orderId)}`,
            {
              method: "PATCH",
              cache: "no-store",
            },
          )

          const data = await response.json()

          if (
            response.ok &&
            data.success &&
            data.transaction
          ) {
            const transaction =
              data.transaction as VoteTransaction

            if (
              transaction.orderId !==
              orderId
            ) {
              throw new Error(
                "Server mengembalikan Order ID yang tidak sesuai.",
              )
            }

            setOrder(transaction)

            if (
              transaction.status ===
              "PAID"
            ) {
              setSnapToken("")
              setError("")
              setMessage(
                "Pembayaran berhasil dikonfirmasi oleh server. Vote sudah masuk ke sistem.",
              )

              try {
                await refreshTeams()
              } catch (refreshError) {
                console.error(
                  "REFRESH TEAMS AFTER PAYMENT CONFIRMATION ERROR:",
                  refreshError,
                )
              }

              return
            }

            if (
              transaction.status !==
              "PENDING"
            ) {
              setSnapToken("")
              setError("")
              setMessage(
                `Status pembayaran saat ini: ${transaction.status}.`,
              )

              return
            }
          }
        } catch (statusError) {
          console.error(
            "CHECK PAYMENT STATUS ERROR:",
            statusError,
          )
        }

        if (attempt < maxAttempts) {
          await new Promise((resolve) =>
            setTimeout(resolve, intervalMs),
          )
        }
      }

      setError("")
      setMessage(
        "Status pembayaran belum berubah di server. Jika Anda sudah membayar QRIS, tunggu beberapa saat lalu tekan CEK STATUS PEMBAYARAN lagi.",
      )
    } finally {
      checkingStatusRef.current = false
      setCheckingStatus(false)
      setPaying(false)
    }
  }

  const openSnapPayment = (
    token: string,
    orderId: string,
  ) => {
    if (hasVotingEnded()) {
      setVotingClosed(true)
      setError(
        "Voting telah berakhir. Pembayaran baru tidak dapat dibuka lagi.",
      )
      setMessage("")
      setPaying(false)

      return
    }

    if (openingSnapRef.current) {
      return
    }

    if (!token) {
      setError(
        "Snap Token Midtrans tidak tersedia.",
      )
      setPaying(false)
      return
    }

    if (!orderId) {
      setError(
        "Order ID transaksi tidak tersedia.",
      )
      setPaying(false)
      return
    }

    if (!window.snap) {
      setSnapReady(false)
      setError(
        "Sistem pembayaran Midtrans belum siap. Silakan tunggu sebentar lalu coba lagi.",
      )
      setPaying(false)
      return
    }

    openingSnapRef.current = true

    setError("")
    setMessage(
      "Membuka pembayaran QRIS...",
    )
    setPaying(true)

    try {
      window.snap.pay(token, {
        enabledPayments: [
          "other_qris",
        ],

        language: "id",

        onSuccess: () => {
          openingSnapRef.current = false

          setError("")
          setMessage(
            "Pembayaran berhasil di halaman Midtrans. Sedang menunggu konfirmasi server...",
          )
          setPaying(false)

          void checkPaymentStatus(
            orderId,
          )
        },

        onPending: () => {
          openingSnapRef.current = false

          setError("")
          setMessage(
            "QRIS siap dibayar. Setelah pembayaran selesai, status akan dikonfirmasi oleh server.",
          )
          setPaying(false)
        },

        onError: (result) => {
          openingSnapRef.current = false

          console.error(
            "MIDTRANS SNAP ON_ERROR RESULT:",
            result,
          )

          const detail =
            getSnapResultDetail(result)

          setError(
            detail
              ? `Pembayaran QRIS gagal. ${detail}`
              : "Pembayaran QRIS gagal. Midtrans tidak memberikan detail error yang dapat ditampilkan.",
          )

          setMessage(
            "Detail error dari Midtrans ditampilkan di atas. Jika perlu, buka Console browser untuk melihat respons lengkap.",
          )
          setPaying(false)
        },

        onClose: () => {
          openingSnapRef.current = false

          setError("")
          setMessage(
            "Halaman pembayaran ditutup. Jika Anda sudah membayar, tekan CEK STATUS PEMBAYARAN.",
          )
          setPaying(false)
        },
      })
    } catch (err) {
      openingSnapRef.current = false

      console.error(
        "MIDTRANS SNAP ERROR:",
        err,
      )

      setError(
        err instanceof Error
          ? err.message
          : "Gagal membuka pembayaran Midtrans.",
      )
      setMessage("")
      setPaying(false)
    }
  }

  const continuePayment = async () => {
    if (
      submittingRef.current ||
      checkingStatusRef.current ||
      openingSnapRef.current
    ) {
      return
    }

    if (
      submitting ||
      paying ||
      checkingStatus
    ) {
      return
    }

    if (hasVotingEnded()) {
      setVotingClosed(true)
      setError(
        "Voting telah berakhir. Transaksi baru tidak dapat dibuat.",
      )
      setMessage("")
      return
    }

    setError("")
    setMessage("")

    if (
      quantity === "" ||
      !Number.isSafeInteger(quantity) ||
      quantity < 1
    ) {
      setError(
        "Jumlah vote minimal 1 dan harus berupa bilangan bulat.",
      )

      return
    }

    const cleanVoterName =
      voterName.trim()

    if (!cleanVoterName) {
      setError(
        "Masukkan nama voter terlebih dahulu.",
      )

      return
    }

    if (cleanVoterName.length > 255) {
      setError(
        "Nama voter terlalu panjang. Maksimal 255 karakter.",
      )

      return
    }

    if (!MIDTRANS_CLIENT_KEY) {
      setError(
        "Client Key Midtrans belum dikonfigurasi.",
      )

      return
    }

    if (
      !snapReady ||
      !window.snap
    ) {
      setError(
        "Sistem pembayaran sedang dimuat. Silakan tunggu sebentar lalu coba lagi.",
      )

      return
    }

    submittingRef.current = true
    setSubmitting(true)

    try {
      if (hasVotingEnded()) {
        setVotingClosed(true)
        setError(
          "Voting telah berakhir. Transaksi baru tidak dapat dibuat.",
        )
        return
      }

      const result =
        await createTransaction({
          teamId,
          voterName: cleanVoterName,
          voteQuantity: quantity,
        })

      if (
        !result ||
        !result.transaction ||
        !result.snapToken
      ) {
        throw new Error(
          "Server tidak mengembalikan data transaksi yang lengkap.",
        )
      }

      const createdTransaction =
        result.transaction

      if (
        String(
          createdTransaction.teamId,
        ) !== String(teamId)
      ) {
        throw new Error(
          "Data pasukan dari server tidak sesuai dengan permintaan.",
        )
      }

      if (
        createdTransaction.voteQuantity !==
        quantity
      ) {
        throw new Error(
          "Jumlah vote dari server tidak sesuai dengan permintaan.",
        )
      }

      const expectedAmount =
        quantity * VOTE_PRICE

      if (
        createdTransaction.amount !==
        expectedAmount
      ) {
        throw new Error(
          "Nominal transaksi dari server tidak sesuai dengan jumlah vote.",
        )
      }

      if (
        createdTransaction.status !==
        "PENDING"
      ) {
        throw new Error(
          "Status awal transaksi dari server tidak valid.",
        )
      }

      if (
        !createdTransaction.orderId ||
        typeof createdTransaction.orderId !==
          "string"
      ) {
        throw new Error(
          "Order ID dari server tidak valid.",
        )
      }

      if (
        typeof result.snapToken !==
          "string" ||
        !result.snapToken.trim()
      ) {
        throw new Error(
          "Snap Token dari server tidak valid.",
        )
      }

      setOrder(createdTransaction)

      setSnapToken(
        result.snapToken.trim(),
      )

      openSnapPayment(
        result.snapToken.trim(),
        createdTransaction.orderId,
      )
    } catch (err) {
      console.error(
        "CREATE PAYMENT ERROR:",
        err,
      )

      setError(
        err instanceof Error
          ? err.message
          : "Gagal membuat transaksi pembayaran.",
      )

      setMessage("")
    } finally {
      submittingRef.current = false
      setSubmitting(false)
    }
  }

  const midtransScript = (
    <Script
      id="midtrans-snap-script"
      src={MIDTRANS_SNAP_URL}
      data-client-key={
        MIDTRANS_CLIENT_KEY ?? ""
      }
      strategy="afterInteractive"
      onLoad={handleSnapLoad}
      onError={handleSnapError}
    />
  )

  if (loading) {
    return (
      <>
        {midtransScript}

        <div className="mx-auto max-w-md px-5 py-24 text-center">
          <GoldPanel className="p-8">
            <h1 className="display text-xl text-[#FCE38A]">
              Memuat data peserta...
            </h1>

            <p className="mt-3 text-xs text-[#FBF6EA]">
              Mohon tunggu sebentar.
            </p>
          </GoldPanel>
        </div>
      </>
    )
  }

  if (teamsError) {
    return (
      <>
        {midtransScript}

        <div className="mx-auto max-w-md px-5 py-24 text-center">
          <GoldPanel className="p-8">
            <h1 className="display text-xl text-[#FCE38A]">
              Gagal memuat data peserta.
            </h1>

            <p className="mt-3 text-xs text-[#FBF6EA]">
              {teamsError}
            </p>

            <GoldButton
              href="/dukung"
              className="mt-5"
            >
              Kembali ke Pilih Pasukan
            </GoldButton>
          </GoldPanel>
        </div>
      </>
    )
  }

  if (!team) {
    return (
      <>
        {midtransScript}

        <div className="mx-auto max-w-md px-5 py-24 text-center">
          <GoldPanel className="p-8">
            <h1 className="display text-xl text-[#FCE38A]">
              Pasukan tidak ditemukan.
            </h1>

            <GoldButton
              href="/dukung"
              className="mt-5"
            >
              Kembali ke Pilih Pasukan
            </GoldButton>
          </GoldPanel>
        </div>
      </>
    )
  }

  const terminalOrder =
    order?.status === "EXPIRED" ||
    order?.status === "CANCELLED"

  return (
    <>
      {midtransScript}

      <div className="mx-auto max-w-xl px-4 py-8">
        <GoldOrbitPanel className="p-2">
          <div className="flex justify-end p-2">
            <Badge>
              {team.category}
            </Badge>
          </div>

          <TeamArtwork
            framed
            className="h-48 sm:h-64"
            team={team}
          />

          <div className="p-4 text-center">
            <p className="display text-xs font-semibold uppercase tracking-[0.12em] text-[#FCE38A] sm:text-sm">
              Pasopati Championship III
            </p>

            <h1 className="display gold-text mt-3 text-2xl uppercase sm:text-3xl">
              {team.school}
            </h1>

            <p className="mt-3 text-sm font-bold text-[#FBF6EA] sm:text-base">
              {team.totalVotes.toLocaleString(
                "id-ID",
              )}{" "}
              vote ·{" "}
              {team.percentage.toFixed(
                1,
              )}
              %
            </p>
          </div>
        </GoldOrbitPanel>

        {votingClosed && (
          <div
            className="mt-5 rounded-xl border border-[rgba(212,175,55,0.42)] bg-[var(--bg-obsidian)]/85 p-4 text-center"
            role="status"
            aria-live="polite"
          >
            <p className="text-xs font-extrabold uppercase text-[#FCE38A]">
              VOTING TELAH BERAKHIR
            </p>

            <p className="mt-2 text-[10px] leading-relaxed text-[#FBF6EA]">
              Voting ditutup pada{" "}
              11 November 2026{" "}
              pukul 12:00 WIB.
            </p>
          </div>
        )}

        <label className="mt-5 block">
          <span className="sr-only">
            Nama voter
          </span>

          <input
            className={`form-input voter-name-input text-xs uppercase disabled:cursor-not-allowed disabled:opacity-60 ${
              error ? "border-[#B4644F]" : ""
            }`}
            onChange={(event) => {
              setVoterName(
                event.target.value,
              )
              setError("")
            }}
            placeholder="MASUKAN NAMA..."
            value={voterName}
            maxLength={255}
            autoComplete="name"
            disabled={
              submitting ||
              paying ||
              checkingStatus ||
              Boolean(order) ||
              votingClosed
            }
          />
        </label>

        {error && (
          <p
            className="mt-1 rounded-lg border border-[#B4644F] bg-[#3A1A15] px-3 py-2 text-center text-[10px] font-semibold text-[#FBF6EA]"
            role="alert"
          >
            {error}
          </p>
        )}

        {!order && (
          <div className="mt-6">
            <VoteQuantityInput
              quantity={quantity}
              onChange={setQuantity}
            />

            <VoteAnimationSelector
              quantity={quantity}
              onSelect={setQuantity}
            />

            <VoteSummary
              quantity={
                quantity === ""
                  ? 0
                  : quantity
              }
            />
          </div>
        )}

        {!order ? (
          votingClosed ? (
            <div className="mt-5 rounded-xl border border-[rgba(212,175,55,0.42)] bg-[var(--bg-obsidian)] p-4 text-center">
              <p className="text-xs font-extrabold uppercase text-[#FCE38A]">
                VOTING TELAH BERAKHIR
              </p>

              <p className="mt-2 text-[10px] text-[#FBF6EA]">
                Transaksi baru sudah tidak dapat dibuat.
              </p>
            </div>
          ) : (
            <div
              className={
                quantity === "" ||
                submitting ||
                paying ||
                checkingStatus ||
                !snapReady
                  ? "pointer-events-none opacity-40"
                  : ""
              }
            >
              <VoteButton
                onClick={continuePayment}
              >
                {submitting
                  ? "MEMPROSES..."
                  : !snapReady
                    ? "MEMUAT PEMBAYARAN..."
                    : "LANJUT KE PEMBAYARAN"}
              </VoteButton>
            </div>
          )
        ) : (
          <>
            <OrderSummary
              transaction={order}
            />

            {snapToken &&
              order.status === "PENDING" && (
                <>
                  {votingClosed ? (
                    <div className="mt-4 rounded-xl border border-[rgba(212,175,55,0.42)] bg-[var(--bg-obsidian)] p-4 text-center">
                      <p className="text-xs font-bold uppercase text-[#FCE38A]">
                        VOTING TELAH BERAKHIR
                      </p>

                      <p className="mt-2 text-[10px] leading-relaxed text-[#FBF6EA]">
                        Pembayaran tidak dapat dibuka
                        kembali setelah batas voting.
                        Jika pembayaran sudah dilakukan,
                        gunakan tombol cek status.
                      </p>
                    </div>
                  ) : (
                    <VoteButton
                      onClick={() =>
                        openSnapPayment(
                          snapToken,
                          order.orderId,
                        )
                      }
                    >
                      {paying
                        ? "MEMBUKA PEMBAYARAN..."
                        : "BAYAR DENGAN QRIS"}
                    </VoteButton>
                  )}

                  <button
                    className="btn-back-gold mt-3 w-full py-3 text-xs disabled:cursor-not-allowed disabled:opacity-60"
                    disabled={
                      checkingStatus ||
                      paying
                    }
                    onClick={() =>
                      void checkPaymentStatus(
                        order.orderId,
                      )
                    }
                    type="button"
                  >
                    {checkingStatus
                      ? "MEMERIKSA STATUS..."
                      : "CEK STATUS PEMBAYARAN"}
                  </button>
                </>
              )}

            {terminalOrder && (
              <button
                className="btn-back-gold mt-3 w-full py-3 text-xs"
                onClick={resetOrder}
                type="button"
              >
                BUAT TRANSAKSI BARU
              </button>
            )}
          </>
        )}

        {message && (
          <p
            className="mt-4 rounded-xl border border-[rgba(212,175,55,0.42)] bg-[var(--bg-obsidian)]/85 p-4 text-center text-xs text-[#F7F2E9]"
            role="status"
            aria-live="polite"
          >
            {message}
          </p>
        )}

        <button
          className="btn-back-gold mt-5 w-full py-4 text-xs"
          onClick={() =>
            router.push("/dukung")
          }
          type="button"
        >
          ← KEMBALI PILIH PASUKAN
        </button>
      </div>
    </>
  )
}