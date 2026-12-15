"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { Loader2, X } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { clientApi } from "@/lib/api"

export function AdminOrderCancel({ orderId }: { orderId: string }) {
  const router = useRouter()
  const [confirming, setConfirming] = React.useState(false)
  const [pending, setPending] = React.useState(false)

  async function cancel() {
    setPending(true)
    try {
      const { body } = await clientApi(`/api/orders/${orderId}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status: "cancelled" }),
      })
      if (!body.success) {
        toast.error("Action failed", {
          description: body.message || "Please try again.",
        })
        return
      }
      toast.success("Order cancelled by admin")
      router.refresh()
    } catch {
      toast.error("Action failed", {
        description: "Could not reach PizzaHub. Please try again.",
      })
    } finally {
      setPending(false)
      setConfirming(false)
    }
  }

  if (!confirming) {
    return (
      <Button
        type="button"
        size="sm"
        variant="outline"
        onClick={() => setConfirming(true)}
        className="text-destructive hover:text-destructive"
      >
        <X aria-hidden />
        Cancel order (admin)
      </Button>
    )
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-sm text-muted-foreground">
        Cancel this order on behalf of the parties?
      </span>
      <Button
        type="button"
        size="sm"
        variant="destructive"
        disabled={pending}
        onClick={() => void cancel()}
      >
        {pending ? <Loader2 className="animate-spin" aria-hidden /> : null}
        Yes, cancel order
      </Button>
      <Button
        type="button"
        size="sm"
        variant="outline"
        disabled={pending}
        onClick={() => setConfirming(false)}
      >
        Keep order
      </Button>
    </div>
  )
}
