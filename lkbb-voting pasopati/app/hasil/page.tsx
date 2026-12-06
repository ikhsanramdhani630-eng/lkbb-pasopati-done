import type { Metadata } from "next"
import InfoPage from "@/components/common/InfoPage"

export const metadata: Metadata = { title: "Hasil Voting" }

export default function Page() {
  return (
    <InfoPage
      title="Hasil Voting"
      subtitle="Hasil resmi diumumkan setelah periode voting berakhir."
    >
      <p>
        Perolehan sementara dapat dipantau melalui halaman Peringkat. Hasil
        final akan diverifikasi berdasarkan transaksi berstatus PAID dan
        diumumkan oleh panitia.
      </p>
    </InfoPage>
  )
}
