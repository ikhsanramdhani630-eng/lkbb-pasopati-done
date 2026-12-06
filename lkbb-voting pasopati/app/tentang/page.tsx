import type { Metadata } from "next"
import InfoPage from "@/components/common/InfoPage"

export const metadata: Metadata = { title: "Tentang" }

export default function Page() {
  return (
    <InfoPage
      title="Tentang"
      subtitle="Semangat, disiplin, dan warisan Nusantara."
    >
      <p>
        LKBB Pasopati Championship III adalah ruang apresiasi bagi pasukan baris-berbaris
        terbaik dari tingkat SD, SMP, dan SMA. Platform ini menghadirkan voting
        yang transparan, terukur, dan siap dikembangkan menuju sistem produksi.
      </p>
    </InfoPage>
  )
}
