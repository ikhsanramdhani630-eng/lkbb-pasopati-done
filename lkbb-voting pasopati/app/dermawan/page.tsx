import type { Metadata } from "next"
import InfoPage from "@/components/common/InfoPage"

export const metadata: Metadata = { title: "Dermawan" }

export default function Page() {
  return (
    <InfoPage
      title="Dermawan"
      subtitle="Apresiasi bagi para pendukung LKBB Pasopati Championship III."
    >
      <p>
        Setiap dukungan membantu pasukan favorit melangkah lebih jauh. Identitas
        sensitif pendukung tidak pernah ditampilkan pada halaman publik.
      </p>
    </InfoPage>
  )
}
