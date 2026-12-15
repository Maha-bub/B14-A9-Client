"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { CheckCheck, Loader2, Trash2, X } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { clientApi } from "@/lib/api"

type AdminProductActionsProps = {
  productId: string
  productName: string
  status: string
}

export function AdminProductActions({
  productId,
  productName,
  status,
}: AdminProductActionsProps) {
  const router = useRouter()
  const [pending, setPending] = React.useState<string | null>(null)
  const [rejecting, setRejecting] = React.useState(false)
  const [reason, setReason] = React.useState("")
  const [confirmingDelete, setConfirmingDelete] = React.useState(false)

  async function run(
    label: string,
    path: string,
    method: string,
    body?: unknown
  ) {
    setPending(label)
    try {
      const { body: result } = await clientApi(path, {
        method,
        ...(body ? { body: JSON.stringify(body) } : {}),
      })
      if (!result.success) {
        toast.error("Action failed", {
          description: result.message || "Please try again.",
        })
        return
      }
      toast.success(label, { description: productName })
      router.refresh()
    } catch {
      toast.error("Action failed", {
        description: "Could not reach PizzaHub. Please try again.",
      })
    } finally {
      setPending(null)
      setConfirmingDelete(false)
    }
  }

  const busy = pending !== null
  const spinner = (label: string) =>
    pending === label ? <Loader2 className="animate-spin" aria-hidden /> : null

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        {status !== "approved" && (
          <Button
            type="button"
            size="sm"
            disabled={busy}
            onClick={() =>
              void run(
                "Product approved",
                `/api/admin/products/${productId}/approve`,
                "PATCH"
              )
            }
            className="bg-[#E4572E] text-white hover:bg-[#C94A26] dark:bg-[#E4572E] dark:hover:bg-[#C94A26]"
          >
            {spinner("Product approved")}
            <CheckCheck aria-hidden />
            Approve
          </Button>
        )}

        {status !== "rejected" && !rejecting && (
          <Button
            type="button"
            size="sm"
            variant="outline"
            disabled={busy}
            onClick={() => setRejecting(true)}
            className="text-destructive hover:text-destructive"
          >
            <X aria-hidden />
            Reject
          </Button>
        )}

        {confirmingDelete ? (
          <>
            <Button
              type="button"
              size="sm"
              variant="destructive"
              disabled={busy}
              onClick={() =>
                void run(
                  "Product deleted",
                  `/api/products/${productId}`,
                  "DELETE"
                )
              }
            >
              {spinner("Product deleted")}
              <Trash2 aria-hidden />
              Confirm delete
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              disabled={busy}
              onClick={() => setConfirmingDelete(false)}
            >
              Keep pizza
            </Button>
          </>
        ) : (
          <Button
            type="button"
            size="sm"
            variant="outline"
            disabled={busy}
            onClick={() => setConfirmingDelete(true)}
            className="text-destructive hover:text-destructive"
          >
            <Trash2 aria-hidden />
            Delete
          </Button>
        )}
      </div>

      {rejecting && (
        <form
          className="flex flex-wrap items-center gap-2"
          onSubmit={(event) => {
            event.preventDefault()
            void run(
              "Product rejected",
              `/api/admin/products/${productId}/reject`,
              "PATCH",
              { reason: reason.trim() }
            ).then(() => setRejecting(false))
          }}
        >
          <label className="sr-only" htmlFor={`reject-reason-${productId}`}>
            Rejection reason
          </label>
          <Input
            id={`reject-reason-${productId}`}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            required
            maxLength={300}
            placeholder="Reason shown to the vendor…"
            className="h-9 min-w-52 flex-1"
          />
          <Button type="submit" size="sm" variant="destructive" disabled={busy}>
            {spinner("Product rejected")}
            Confirm rejection
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            disabled={busy}
            onClick={() => setRejecting(false)}
          >
            Cancel
          </Button>
        </form>
      )}
    </div>
  )
}
