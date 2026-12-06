import type { Metadata } from "next"
import TopVoterScreen from "@/components/screens/TopVoterScreen"

export const metadata: Metadata = {
  title: "Top Voter",
  description: "Pendukung terbesar LKBB Pasopati Championship III.",
}

export default function Page() {
  return <TopVoterScreen />
}
