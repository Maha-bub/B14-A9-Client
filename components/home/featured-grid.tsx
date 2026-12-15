"use client"

import * as React from "react"
import { Flame } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { PizzaCard } from "@/components/products/pizza-card"
import { FEATURED_CATEGORIES, type FeaturedPizza } from "./featured-pizzas"
import { FadeIn } from "./motion-helpers"

export function FeaturedGrid({ pizzas }: { pizzas: FeaturedPizza[] }) {
  const [category, setCategory] = React.useState<string>("all")

  const visible =
    category === "all"
      ? pizzas
      : pizzas.filter((pizza) => pizza.categories.includes(category))

  return (
    <div>
      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Filter featured pizzas by category"
      >
        {FEATURED_CATEGORIES.map((item) => {
          const isActive = category === item.value
          return (
            <Button
              key={item.value}
              type="button"
              size="sm"
              variant={isActive ? "default" : "outline"}
              aria-pressed={isActive}
              onClick={() => setCategory(item.value)}
              className={cn(
                "h-9 rounded-full px-4",
                isActive &&
                  "bg-[#E4572E] text-white hover:bg-[#C94A26] dark:bg-[#E4572E] dark:hover:bg-[#C94A26]"
              )}
            >
              {item.value === "spicy" && (
                <Flame className="size-3.5" aria-hidden />
              )}
              {item.label}
            </Button>
          )
        })}
      </div>

      {visible.length > 0 ? (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {visible.map((pizza) => (
            <FadeIn key={pizza.id}>
              <PizzaCard pizza={pizza} />
            </FadeIn>
          ))}
        </div>
      ) : (
        <p className="mt-8 rounded-2xl bg-muted/50 px-5 py-10 text-center text-sm text-muted-foreground">
          No pizzas in this category yet — check back soon.
        </p>
      )}
    </div>
  )
}
