import { headers } from "next/headers"

import { CartView } from "@/components/cart/cart-view"
import { getAuth } from "@/lib/auth"

export default async function CartPage() {
  const auth = getAuth()
  const session = await auth.api.getSession({
    headers: await headers(),
  })

  const user = session?.user
    ? {
        name: session.user.name,
        email: session.user.email,
        role: session.user.role ?? "customer",
      }
    : null

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
      <div className="max-w-xl">
        <h1 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          Your cart
        </h1>
        <p className="mt-3 text-base leading-relaxed text-muted-foreground">
          Review your pizzas, then place your order. Each vendor receives only
          their own items.
        </p>
      </div>
      <div className="mt-8">
        <CartView user={user} />
      </div>
    </main>
  )
}
