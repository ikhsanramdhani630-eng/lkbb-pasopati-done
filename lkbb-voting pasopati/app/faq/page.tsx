import type { Metadata } from "next"
import InfoPage from "@/components/common/InfoPage"

export const metadata: Metadata = { title: "FAQ" }

const faq = [
  ["Berapa harga satu vote?", "Satu vote bernilai Rp 2.000."],
  [
    "Vote apa yang dihitung?",
    "Hanya transaksi berstatus PAID yang dihitung sebagai dukungan resmi.",
  ],
  [
    "Apakah jumlah vote dibatasi?",
    "Minimum pembelian adalah 1 vote. Gunakan jumlah bilangan bulat.",
  ],
]

export default function Page() {
  return (
    <InfoPage title="FAQ" subtitle="Aturan dan informasi voting.">
      <div className="space-y-5">
        {faq.map(([question, answer]) => (
          <details className="border-b border-[rgba(212,175,55,0.32)] pb-4" key={question}>
            <summary className="cursor-pointer font-bold text-[#FCE38A]">
              {question}
            </summary>
            <p className="mt-2 text-[rgba(252,227,138,0.78)]">{answer}</p>
          </details>
        ))}
      </div>
    </InfoPage>
  )
}
