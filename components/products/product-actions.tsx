"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { Loader2, Power, Trash2 } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { clientApi } from "@/lib/api"

type ProductActionsProps = {
  productId: string
  productName: string
  isAvailable: boolean
}

export function ProductActions({
  productId,
  productName,
  isAvailable,
}: ProductActionsProps) {
  const router = useRouter()
  const [pending, setPending] = React.useState<"toggle" | "delete" | null>(null)
  const [confirmingDelete, setConfirmingDelete] = React.useState(false)

  async function toggleAvailability() {
    setPending("toggle")
    try {
      const { body } = await clientApi(`/api/products/${productId}`, {
        method: "PATCH",
        body: JSON.stringify({ isAvailable: !isAvailable }),
      })
      if (!body.success) {
        toast.error("Update failed", {
          description: body.message || "Please try again.",
        })
        return
      }
      toast.success(
        isAvailable ? "Pizza marked unavailable" : "Pizza is now available"
      )
      router.refresh()
    } catch {
      toast.error("Update failed", {
        description: "Could not reach PizzaHub. Please try again.",
      })
    } finally {
      setPending(null)
    }
  }

  async function deleteProduct() {
    setPending("delete")
    try {
      const { body } = await clientApi(`/api/products/${productId}`, {
        method: "DELETE",
      })
      if (!body.success) {
        toast.error("Delete failed", {
          description: body.message || "Please try again.",
        })
        return
      }
      toast.success("Pizza deleted", { description: productName })
      router.refresh()
    } catch {
      toast.error("Delete failed", {
        description: "Could not reach PizzaHub. Please try again.",
      })
    } finally {
      setPending(null)
      setConfirmingDelete(false)
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button
        type="button"
        size="sm"
        variant="outline"
        disabled={pending !== null}
        onClick={() => void toggleAvailability()}
      >
        {pending === "toggle" ? (
          <Loader2 className="animate-spin" aria-hidden />
        ) : (
          <Power aria-hidden />
        )}
        {isAvailable ? "Make unavailable" : "Make available"}
      </Button>
      {confirmingDelete ? (
        <>
          <Button
            type="button"
            size="sm"
            variant="destructive"
            disabled={pending !== null}
            onClick={() => void deleteProduct()}
          >
            {pending === "delete" ? (
              <Loader2 className="animate-spin" aria-hidden />
            ) : (
              <Trash2 aria-hidden />
            )}
            Confirm delete
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            disabled={pending !== null}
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
          disabled={pending !== null}
          onClick={() => setConfirmingDelete(true)}
          className="text-destructive hover:text-destructive"
        >
          <Trash2 aria-hidden />
          Delete
        </Button>
      )}
    </div>
  )
}
