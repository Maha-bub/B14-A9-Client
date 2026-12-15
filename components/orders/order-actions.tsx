"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { CheckCheck, Loader2, X } from "lucide-react"
import { toast } from "sonner"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { clientApi, type OrderStatus } from "@/lib/api"

type OrderActionsProps = {
  orderId: string
  status: OrderStatus
  viewer: "customer" | "vendor"
}

export function OrderActions({ orderId, status, viewer }: OrderActionsProps) {
  const router = useRouter()
  const [pending, setPending] = React.useState<string | null>(null)
  const [confirming, setConfirming] = React.useState(false)

  async function run(label: string, path: string, body?: unknown) {
    setPending(label)
    try {
      const { body: result } = await clientApi(path, {
        method: "PATCH",
        ...(body ? { body: JSON.stringify(body) } : {}),
      })
      if (!result.success) {
        toast.error("Action failed", {
          description: result.message || "Please try again.",
        })
        return
      }
      toast.success(label)
      router.refresh()
    } catch {
      toast.error("Action failed", {
        description: "Could not reach PizzaHub. Please try again.",
      })
    } finally {
      setPending(null)
      setConfirming(false)
    }
  }

  const busy = pending !== null
  const spinner = (label: string) =>
    pending === label ? <Loader2 className="animate-spin" aria-hidden /> : null

  if (viewer === "customer") {
    if (status !== "pending") return null
    return (
      <div className="flex flex-wrap items-center gap-2">
        {confirming ? (
          <>
            <span className="text-sm text-muted-foreground">
              Cancel this order?
            </span>
            <Button
              type="button"
              size="sm"
              variant="destructive"
              disabled={busy}
              onClick={() =>
                void run("Order cancelled", `/api/orders/${orderId}/cancel`)
              }
            >
              {spinner("Order cancelled")}
              Yes, cancel order
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              disabled={busy}
              onClick={() => setConfirming(false)}
            >
              Keep order
            </Button>
          </>
        ) : (
          <Button
            type="button"
            size="sm"
            variant="outline"
            disabled={busy}
            onClick={() => setConfirming(true)}
            className="text-destructive hover:text-destructive"
          >
            <X aria-hidden />
            Cancel order
          </Button>
        )}
      </div>
    )
  }

  // Vendor controls
  return (
    <div className="flex flex-wrap items-center gap-2">
      {status === "pending" && (
        <>
          <Button
            type="button"
            size="sm"
            disabled={busy}
            onClick={() =>
              void run("Order accepted", `/api/orders/${orderId}/status`, {
                status: "accepted",
              })
            }
            className="bg-[#E4572E] text-white hover:bg-[#C94A26] dark:bg-[#E4572E] dark:hover:bg-[#C94A26]"
          >
            {spinner("Order accepted")}
            <CheckCheck aria-hidden />
            Accept order
          </Button>
          {confirming ? (
            <>
              <Button
                type="button"
                size="sm"
                variant="destructive"
                disabled={busy}
                onClick={() =>
                  void run("Order rejected", `/api/orders/${orderId}/status`, {
                    status: "cancelled",
                  })
                }
              >
                {spinner("Order rejected")}
                Yes, reject
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                disabled={busy}
                onClick={() => setConfirming(false)}
              >
                Keep order
              </Button>
            </>
          ) : (
            <Button
              type="button"
              size="sm"
              variant="outline"
              disabled={busy}
              onClick={() => setConfirming(true)}
              className="text-destructive hover:text-destructive"
            >
              <X aria-hidden />
              Reject order
            </Button>
          )}
        </>
      )}
      {status === "accepted" && (
        <Button
          type="button"
          size="sm"
          disabled={busy}
          onClick={() =>
            void run("Order completed", `/api/orders/${orderId}/status`, {
              status: "completed",
            })
          }
          className={cn(
            "bg-[#E4572E] text-white hover:bg-[#C94A26] dark:bg-[#E4572E] dark:hover:bg-[#C94A26]"
          )}
        >
          {spinner("Order completed")}
          <CheckCheck aria-hidden />
          Mark as completed
        </Button>
      )}
    </div>
  )
}
