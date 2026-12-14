import { headers } from "next/headers"
import { redirect } from "next/navigation"

import { auth } from "@/lib/auth"
import { getDashboardHref } from "@/lib/dashboard-roles"

export default async function DashboardIndexPage({
  searchParams,
}: {
  searchParams: Promise<{ toast?: string | string[] }>
}) {
  const params = await searchParams
  const toast = typeof params.toast === "string" ? params.toast : undefined

  const session = await auth.api.getSession({
    headers: await headers(),
  })

  if (!session?.user) {
    redirect("/sign-in?callbackURL=/dashboard")
  }

  const href = getDashboardHref(session.user.role)

  redirect(toast ? `${href}?toast=${encodeURIComponent(toast)}` : href)
}
