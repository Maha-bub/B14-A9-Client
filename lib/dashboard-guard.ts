import { headers } from "next/headers"
import { redirect } from "next/navigation"

import { getAuth } from "@/lib/auth"
import {
  getDashboardHref,
  normalizeRole,
  type DashboardRole,
} from "@/lib/dashboard-roles"

export async function requireSessionUser(callbackPath: string) {
  const auth = getAuth()
  const session = await auth.api.getSession({
    headers: await headers(),
  })

  if (!session?.user) {
    redirect(`/sign-in?callbackURL=${callbackPath}`)
  }

  return session.user
}

export async function requireDashboardRole(expected: DashboardRole) {
  const user = await requireSessionUser(`/dashboard/${expected}`)

  const role = normalizeRole(user.role)

  if (role !== expected) {
    redirect(getDashboardHref(role))
  }

  return user
}
