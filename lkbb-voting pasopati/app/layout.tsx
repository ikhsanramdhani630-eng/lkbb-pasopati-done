import type { Metadata } from "next"
import type { ReactNode } from "react"
import "@/app/globals.css"
import SiteShell from "@/components/layout/SiteShell"
import VotingProvider from "@/components/providers/VotingProvider"
import VoteGiftProvider from "@/contexts/VoteGiftContext"

export const metadata: Metadata = {
  title: {
    default: "LKBB Pasopati Championship III",
    template: "%s | LKBB Pasopati Championship III",
  },
  description:
    "Website resmi LKBB Pasopati Championship III. Dukung pasukan favoritmu.",
  icons: {
    icon: "/favicon.svg",
  },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id">
      <body>
        <VotingProvider>
          <VoteGiftProvider>
            <SiteShell>{children}</SiteShell>
          </VoteGiftProvider>
        </VotingProvider>
      </body>
    </html>
  )
}
