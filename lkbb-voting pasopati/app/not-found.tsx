import GoldButton from "@/components/common/GoldButton"
import GoldPanel from "@/components/common/GoldPanel"

export default function NotFound() {
  return (
    <div className="mx-auto max-w-md px-5 py-24 text-center">
      <GoldPanel className="p-8">
        <h1 className="display text-xl text-[#FCE38A]">
          Halaman tidak ditemukan.
        </h1>
        <p className="mt-2 text-sm text-[rgba(252,227,138,0.78)]">
          Halaman yang Anda cari tidak tersedia.
        </p>
        <GoldButton href="/" className="mt-5">
          Kembali ke Beranda
        </GoldButton>
      </GoldPanel>
    </div>
  )
}
