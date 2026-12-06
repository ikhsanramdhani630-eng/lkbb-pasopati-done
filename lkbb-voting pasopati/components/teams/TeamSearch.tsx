export default function TeamSearch({
  value,
  onChange,
}: {
  value: string
  onChange: (value: string) => void
}) {
  return (
    <label className="block">
      <span className="sr-only">Cari nama pasukan</span>
      <input
        className="form-input py-4 text-xs"
        onChange={(event) => onChange(event.target.value)}
        placeholder="CARI NAMA PASUKAN..."
        type="search"
        value={value}
      />
    </label>
  )
}
