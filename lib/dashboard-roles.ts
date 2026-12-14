export type DashboardRole = "customer" | "vendor" | "admin"

export function normalizeRole(role: string | null | undefined): DashboardRole {
  if (role === "vendor" || role === "admin") {
    return role
  }
  return "customer"
}

export function getDashboardHref(role: string | null | undefined): string {
  return `/dashboard/${normalizeRole(role)}`
}
