"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { cn } from "@/lib/utils"

export type NavLink = {
  label: string
  href: string
}

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/#menu" },
  { label: "Deals", href: "/#deals" },
  { label: "About", href: "/#about" },
]

type NavLinksProps = {
  links?: NavLink[]
  variant?: "desktop" | "mobile"
  onNavigate?: () => void
}

export function NavLinks({
  links = NAV_LINKS,
  variant = "desktop",
  onNavigate,
}: NavLinksProps) {
  const pathname = usePathname()

  return (
    <ul
      className={cn(
        variant === "desktop"
          ? "flex items-center gap-1"
          : "flex flex-col gap-1"
      )}
    >
      {links.map((link) => {
        const isActive = pathname === link.href

        return (
          <li key={link.href}>
            <Link
              href={link.href}
              onClick={onNavigate}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "rounded-lg font-medium transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                variant === "desktop"
                  ? "px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
                  : "flex h-11 items-center px-3 text-base text-foreground hover:bg-muted",
                isActive &&
                  "bg-[#E4572E]/10 text-[#E4572E] hover:bg-[#E4572E]/15 hover:text-[#E4572E]"
              )}
            >
              {link.label}
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
