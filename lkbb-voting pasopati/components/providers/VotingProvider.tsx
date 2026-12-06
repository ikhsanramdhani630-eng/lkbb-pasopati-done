"use client"

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react"
import type {
  Team,
  VoteTransaction,
} from "@/lib/types"

interface CreateTransactionInput {
  teamId: string
  voterName: string
  voteQuantity: number
}

interface CreateTransactionResult {
  transaction: VoteTransaction
  snapToken: string
}

interface CheckTransactionResult {
  transaction: VoteTransaction
  midtransStatus?: string | null
  paymentType?: string | null
  transactionId?: string | null
}

const TEAM_REQUEST_TIMEOUT = 10000

interface VotingContextValue {
  transactions: VoteTransaction[]
  teams: Team[]
  loading: boolean
  error: string
  refreshTeams: () => Promise<void>

  createTransaction: (
    input: CreateTransactionInput,
  ) => Promise<CreateTransactionResult>

  checkTransactionStatus: (
    orderId: string,
  ) => Promise<CheckTransactionResult>

  /*
   * Dipertahankan agar komponen lama
   * yang masih menggunakan nama ini tetap berjalan.
   *
   * Sekarang fungsi ini TIDAK menandai pembayaran
   * secara langsung dari browser.
   *
   * Server akan mengecek status transaksi
   * langsung ke Midtrans terlebih dahulu.
   */
  markTransactionPaid: (
    orderId: string,
  ) => Promise<VoteTransaction>
}

const VotingContext =
  createContext<VotingContextValue | null>(null)

export default function VotingProvider({
  children,
}: {
  children: ReactNode
}) {
  const [teams, setTeams] = useState<Team[]>([])
  const [transactions, setTransactions] =
    useState<VoteTransaction[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  /*
   * ============================================================
   * REFRESH DATA PESERTA
   * ============================================================
   */

  const refreshTeams = useCallback(
    async () => {
      const controller = new AbortController()
      const timeout = setTimeout(
        () => controller.abort(),
        TEAM_REQUEST_TIMEOUT,
      )

      try {
        const response = await fetch(
          "/api/teams",
          {
            cache: "no-store",
            signal: controller.signal,
          },
        )

        const data = await response.json()

        if (!response.ok || !data.success) {
          throw new Error(
            data.message ??
              "Gagal mengambil data peserta.",
          )
        }

        if (!Array.isArray(data.teams)) {
          throw new Error(
            "Format data peserta dari server tidak valid.",
          )
        }

        setTeams(data.teams)
        setError("")
      } catch (err) {
        const error =
          err instanceof DOMException &&
          err.name === "AbortError"
            ? new Error(
                "Waktu tunggu habis saat memuat data peserta.",
              )
            : err instanceof Error
              ? err
              : new Error(
                  "Gagal mengambil data peserta.",
                )

        setError(error.message)
        throw error
      } finally {
        clearTimeout(timeout)
      }
    },
    [],
  )

  /*
   * ============================================================
   * LOAD AWAL DATA PESERTA
   * ============================================================
   */

  useEffect(() => {
    let active = true

    const loadTeams = async () => {
      try {
        setLoading(true)
        setError("")

        await refreshTeams()
      } catch (err) {
        if (!active) return

        setError(
          err instanceof Error
            ? err.message
            : "Gagal memuat data peserta.",
        )
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    loadTeams()

    return () => {
      active = false
    }
  }, [refreshTeams])

  /*
   * ============================================================
   * BUAT TRANSAKSI MIDTRANS
   * ============================================================
   */

  const createTransaction =
    useCallback(
      async ({
        teamId,
        voterName,
        voteQuantity,
      }: CreateTransactionInput): Promise<CreateTransactionResult> => {
        const response =
          await fetch(
            "/api/transactions",
            {
              method: "POST",
              headers: {
                "Content-Type":
                  "application/json",
              },
              body: JSON.stringify({
                teamId,
                voterName,
                voteQuantity,
              }),
            },
          )

        const data =
          await response.json()

        if (
          !response.ok ||
          !data.success
        ) {
          throw new Error(
            data.message ??
              "Gagal membuat transaksi.",
          )
        }

        if (
          !data.transaction ||
          typeof data.snapToken !==
            "string" ||
          !data.snapToken.trim()
        ) {
          throw new Error(
            "Transaksi berhasil dibuat tetapi Snap Token Midtrans tidak tersedia.",
          )
        }

        const transaction =
          data.transaction as VoteTransaction

        const snapToken =
          data.snapToken.trim()

        /*
         * Simpan transaksi ke state lokal.
         *
         * Jika order yang sama sudah ada,
         * jangan membuat duplikat.
         */

        setTransactions(
          (current) => {
            const exists =
              current.some(
                (item) =>
                  item.orderId ===
                  transaction.orderId,
              )

            if (exists) {
              return current.map(
                (item) =>
                  item.orderId ===
                  transaction.orderId
                    ? transaction
                    : item,
              )
            }

            return [
              ...current,
              transaction,
            ]
          },
        )

        return {
          transaction,
          snapToken,
        }
      },
      [],
    )

  /*
   * ============================================================
   * CEK STATUS PEMBAYARAN
   * ============================================================
   *
   * Frontend tidak menentukan sendiri bahwa pembayaran berhasil.
   *
   * Endpoint server:
   *
   * /api/transactions/[orderId]
   *
   * akan mengecek status transaksi ke Midtrans.
   *
   * Jika Midtrans mengembalikan settlement,
   * server mengubah PENDING -> PAID.
   */

  const checkTransactionStatus =
    useCallback(
      async (
        orderId: string,
      ): Promise<CheckTransactionResult> => {
        const normalizedOrderId =
          orderId.trim()

        if (!normalizedOrderId) {
          throw new Error(
            "Order ID tidak valid.",
          )
        }

        const response =
          await fetch(
            `/api/transactions/${encodeURIComponent(
              normalizedOrderId,
            )}`,
            {
              method: "PATCH",
              cache: "no-store",
            },
          )

        const data =
          await response.json()

        /*
         * Status 409 dari endpoint kita dapat berarti
         * pembayaran belum selesai.
         *
         * Dalam kondisi ini, jika server masih mengirim
         * data transaksi, kita simpan status tersebut
         * tanpa membuat error pada UI.
         */

        if (
          response.status === 409 &&
          data.transaction
        ) {
          const transaction =
            data.transaction as VoteTransaction

          setTransactions(
            (current) => {
              const exists =
                current.some(
                  (item) =>
                    item.orderId ===
                    transaction.orderId,
                )

              if (!exists) {
                return [
                  ...current,
                  transaction,
                ]
              }

              return current.map(
                (item) =>
                  item.orderId ===
                  transaction.orderId
                    ? transaction
                    : item,
              )
            },
          )

          return {
            transaction,
            midtransStatus:
              typeof data.midtransStatus ===
              "string"
                ? data.midtransStatus
                : null,
            paymentType:
              typeof data.paymentType ===
              "string"
                ? data.paymentType
                : null,
            transactionId:
              typeof data.transactionId ===
              "string"
                ? data.transactionId
                : null,
          }
        }

        /*
         * Error selain status 409.
         */

        if (
          !response.ok ||
          !data.success
        ) {
          throw new Error(
            data.message ??
              "Gagal memeriksa status pembayaran.",
          )
        }

        if (!data.transaction) {
          throw new Error(
            "Status berhasil diperiksa tetapi data transaksi tidak tersedia.",
          )
        }

        const transaction =
          data.transaction as VoteTransaction

        /*
         * Update transaksi lokal.
         */

        setTransactions(
          (current) => {
            const exists =
              current.some(
                (item) =>
                  item.orderId ===
                  transaction.orderId,
              )

            if (!exists) {
              return [
                ...current,
                transaction,
              ]
            }

            return current.map(
              (item) =>
                item.orderId ===
                transaction.orderId
                  ? transaction
                  : item,
            )
          },
        )

        /*
         * Hanya refresh ranking ketika
         * transaksi benar-benar PAID.
         */

        if (
          transaction.status ===
          "PAID"
        ) {
          try {
            await refreshTeams()
          } catch (refreshError) {
            console.error(
              "REFRESH TEAMS AFTER PAYMENT ERROR:",
              refreshError,
            )
          }
        }

        return {
          transaction,
          midtransStatus:
            typeof data.midtransStatus ===
            "string"
              ? data.midtransStatus
              : null,
          paymentType:
            typeof data.paymentType ===
            "string"
              ? data.paymentType
              : null,
          transactionId:
            typeof data.transactionId ===
            "string"
              ? data.transactionId
              : null,
        }
      },
      [refreshTeams],
    )

  /*
   * ============================================================
   * BACKWARD COMPATIBILITY
   * ============================================================
   *
   * VoteScreen versi sebelumnya masih memanggil:
   *
   * markTransactionPaid(orderId)
   *
   * Kita arahkan fungsi tersebut ke pengecekan
   * status Midtrans yang baru.
   *
   * Jadi tidak ada lagi logika:
   *
   * "browser bilang sudah bayar -> langsung PAID"
   *
   * Server tetap menjadi pihak yang memverifikasi.
   */

  const markTransactionPaid =
    useCallback(
      async (
        orderId: string,
      ): Promise<VoteTransaction> => {
        const result =
          await checkTransactionStatus(
            orderId,
          )

        return result.transaction
      },
      [checkTransactionStatus],
    )

  /*
   * ============================================================
   * CONTEXT VALUE
   * ============================================================
   */

  const value =
    useMemo(
      () => ({
        transactions,
        teams,
        loading,
        error,
        refreshTeams,
        createTransaction,
        checkTransactionStatus,
        markTransactionPaid,
      }),
      [
        transactions,
        teams,
        loading,
        error,
        refreshTeams,
        createTransaction,
        checkTransactionStatus,
        markTransactionPaid,
      ],
    )

  return (
    <VotingContext.Provider
      value={value}
    >
      {children}
    </VotingContext.Provider>
  )
}

export function useVoting() {
  const value =
    useContext(VotingContext)

  if (!value) {
    throw new Error(
      "useVoting must be used inside VotingProvider",
    )
  }

  return value
}