import {
  ClipboardList,
  Crown,
  LayoutDashboard,
  MapPin,
  Package,
  Pizza,
  Settings,
  ShoppingBag,
  Store,
  TrendingUp,
  UserRound,
  Users,
  type LucideIcon,
} from "lucide-react"

import { getDashboardHref, normalizeRole } from "@/lib/dashboard-roles"

export type DashboardMenuItem = {
  label: string
  href: string
  icon: LucideIcon
}

export function getDashboardCoreMenu(
  role: string | null | undefined
): DashboardMenuItem[] {
  return [
    {
      label: "Dashboard",
      href: getDashboardHref(role),
      icon: LayoutDashboard,
    },
    { label: "Profile", href: "/dashboard/profile", icon: UserRound },
  ]
}

export function getRoleMenu(
  role: string | null | undefined
): DashboardMenuItem[] {
  const base = getDashboardHref(role)

  switch (normalizeRole(role)) {
    case "vendor":
      return [
        { label: "My store", href: `${base}/store`, icon: Store },
        { label: "Orders", href: `${base}/orders`, icon: Package },
        { label: "Products", href: `${base}/products`, icon: Pizza },
        { label: "Analytics", href: `${base}/analytics`, icon: TrendingUp },
        { label: "Premium", href: `${base}/premium`, icon: Crown },
        { label: "Settings", href: `${base}/settings`, icon: Settings },
      ]
    case "admin":
      return [
        { label: "Users", href: `${base}/users`, icon: Users },
        { label: "Products", href: `${base}/products`, icon: Pizza },
        { label: "Orders", href: `${base}/orders`, icon: ClipboardList },
        { label: "Settings", href: `${base}/settings`, icon: Settings },
      ]
    default:
      return [
        { label: "My orders", href: `${base}/orders`, icon: ShoppingBag },
        { label: "Addresses", href: `${base}/addresses`, icon: MapPin },
      ]
  }
}

export function getAllDashboardMenu(
  role: string | null | undefined
): DashboardMenuItem[] {
  return [...getDashboardCoreMenu(role), ...getRoleMenu(role)]
}
