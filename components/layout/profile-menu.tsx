"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { ChevronDown, LayoutDashboard, LogOut } from "lucide-react"
import { toast } from "sonner"

import { authClient } from "@/lib/auth-client"
import { clearAccessToken } from "@/lib/api"
import { clearFrontendTokenAction } from "@/lib/auth-token-actions"
import { getDashboardHref } from "@/lib/dashboard-roles"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { getRoleMeta, type SessionUser } from "./session-user"
import { UserAvatar } from "./user-avatar"

export function ProfileMenu({ user }: { user: SessionUser }) {
  const router = useRouter()
  const role = getRoleMeta(user.role)
  const RoleIcon = role.icon

  async function handleSignOut() {
    try {
      const { error } = await authClient.signOut()
      if (error) {
        toast.error("Sign out failed", {
          description: error.message ?? "Please try again.",
        })
        return
      }
      await clearAccessToken()
      await clearFrontendTokenAction().catch(() => undefined)
      toast.success("Signed out", {
        description: "You have been signed out",
      })
      router.push("/sign-in")
      router.refresh()
    } catch {
      toast.error("Sign out failed", { description: "Please try again." })
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            className="h-10 gap-2 rounded-full px-1.5 sm:px-2"
            aria-label="Open profile menu"
          />
        }
      >
        <UserAvatar user={user} />
        <span className="hidden min-w-0 text-left leading-tight sm:block">
          <span className="block max-w-[120px] truncate text-sm font-medium">
            {user.name}
          </span>
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <RoleIcon className="size-3" aria-hidden />
            {role.label}
          </span>
        </span>
        <ChevronDown
          className="hidden size-4 text-muted-foreground sm:block"
          aria-hidden
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64 p-1.5">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="px-2 py-2 text-foreground">
            <span className="block truncate text-sm font-medium">
              {user.name}
            </span>
            <span className="block truncate text-xs font-normal text-muted-foreground">
              {user.email}
            </span>
            <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#E4572E]/10 px-2 py-0.5 text-xs font-medium text-[#E4572E]">
              <RoleIcon className="size-3" aria-hidden />
              {role.label}
            </span>
          </DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          render={<Link href={getDashboardHref(user.role)} />}
          className="cursor-pointer"
        >
          <LayoutDashboard aria-hidden />
          Dashboard
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => void handleSignOut()}
          className="cursor-pointer"
        >
          <LogOut aria-hidden />
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
