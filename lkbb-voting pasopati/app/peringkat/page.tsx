import type { Metadata } from "next"
import LeaderboardScreen from "@/components/screens/LeaderboardScreen"

export const metadata: Metadata = {
  title: "Peringkat",
  description: "Peringkat voting LKBB Pasopati Championship III.",
}

export default function Page() {
  return <LeaderboardScreen />
}
