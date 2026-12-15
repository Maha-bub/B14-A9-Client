import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
import { FEATURED_PIZZAS } from "./featured-pizzas"
import { FeaturedGrid } from "./featured-grid"

export function FeaturedSection() {
  return (
    <section
      id="featured"
      aria-labelledby="featured-heading"
      className="bg-background py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-xl">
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
          </div>
          <Link
            href="/#menu"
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
          <FeaturedGrid pizzas={FEATURED_PIZZAS} />
        </div>
      </div>
    </section>
  )
}
