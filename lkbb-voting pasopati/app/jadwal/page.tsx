import type { Metadata } from "next"
import InfoPage from "@/components/common/InfoPage"

export const metadata: Metadata = { title: "Jadwal" }

export default function Page() {
  return (
    <InfoPage
      title="Jadwal"
      subtitle="Rangkaian Pasopati Championship III."
    >
      <dl className="space-y-4">
        <div className="flex justify-between border-b border-[rgba(212,175,55,0.32)] pb-3">
          <dt>Pembukaan voting</dt>
          <dd className="text-[#FCE38A]">17 Oktober 2026</dd>
        </div>
        <div className="flex justify-between border-b border-[rgba(212,175,55,0.32)] pb-3">
          <dt>Penutupan voting</dt>
          <dd className="text-[#FCE38A]">22 Oktober 2026</dd>
        </div>
        <div className="flex justify-between">
          <dt>Pengumuman juara</dt>
          <dd className="text-[#FCE38A]">23 Oktober 2026</dd>
        </div>
      </dl>
    </InfoPage>
  )
}
