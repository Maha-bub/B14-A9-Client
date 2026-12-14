"use client"

import { usePathname } from "next/navigation"

import { Separator } from "@/components/ui/separator"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { getRoleMeta, type SessionUser } from "@/components/layout/session-user"
import { getAllDashboardMenu } from "./dashboard-menu"

export function DashboardPageHeader({ user }: { user: SessionUser | null }) {
  const pathname = usePathname() ?? ""
  const role = getRoleMeta(user?.role)
  const RoleIcon = role.icon

  const activeItem = [...getAllDashboardMenu(user?.role)]
    .sort((a, b) => b.href.length - a.href.length)
    .find(
      (item) => pathname === item.href || pathname.startsWith(`${item.href}/`)
    )

  return (
    <header className="sticky top-16 z-30 flex h-12 shrink-0 items-center gap-2 border-b bg-background/80 px-4 backdrop-blur sm:px-6">
      <SidebarTrigger className="-ml-1" />
      <Separator orientation="vertical" className="h-4" />
      <span className="truncate text-sm font-medium">
        {activeItem?.label ?? "Dashboard"}
      </span>
      {user && (
        <span className="ml-auto hidden items-center gap-1.5 rounded-full bg-[#E4572E]/10 px-2.5 py-1 text-xs font-semibold text-[#E4572E] sm:inline-flex">
          <RoleIcon className="size-3.5" aria-hidden />
          {role.label}
        </span>
      )}
    </header>
  )
}
