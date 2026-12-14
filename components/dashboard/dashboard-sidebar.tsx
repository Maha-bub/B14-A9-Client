"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LogIn, Pizza } from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarSeparator,
  useSidebar,
} from "@/components/ui/sidebar"
import {
  getDashboardCoreMenu,
  getRoleMenu,
  type DashboardMenuItem,
} from "./dashboard-menu"
import { getRoleMeta, type SessionUser } from "@/components/layout/session-user"
import { SignOutButton } from "@/components/layout/sign-out-button"
import { UserAvatar } from "@/components/layout/user-avatar"

function MenuLink({
  item,
  pathname,
  onNavigate,
}: {
  item: DashboardMenuItem
  pathname: string
  onNavigate: () => void
}) {
  const Icon = item.icon
  const isActive =
    pathname === item.href || pathname.startsWith(`${item.href}/`)

  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        render={<Link href={item.href} onClick={onNavigate} />}
        isActive={isActive}
        tooltip={item.label}
      >
        <Icon aria-hidden />
        <span>{item.label}</span>
      </SidebarMenuButton>
    </SidebarMenuItem>
  )
}

export function DashboardSidebar({ user }: { user: SessionUser | null }) {
  const pathname = usePathname() ?? ""
  const { isMobile, setOpenMobile } = useSidebar()

  const role = getRoleMeta(user?.role)
  const RoleIcon = role.icon
  const coreMenu = getDashboardCoreMenu(user?.role)
  const roleMenu = user ? getRoleMenu(user.role) : []

  const closeMobile = () => {
    if (isMobile) {
      setOpenMobile(false)
    }
  }

  return (
    <Sidebar collapsible="icon" className="top-16 h-[calc(100svh-4rem)]">
      <SidebarHeader>
        <div className="flex items-center gap-3 px-2 py-1.5">
          {user ? (
            <>
              <UserAvatar user={user} />
              <div className="min-w-0 flex-1 leading-tight group-data-[collapsible=icon]:hidden">
                <p className="truncate text-sm font-medium">{user.name}</p>
                <p className="truncate text-xs text-muted-foreground">
                  {user.email}
                </p>
              </div>
            </>
          ) : (
            <>
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#E4572E] text-white">
                <Pizza className="size-4" aria-hidden />
              </span>
              <span className="truncate text-sm font-semibold group-data-[collapsible=icon]:hidden">
                PizzaHub
              </span>
            </>
          )}
        </div>
      </SidebarHeader>
      <SidebarSeparator />
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Menu</SidebarGroupLabel>
          <SidebarMenu>
            {coreMenu.map((item) => (
              <MenuLink
                key={item.href}
                item={item}
                pathname={pathname}
                onNavigate={closeMobile}
              />
            ))}
          </SidebarMenu>
        </SidebarGroup>
        {user && roleMenu.length > 0 && (
          <SidebarGroup>
            <SidebarGroupLabel>{role.label} tools</SidebarGroupLabel>
            <SidebarMenu>
              {roleMenu.map((item) => (
                <MenuLink
                  key={item.href}
                  item={item}
                  pathname={pathname}
                  onNavigate={closeMobile}
                />
              ))}
            </SidebarMenu>
          </SidebarGroup>
        )}
      </SidebarContent>
      <SidebarFooter>
        {user ? (
          <div className="flex items-center gap-2 px-1">
            <span className="hidden shrink-0 items-center gap-1 text-xs font-medium text-[#E4572E] group-data-[collapsible=icon]:hidden sm:flex">
              <RoleIcon className="size-3.5" aria-hidden />
              {role.label}
            </span>
            <SignOutButton
              variant="ghost"
              iconOnly
              onDone={closeMobile}
              className="ml-auto shrink-0"
            />
          </div>
        ) : (
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                render={<Link href="/sign-in" onClick={closeMobile} />}
                tooltip="Log in"
              >
                <LogIn aria-hidden />
                <span>Log in</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        )}
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
