"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Loader2, Minus, Plus, ShoppingBasket, Trash2 } from "lucide-react"
import { toast } from "sonner"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useCart } from "./cart-provider"
import { clientApi, formatMoney } from "@/lib/api"

type CartUser = {
  name: string
  email: string
  role: string
} | null

export function CartView({ user }: { user: CartUser }) {
  const router = useRouter()
  const { items, subtotal, setQuantity, removeItem, clearCart } = useCart()
  const [pending, setPending] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)
  const [name, setName] = React.useState(user?.name ?? "")
  const [phone, setPhone] = React.useState("")
  const [address, setAddress] = React.useState("")

  const canOrder = user?.role === "customer"
  const wrongRole = user !== null && user.role !== "customer"

  async function placeOrder(event: React.FormEvent) {
    event.preventDefault()
    setError(null)
    setPending(true)
    try {
      const { status, body } = await clientApi("/api/orders", {
        method: "POST",
        body: JSON.stringify({
          items: items.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
          })),
          delivery: {
            name: name.trim(),
            phone: phone.trim(),
            address: address.trim(),
          },
        }),
      })

      if (status === 401) {
        toast.error("Sign in required", {
          description: "Please sign in to place your order",
        })
        router.push("/sign-in?callbackURL=/cart")
        return
      }

      if (!body.success) {
        setError(
          body.message || "Could not place your order. Please try again."
        )
        return
      }

      clearCart()
      router.push("/dashboard/customer/orders?toast=order-placed")
    } catch {
      setError("Could not reach PizzaHub. Please try again.")
    } finally {
      setPending(false)
    }
  }

  if (items.length === 0) {
    return (
      <div className="rounded-2xl bg-card px-5 py-14 text-center shadow-sm ring-1 ring-foreground/10">
        <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
          <ShoppingBasket className="size-6" aria-hidden />
        </span>
        <h2 className="mt-4 text-lg font-semibold">Your cart is empty</h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
          Add a pizza from the menu and it will show up here, ready to order.
        </p>
        <Link
          href="/menu"
          className={cn(
            buttonVariants({ size: "lg" }),
            "mt-6 bg-[#E4572E] text-white hover:bg-[#C94A26] dark:bg-[#E4572E] dark:hover:bg-[#C94A26]"
          )}
        >
          Browse pizzas
        </Link>
      </div>
    )
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
      <section
        aria-label="Cart items"
        className="rounded-2xl bg-card p-5 shadow-sm ring-1 ring-foreground/10 sm:p-6"
      >
        <h2 className="text-lg font-semibold">Your pizzas</h2>
        <ul className="mt-4 divide-y">
          {items.map((item) => (
            <li
              key={item.productId}
              className="flex gap-4 py-4 first:pt-0 last:pb-0"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.image}
                alt=""
                className="size-16 shrink-0 rounded-xl object-cover"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-3">
                  <p className="font-medium">{item.name}</p>
                  <p className="shrink-0 font-semibold">
                    {formatMoney(item.price * item.quantity)}
                  </p>
                </div>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {formatMoney(item.price)} each
                </p>
                <div className="mt-2 flex items-center gap-2">
                  <button
                    type="button"
                    aria-label={`Decrease quantity of ${item.name}`}
                    onClick={() =>
                      setQuantity(item.productId, item.quantity - 1)
                    }
                    className="grid size-8 place-items-center rounded-full ring-1 ring-foreground/15 hover:bg-muted"
                  >
                    <Minus className="size-4" aria-hidden />
                  </button>
                  <span
                    className="min-w-8 text-center text-sm font-medium"
                    aria-label={`Quantity ${item.quantity}`}
                  >
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    aria-label={`Increase quantity of ${item.name}`}
                    onClick={() =>
                      setQuantity(item.productId, item.quantity + 1)
                    }
                    className="grid size-8 place-items-center rounded-full ring-1 ring-foreground/15 hover:bg-muted"
                  >
                    <Plus className="size-4" aria-hidden />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeItem(item.productId)}
                    className="ml-auto inline-flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 className="size-4" aria-hidden />
                    Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-label="Checkout"
        className="h-fit rounded-2xl bg-card p-5 shadow-sm ring-1 ring-foreground/10 sm:p-6"
      >
        <h2 className="text-lg font-semibold">Checkout</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Cash on delivery — the vendor confirms your order first.
        </p>

        <dl className="mt-4 space-y-1 border-t pt-4 text-sm">
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Subtotal</dt>
            <dd className="font-medium">{formatMoney(subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Delivery</dt>
            <dd className="font-medium">Calculated by vendor</dd>
          </div>
          <div className="flex justify-between border-t pt-2 text-base">
            <dt className="font-semibold">Estimated total</dt>
            <dd className="font-semibold">{formatMoney(subtotal)}</dd>
          </div>
        </dl>
        <p className="mt-2 text-xs text-muted-foreground">
          Final totals are calculated by PizzaHub when your order is placed.
          Pizzas from different vendors become separate orders.
        </p>

        {wrongRole ? (
          <div className="mt-5 rounded-xl bg-muted/60 px-4 py-3 text-sm leading-relaxed text-muted-foreground">
            You are signed in as a {user.role}. Only customer accounts can place
            orders — sign in with a customer account to check out.
          </div>
        ) : (
          <form onSubmit={placeOrder} className="mt-5 space-y-4">
            {error && (
              <p
                role="alert"
                className="rounded-xl bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive"
              >
                {error}
              </p>
            )}
            <div className="space-y-2">
              <Label htmlFor="delivery-name">Delivery name</Label>
              <Input
                id="delivery-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                maxLength={80}
                autoComplete="name"
                className="h-10"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="delivery-phone">Phone</Label>
              <Input
                id="delivery-phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                maxLength={30}
                type="tel"
                autoComplete="tel"
                className="h-10"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="delivery-address">Delivery address</Label>
              <textarea
                id="delivery-address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
                maxLength={300}
                rows={3}
                autoComplete="street-address"
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
              />
            </div>
            {user === null ? (
              <Link
                href="/sign-in?callbackURL=/cart"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "h-11 w-full bg-[#E4572E] text-white hover:bg-[#C94A26] dark:bg-[#E4572E] dark:hover:bg-[#C94A26]"
                )}
              >
                Sign in to place order
              </Link>
            ) : (
              <button
                type="submit"
                disabled={pending || !canOrder}
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "h-11 w-full bg-[#E4572E] text-white hover:bg-[#C94A26] disabled:opacity-60 dark:bg-[#E4572E] dark:hover:bg-[#C94A26]"
                )}
              >
                {pending ? (
                  <>
                    <Loader2 className="animate-spin" aria-hidden />
                    Placing order…
                  </>
                ) : (
                  "Place order"
                )}
              </button>
            )}
          </form>
        )}
      </section>
    </div>
  )
}
