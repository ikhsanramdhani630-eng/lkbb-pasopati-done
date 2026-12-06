export default function SectionTitle({
  title,
  subtitle,
}: {
  title: string
  subtitle?: string
}) {
  return (
    <div className="mb-7 text-center">
      <h1 className="display gold-text text-2xl uppercase tracking-wide md:text-3xl">
        {title}
      </h1>
      {subtitle && <p className="mt-2 text-xs text-[rgba(252,227,138,0.78)]">{subtitle}</p>}
      <div className="mx-auto mt-3 h-px w-28 bg-gradient-to-r from-transparent via-[#FCE38A] to-transparent" />
    </div>
  )
}
