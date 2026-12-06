export default function NavIcon({
  type,
}: {
  type: "home" | "support" | "rank" | "voter"
}) {
  const icons = {
    home: { src: "/assets/98e8e.svg", width: 11.4142, height: 11.4142 },
    support: { src: "/assets/fa032.svg", width: 10.0154, height: 11.0798 },
    rank: { src: "/assets/3fbb1.svg", width: 12.9142, height: 12.9142 },
    voter: { src: "/assets/98fd1.svg", width: 12.9142, height: 12.9142 },
  }
  const icon = icons[type]
  return (
    <img
      alt=""
      className="mb-1 block"
      height={icon.height}
      src={icon.src}
      width={icon.width}
    />
  )
}
