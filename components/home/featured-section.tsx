import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
import type { Product } from "@/lib/api"
import { serverGet } from "@/lib/api-server"
import type { FeaturedPizza } from "./featured-pizzas"
import { FEATURED_PIZZAS } from "./featured-pizzas"
import { FeaturedGrid } from "./featured-grid"
import { FadeIn } from "./motion-helpers"

function toCard(product: Product): FeaturedPizza {
  return {
    id: product._id,
    name: product.name,
    description: product.description,
    image: product.image,
    price: product.price,
    oldPrice: product.oldPrice ?? undefined,
    rating: product.rating,
    reviews: product.reviews,
    deliveryTime: product.deliveryTime,
    isVeg: product.isVeg,
    badge: product.badge ?? undefined,
    categories: product.categories,
    vendorName: product.vendorName,
    isAvailable: product.isAvailable,
    location: product.location ?? undefined,
  }
}

export async function FeaturedSection() {
  const result = await serverGet<Product[]>("/api/products?limit=6&sort=rating")
  const apiPizzas = result?.success ? (result.data ?? []) : []
  const pizzas: FeaturedPizza[] =
    apiPizzas.length > 0 ? apiPizzas.map(toCard) : FEATURED_PIZZAS

  return (
    <section
      id="featured"
      aria-labelledby="featured-heading"
      className="bg-background py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <FadeIn className="max-w-xl">
            <p className="text-sm font-medium text-[#E4572E]">
              Customer favourites
            </p>
            <h2
              id="featured-heading"
              className="mt-2 text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
            >
              Featured pizzas
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              The slices PizzaHub customers order again and again — fired to
              order and at your door in about half an hour.
            </p>
          </FadeIn>
          <Link
            href="/menu"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "hidden sm:inline-flex"
            )}
          >
            View full menu
            <ArrowRight aria-hidden />
          </Link>
        </div>

        <div className="mt-8">
          <FeaturedGrid pizzas={pizzas} />
        </div>
      </div>
    </section>
  )
}
