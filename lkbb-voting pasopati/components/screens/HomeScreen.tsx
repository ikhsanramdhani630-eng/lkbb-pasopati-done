"use client"

import { useEffect, useState } from "react"
import Countdown from "../common/Countdown"
import GoldButton from "../common/GoldButton"
import SectionTitle from "../common/SectionTitle"
import type { Team } from "@/lib/types"
import TrendingCard from "../teams/TrendingCard"

type TrendingTeam = Team & {
  rank: number
}

export default function HomeScreen({
  initialTrending,
}: {
  initialTrending: TrendingTeam[]
}) {
  const [trending, setTrending] = useState(initialTrending)
  const [loading, setLoading] = useState(initialTrending.length === 0)
  const hasInitialTrending = initialTrending.length > 0

  useEffect(() => {
    let active = true

    const loadTrending = async () => {
      try {
        const response = await fetch("/api/trending", {
          cache: "no-store",
        })

        if (!response.ok) {
          throw new Error(
            "Gagal mengambil data trending.",
          )
        }

        const data = await response.json()

        if (!data.success) {
          throw new Error(
            data.message ||
              "Gagal mengambil data trending.",
          )
        }

        if (active) {
          setTrending(
            Array.isArray(data.trending)
              ? data.trending
              : [],
          )
        }
      } catch (error) {
        console.error(
          "TRENDING LOAD ERROR:",
          error,
        )

        if (active) {
          setTrending([])
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    if (!hasInitialTrending) {
      loadTrending()
    }

    return () => {
      active = false
    }
  }, [hasInitialTrending])

  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-8 px-5 pb-12 pt-8 md:grid-cols-[1.05fr_0.85fr] md:gap-14 md:pb-20 md:pt-14">
        <div className="text-center md:text-left">
          <span className="inline-block rounded-full border border-[rgba(213,176,112,0.4)] bg-[#101a2a]/90 px-4 py-1.5 text-[9px] font-bold tracking-[0.18em] text-[#E7C98D]">
            PROUDLY PRESENT
          </span>

          <h1 className="championship-title gold-text mt-5 text-3xl md:text-5xl lg:text-6xl">
            LKBB PASOPATI
            <span className="mt-1 block">CHAMPIONSHIP III</span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#F7F2E9] md:mx-0 md:text-base">
            Dukung pasukan terbaik dan jadilah bagian dari
            LKBB Pasopati Championship III.
          </p>

          <div className="mt-6">
            <Countdown />
          </div>

          <div className="mt-6 flex justify-center md:justify-start">
            <GoldButton
              variant="default"
              href="/dukung"
              className="min-w-[155px] rounded-xl px-10 py-3.5 text-sm font-extrabold"
            >
              VOTE SEKARANG
            </GoldButton>
          </div>
        </div>

        <div className="pasopati-poster-frame mx-auto w-full max-w-[390px] md:justify-self-end">
          <img
            src="/assets/pasopati-championship-iii.jpeg"
            alt="Poster LKBB Pasopati Championship III"
            className="block h-auto w-full rounded-[18px]"
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-12">
        <SectionTitle
          subtitle="Pilih pasukan favoritmu dan berikan dukungan terbaik."
          title="Tentukan Sang Juara"
        />

        <div className="mt-7 grid gap-7 md:grid-cols-3">
          {!loading &&
            trending.map((team) => (
              <TrendingCard
                key={team.id}
                rank={team.rank}
                team={team}
              />
            ))}
        </div>

        {!loading && trending.length === 0 && (
          <div className="gold-panel mt-7 p-8 text-center">
            <p className="text-sm text-[#FBF6EA]">
              Belum ada data trending.
            </p>
          </div>
        )}
      </section>
    </>
  )
}