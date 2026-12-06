import Link from "next/link"

export default function Footer() {
  return (
    <footer className="border-t border-[rgba(212,175,55,0.26)] bg-[var(--bg-obsidian)]/85 px-5 pb-28 pt-10 text-center text-[var(--text-muted)] md:pb-32">
      <p className="display text-sm text-[#FCE38A]">PRATAMA MANAGEMENT</p>
      <div className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-2 text-[11px]">
        {["Tentang", "Jadwal", "FAQ", "Hasil Voting"].map((item) => (
          <Link
            className="transition-colors hover:text-[#FFF7D6]"
            href={`/${item.toLowerCase().replace(" voting", "")}`}
            key={item}
          >
            {item}
          </Link>
        ))}
      </div>
      <p className="mt-5 text-[9px]">Instagram @pratamamanagement</p>
      <p className="mt-2 text-[9px]">© 2026 LKBB PASOPATI CHAMPIONSHIP III</p>
    </footer>
  )
}
