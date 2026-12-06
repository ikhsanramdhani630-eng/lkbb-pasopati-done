import type { Metadata } from "next"
import VoteScreen from "@/components/screens/VoteScreen"

export const metadata: Metadata = {
  title: "Vote",
  description: "Berikan vote untuk pasukan pilihanmu.",
}

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  return <VoteScreen teamId={id} />
}
