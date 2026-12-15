import { redirect } from "next/navigation"

/** Legacy route — item details now live at /menu/[id]. */
export default async function LegacyPizzaDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  redirect(`/menu/${id}`)
}
