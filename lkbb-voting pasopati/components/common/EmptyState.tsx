import GoldPanel from "./GoldPanel"

export default function EmptyState({
  title,
  description,
}: {
  title: string
  description: string
}) {
  return (
    <GoldPanel className="p-8 text-center">
      <h2 className="display text-lg text-[#FCE38A]">{title}</h2>
      <p className="mt-2 text-sm text-[rgba(252,227,138,0.78)]">{description}</p>
    </GoldPanel>
  )
}
