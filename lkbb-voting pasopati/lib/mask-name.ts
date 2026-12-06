export function maskName(name: string) {
  const parts = name.split(" ")

  return parts
    .map((part, index) =>
      index === 0 && part.length > 4
        ? `${part.slice(0, 3)}${"*".repeat(part.length - 3)}`
        : part,
    )
    .join(" ")
}