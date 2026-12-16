"use client"

import { useRouter } from "next/navigation"
import { LogOut } from "lucide-react"
import { toast } from "sonner"

import { authClient } from "@/lib/auth-client"
import { clearAccessToken } from "@/lib/api"
import { clearFrontendTokenAction } from "@/lib/auth-token-actions"
import { Button } from "@/components/ui/button"

type SignOutButtonProps = {
  onDone?: () => void
  variant?: "outline" | "ghost"
  iconOnly?: boolean
  className?: string
}

export function SignOutButton({
  onDone,
  variant = "outline",
  iconOnly = false,
  className,
}: SignOutButtonProps) {
  const router = useRouter()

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
      onDone?.()
      router.push("/sign-in")
      router.refresh()
    } catch {
      toast.error("Sign out failed", { description: "Please try again." })
    }
  }

  return (
    <Button
      type="button"
      variant={variant}
      size={iconOnly ? "icon" : "default"}
      aria-label={iconOnly ? "Log out" : undefined}
      title={iconOnly ? "Log out" : undefined}
      className={className ?? (iconOnly ? "shrink-0" : "w-full")}
      onClick={() => void handleSignOut()}
    >
      <LogOut aria-hidden />
      {iconOnly ? <span className="sr-only">Log out</span> : "Log out"}
    </Button>
  )
}
