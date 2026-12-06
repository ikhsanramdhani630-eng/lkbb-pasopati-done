export default function Loading() {
  return (
    <div
      className="mx-auto max-w-xl px-5 py-20"
      aria-label="Memuat konten"
      role="status"
    >
      <div className="gold-shimmer h-8 rounded-lg" />
      <div className="gold-shimmer mt-5 h-72 rounded-[18px]" />
      <span className="sr-only">Memuat...</span>
    </div>
  )
}
