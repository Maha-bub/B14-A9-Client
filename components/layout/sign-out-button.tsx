"use client"

import { useRouter } from "next/navigation"
import { LogOut } from "lucide-react"
import { toast } from "sonner"

import { authClient } from "@/lib/auth-client"
import { Button } from "@/components/ui/button"

export function SignOutButton({ onDone }: { onDone?: () => void }) {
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
      variant="outline"
      className="w-full"
      onClick={() => void handleSignOut()}
    >
      <LogOut aria-hidden />
      Log out
    </Button>
  )
}
