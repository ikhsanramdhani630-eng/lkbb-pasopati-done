import type { Metadata } from "next"
import SupportScreen from "@/components/screens/SupportScreen"

export const metadata: Metadata = {
  title: "Dukung",
  description: "Pilih dan dukung pasukan favoritmu.",
}

export default function Page() {
  return <SupportScreen />
}
