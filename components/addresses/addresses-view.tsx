"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { Loader2, MapPin, Trash2 } from "lucide-react"
import { toast } from "sonner"

import { cn } from "@/lib/utils"
import { Button, buttonVariants } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { clientApi, type Address } from "@/lib/api"

export function AddressesView({ addresses }: { addresses: Address[] }) {
  const router = useRouter()
  const [label, setLabel] = React.useState("")
  const [address, setAddress] = React.useState("")
  const [phone, setPhone] = React.useState("")
  const [pending, setPending] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)
  const [deletingId, setDeletingId] = React.useState<string | null>(null)
  const [confirmingId, setConfirmingId] = React.useState<string | null>(null)

  async function addAddress(event: React.FormEvent) {
    event.preventDefault()
    setError(null)
    setPending(true)
    try {
      const { body } = await clientApi("/api/users/me/addresses", {
        method: "POST",
        body: JSON.stringify({
          label: label.trim() || "Home",
          address: address.trim(),
          phone: phone.trim(),
        }),
      })
      if (!body.success) {
        setError(body.message || "Could not save this address.")
        return
      }
      toast.success("Address saved")
      setLabel("")
      setAddress("")
      setPhone("")
      router.refresh()
    } catch {
      setError("Could not reach PizzaHub. Please try again.")
    } finally {
      setPending(false)
    }
  }

  async function deleteAddress(id: string) {
    setDeletingId(id)
    try {
      const { body } = await clientApi(`/api/users/me/addresses/${id}`, {
        method: "DELETE",
      })
      if (!body.success) {
        toast.error("Delete failed", {
          description: body.message || "Please try again.",
        })
        return
      }
      toast.success("Address removed")
      router.refresh()
    } catch {
      toast.error("Delete failed", {
        description: "Could not reach PizzaHub. Please try again.",
      })
    } finally {
      setDeletingId(null)
      setConfirmingId(null)
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      <section aria-label="Saved addresses">
        {addresses.length > 0 ? (
          <ul className="space-y-4">
            {addresses.map((item) => (
              <li
                key={item._id}
                className="rounded-2xl bg-card p-5 shadow-sm ring-1 ring-foreground/10"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="flex items-center gap-1.5 font-semibold">
                      <MapPin className="size-4 text-[#E4572E]" aria-hidden />
                      {item.label}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {item.address}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {item.phone}
                    </p>
                  </div>
                  {confirmingId === item._id ? (
                    <div className="flex shrink-0 gap-2">
                      <Button
                        type="button"
                        size="sm"
                        variant="destructive"
                        disabled={deletingId === item._id}
                        onClick={() => void deleteAddress(item._id)}
                      >
                        {deletingId === item._id ? (
                          <Loader2 className="animate-spin" aria-hidden />
                        ) : (
                          <Trash2 aria-hidden />
                        )}
                        Confirm
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        disabled={deletingId === item._id}
                        onClick={() => setConfirmingId(null)}
                      >
                        Keep
                      </Button>
                    </div>
                  ) : (
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      disabled={deletingId === item._id}
                      onClick={() => setConfirmingId(item._id)}
                      className="shrink-0 text-muted-foreground hover:text-destructive"
                    >
                      <Trash2 aria-hidden />
                      Remove
                    </Button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="rounded-2xl bg-muted/50 px-5 py-12 text-center">
            <h2 className="font-semibold">No saved addresses yet</h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
              Add your home or office once — it will be here whenever you check
              out.
            </p>
          </div>
        )}
      </section>

      <section
        aria-label="Add an address"
        className="h-fit rounded-2xl bg-card p-5 shadow-sm ring-1 ring-foreground/10 sm:p-6"
      >
        <h2 className="text-lg font-semibold">Add an address</h2>
        <form onSubmit={addAddress} className="mt-4 space-y-4">
          {error && (
            <p
              role="alert"
              className="rounded-xl bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive"
            >
              {error}
            </p>
          )}
          <div className="space-y-2">
            <Label htmlFor="address-label">Label</Label>
            <Input
              id="address-label"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              maxLength={30}
              placeholder="Home"
              className="h-10"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="address-text">Address</Label>
            <textarea
              id="address-text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
              maxLength={300}
              rows={3}
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="address-phone">Phone</Label>
            <Input
              id="address-phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              maxLength={30}
              type="tel"
              className="h-10"
            />
          </div>
          <button
            type="submit"
            disabled={pending}
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-11 w-full bg-[#E4572E] text-white hover:bg-[#C94A26] disabled:opacity-60 dark:bg-[#E4572E] dark:hover:bg-[#C94A26]"
            )}
          >
            {pending ? (
              <>
                <Loader2 className="animate-spin" aria-hidden />
                Saving…
              </>
            ) : (
              "Save address"
            )}
          </button>
        </form>
      </section>
    </div>
  )
}
