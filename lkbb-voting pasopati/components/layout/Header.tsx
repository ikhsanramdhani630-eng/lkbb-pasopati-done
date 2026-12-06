import Link from "next/link"
import GoldButton from "../common/GoldButton"

function BrandLockup() {
  return (
    <div className="brand-lockup">
      <div className="brand-emblem" aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 2L4 5.5V11.5C4 16.8 7.4 21.6 12 23C16.6 21.6 20 16.8 20 11.5V5.5L12 2Z"
            stroke="#FCE38A"
            strokeWidth="2"
            fill="rgba(252,227,138,0.16)"
          />
          <path
            d="M12 6.5C13.8 9.2 15.2 11.6 15.6 14.5H8.4C8.8 11.6 10.2 9.2 12 6.5Z"
            fill="#FFF7D6"
          />
        </svg>
      </div>
      <span className="brand-title">LKBB PASOPATI</span>
    </div>
  )
}

export default function Header() {
  return (
    <header className="site-header site-header-split sticky top-0 z-40 hidden md:flex">
      <Link
        href="/portal.html"
        prefetch={false}
        className="btn-back-gold"
        aria-label="Kembali ke Portal Utama"
      >
        <span aria-hidden="true">←</span>{" "}
        <span>Kembali ke Portal Utama</span>
      </Link>

      <BrandLockup />

      <GoldButton href="/dukung" className="min-h-9 px-5 text-xs tracking-wider">
        Vote Sekarang
      </GoldButton>
    </header>
  )
}
