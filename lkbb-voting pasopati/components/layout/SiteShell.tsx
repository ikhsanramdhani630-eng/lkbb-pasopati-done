import type { ReactNode } from "react"
import DecorativeBackdrop from "./DecorativeBackdrop"
import BottomNavigation from "./BottomNavigation"
import Footer from "./Footer"
import Header from "./Header"
import MobileHeader from "./MobileHeader"
import VoteGiftOverlay from "../animations/VoteGiftOverlay"

export default function SiteShell({
  children,
}: {
  children: ReactNode
}) {
  return (
    <div className="page-bg">
      <DecorativeBackdrop />
      <VoteGiftOverlay />

      <div className="relative z-10">
        <Header />
        <MobileHeader />

        <main className="min-h-[80dvh] pb-[calc(112px+env(safe-area-inset-bottom,0px))] md:pb-32">
          {children}
        </main>

        <Footer />
        <BottomNavigation />
      </div>
    </div>
  )
}
