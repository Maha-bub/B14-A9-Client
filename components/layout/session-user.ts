import { ChefHat, ShieldCheck, UserRound, type LucideIcon } from "lucide-react"

export type SessionUser = {
  name: string
  email: string
  image?: string | null
  role?: string | null
}

export function getInitials(user: SessionUser) {
  const initials = user.name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("")

  return initials || user.email.charAt(0).toUpperCase() || "?"
}

export function getRoleMeta(role?: string | null): {
  label: string
  icon: LucideIcon
} {
  switch (role) {
    case "vendor":
      return { label: "Vendor", icon: ChefHat }
    case "admin":
      return { label: "Admin", icon: ShieldCheck }
    default:
      return { label: "Customer", icon: UserRound }
  }
}
