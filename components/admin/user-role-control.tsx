"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { Loader2 } from "lucide-react"
import { toast } from "sonner"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { clientApi } from "@/lib/api"

const ROLES = ["customer", "vendor", "admin"] as const

export function UserRoleControl({
  userId,
  currentRole,
  isSelf,
}: {
  userId: string
  currentRole: string
  isSelf: boolean
}) {
  const router = useRouter()
  const [role, setRole] = React.useState(currentRole)
  const [pending, setPending] = React.useState(false)

  if (isSelf) {
    return (
      <span className="text-xs font-medium text-muted-foreground">
        This is you
      </span>
    )
  }

  async function apply() {
    if (role === currentRole) return
    setPending(true)
    try {
      const { body } = await clientApi(`/api/admin/users/${userId}/role`, {
        method: "PATCH",
        body: JSON.stringify({ role }),
      })
      if (!body.success) {
        toast.error("Role update failed", {
          description: body.message || "Please try again.",
        })
        setRole(currentRole)
        return
      }
      toast.success("Role updated", { description: `User is now a ${role}` })
      router.refresh()
    } catch {
      toast.error("Role update failed", {
        description: "Could not reach PizzaHub. Please try again.",
      })
      setRole(currentRole)
    } finally {
      setPending(false)
    }
  }

  return (
    <div className="flex items-center gap-2">
      <label className="sr-only" htmlFor={`role-${userId}`}>
        Role for user
      </label>
      <select
        id={`role-${userId}`}
        value={role}
        onChange={(e) => setRole(e.target.value)}
        disabled={pending}
        className="h-9 rounded-md border border-input bg-background px-2 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
      >
        {ROLES.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
      <Button
        type="button"
        size="sm"
        disabled={pending || role === currentRole}
        onClick={() => void apply()}
        className={cn(
          "bg-[#E4572E] text-white hover:bg-[#C94A26] disabled:opacity-60 dark:bg-[#E4572E] dark:hover:bg-[#C94A26]"
        )}
      >
        {pending ? <Loader2 className="animate-spin" aria-hidden /> : null}
        Apply
      </Button>
    </div>
  )
}
