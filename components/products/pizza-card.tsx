import Link from "next/link"
import { MapPin, Plus, Star, Timer } from "lucide-react"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
import { AddToCartButton } from "./add-to-cart-button"

export type PizzaCardData = {
  id: string
  name: string
  description: string
  image: string
  price: number
  oldPrice?: number | null
  rating: number
  reviews: number
  deliveryTime: string
  isVeg: boolean
  badge?: string | null
  categories: string[]
  vendorName?: string
  isAvailable?: boolean
  location?: string | null
}

function VegMark({ isVeg }: { isVeg: boolean }) {
  return (
    <span
      aria-label={isVeg ? "Vegetarian" : "Non-vegetarian"}
      title={isVeg ? "Vegetarian" : "Non-vegetarian"}
      className={cn(
        "grid size-5 place-items-center rounded-full bg-white/95 shadow-sm ring-1",
        isVeg ? "ring-green-600" : "ring-red-600"
      )}
    >
      <span
        className={cn(
          "size-2 rounded-full",
          isVeg ? "bg-green-600" : "bg-red-600"
        )}
      />
    </span>
  )
}

function isRealProductId(id: string): boolean {
  return /^[a-f\d]{24}$/i.test(id)
}

export function PizzaCard({ pizza }: { pizza: PizzaCardData }) {
  const real = isRealProductId(pizza.id)
  const detailHref = real ? `/menu/${pizza.id}` : undefined
  const unavailable = pizza.isAvailable === false

  const imageBlock = (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={pizza.image}
        alt={pizza.name}
        loading="lazy"
        className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transform-none"
      />
      {pizza.badge && (
        <span className="absolute top-3 left-3 rounded-full bg-[#211510]/85 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur">
          {pizza.badge}
        </span>
      )}
      <span className="absolute top-3 right-3">
        <VegMark isVeg={pizza.isVeg} />
      </span>
      {unavailable && (
        <span className="absolute bottom-3 left-3 rounded-full bg-[#211510]/85 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur">
          Currently unavailable
        </span>
      )}
    </>
  )

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-card text-card-foreground shadow-sm ring-1 ring-foreground/10 transition-shadow duration-300 hover:shadow-lg">
      <div className="relative aspect-[4/3] overflow-hidden">
        {detailHref ? (
          <Link href={detailHref} aria-label={`View ${pizza.name}`}>
            {imageBlock}
          </Link>
        ) : (
          imageBlock
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg leading-snug font-semibold tracking-tight">
            {detailHref ? (
              <Link href={detailHref} className="hover:underline">
                {pizza.name}
              </Link>
            ) : (
              pizza.name
            )}
          </h3>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-sm font-medium">
            <Star
              className="size-3.5 fill-[#F2B705] text-[#F2B705]"
              aria-hidden
            />
            {pizza.rating.toFixed(1)}
          </span>
        </div>
        {(pizza.vendorName || pizza.location) && (
          <p className="mt-1 flex flex-wrap items-center gap-x-2 text-xs font-medium text-[#E4572E]">
            {pizza.vendorName && <span>{pizza.vendorName}</span>}
            {pizza.location && (
              <span className="inline-flex items-center gap-1 text-muted-foreground">
                <MapPin className="size-3.5" aria-hidden />
                {pizza.location}
              </span>
            )}
          </p>
        )}
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {pizza.description}
        </p>
        <p className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
          <Timer className="size-3.5" aria-hidden />
          {pizza.deliveryTime}
          <span aria-hidden>·</span>
          {pizza.reviews.toLocaleString()} reviews
        </p>
        <div className="mt-4 flex items-center justify-between gap-3 pt-1">
          <p className="flex items-baseline gap-2">
            <span className="text-xl font-semibold">
              ${pizza.price.toFixed(2)}
            </span>
            {pizza.oldPrice != null && (
              <span className="text-sm text-muted-foreground line-through">
                ${pizza.oldPrice.toFixed(2)}
              </span>
            )}
          </p>
          {unavailable ? (
            <span
              className={cn(
                buttonVariants({ size: "sm", variant: "outline" }),
                "pointer-events-none rounded-full opacity-50"
              )}
            >
              Unavailable
            </span>
          ) : real ? (
            <AddToCartButton
              productId={pizza.id}
              name={pizza.name}
              image={pizza.image}
              price={pizza.price}
            />
          ) : (
            <Link
              href="/sign-up"
              aria-label={`Order ${pizza.name}`}
              className={cn(
                buttonVariants({ size: "sm" }),
                "rounded-full bg-[#E4572E] px-3.5 text-white hover:bg-[#C94A26] dark:bg-[#E4572E] dark:hover:bg-[#C94A26]"
              )}
            >
              <Plus aria-hidden />
              Add
            </Link>
          )}
        </div>
      </div>
    </article>
  )
}
