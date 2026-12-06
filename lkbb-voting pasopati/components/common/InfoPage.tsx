import type { ReactNode } from "react"
import GoldPanel from "./GoldPanel"
import SectionTitle from "./SectionTitle"

export default function InfoPage({
  title,
  subtitle,
  children,
}: {
  title: string
  subtitle: string
  children: ReactNode
}) {
  return (
    <div className="mx-auto max-w-3xl px-5 py-12 md:py-20">
      <SectionTitle title={title} subtitle={subtitle} />
      <GoldPanel className="p-6 text-sm leading-7 text-[#FBF6EA] md:p-10">
        {children}
      </GoldPanel>
    </div>
  )
}
