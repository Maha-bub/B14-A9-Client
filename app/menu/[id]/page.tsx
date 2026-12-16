import { headers } from "next/headers"
import Link from "next/link"
import { notFound, redirect } from "next/navigation"
import { ArrowLeft, Bike, MapPin, Star, Store } from "lucide-react"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
import { AddToCartButton } from "@/components/products/add-to-cart-button"
import { getAuth } from "@/lib/auth"
import type { Product } from "@/lib/api"
import { serverGet } from "@/lib/api-server"

export default async function PizzaDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  // Private page: anonymous visitors must sign in first (and return here).
  const auth = getAuth()
  const session = await auth.api.getSession({
    headers: await headers(),
  })
  if (!session?.user) {
    redirect(`/sign-in?callbackURL=${encodeURIComponent(`/menu/${id}`)}`)
  }

  const result = await serverGet<Product>(`/api/products/${id}`)

  if (!result) {
    // Backend unreachable — handled by app/error.tsx (not a missing record).
    throw new Error("PizzaHub server is unreachable")
  }
  if (!result.success || !result.data) {
    notFound()
  }
  const pizza = result.data
  const unavailable = pizza.isAvailable === false

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
      <Link
        href="/menu"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Back to menu
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="relative overflow-hidden rounded-3xl shadow-sm ring-1 ring-foreground/10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={pizza.image}
            alt={pizza.name}
            className="aspect-[4/3] size-full object-cover lg:aspect-auto lg:h-full"
          />
          {pizza.badge && (
            <span className="absolute top-4 left-4 rounded-full bg-[#211510]/85 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
              {pizza.badge}
            </span>
          )}
          {unavailable && (
            <span className="absolute bottom-4 left-4 rounded-full bg-[#211510]/85 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
              Currently unavailable
            </span>
          )}
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-2">
            {pizza.categories.map((category) => (
              <Link
                key={category}
                href={`/menu?category=${encodeURIComponent(category)}`}
                className="rounded-full bg-muted px-2.5 py-1 text-xs font-medium capitalize hover:bg-muted/70"
              >
                {category}
              </Link>
            ))}
            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium",
                pizza.isVeg
                  ? "bg-green-600/10 text-green-700 dark:text-green-500"
                  : "bg-red-600/10 text-red-700 dark:text-red-500"
              )}
            >
              <span
                aria-hidden
                className={cn(
                  "size-2 rounded-full",
                  pizza.isVeg ? "bg-green-600" : "bg-red-600"
                )}
              />
              {pizza.isVeg ? "Vegetarian" : "Non-vegetarian"}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            {pizza.name}
          </h1>

          {(pizza.vendorName || pizza.location) && (
            <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-medium text-[#E4572E]">
              {pizza.vendorName && (
                <span className="inline-flex items-center gap-1.5">
                  <Store className="size-4" aria-hidden />
                  {pizza.vendorName}
                </span>
              )}
              {pizza.location && (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="size-4" aria-hidden />
                  {pizza.location}
                </span>
              )}
            </p>
          )}

          <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Star
                className="size-4 fill-[#F2B705] text-[#F2B705]"
                aria-hidden
              />
              <span className="font-medium text-foreground">
                {pizza.rating.toFixed(1)}
              </span>
              ({pizza.reviews.toLocaleString()} reviews)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Bike className="size-4" aria-hidden />
              {pizza.deliveryTime} delivery
            </span>
          </p>

          <p className="mt-5 max-w-xl leading-relaxed text-muted-foreground">
            {pizza.description}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4 border-t pt-6">
            <p className="flex items-baseline gap-2">
              <span className="text-3xl font-semibold">
                ${pizza.price.toFixed(2)}
              </span>
              {pizza.oldPrice != null && (
                <span className="text-lg text-muted-foreground line-through">
                  ${pizza.oldPrice.toFixed(2)}
                </span>
              )}
            </p>
            {unavailable ? (
              <span
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "pointer-events-none h-11 px-6 opacity-50"
                )}
              >
                Currently unavailable
              </span>
            ) : (
              <AddToCartButton
                productId={pizza._id}
                name={pizza.name}
                image={pizza.image}
                price={pizza.price}
                label="Add to cart"
                className="h-11 px-6 text-base"
              />
            )}
            <Link
              href="/cart"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-11 px-6"
              )}
            >
              View cart
            </Link>
          </div>

          <p className="mt-4 text-sm text-muted-foreground">
            Cash on delivery. Final prices are confirmed by the vendor when your
            order is placed.
          </p>
        </div>
      </div>
    </main>
  )
}
