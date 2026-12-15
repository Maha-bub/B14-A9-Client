"use client"

import * as React from "react"
import Link from "next/link"
import { Flame, Plus, Star, Timer } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button, buttonVariants } from "@/components/ui/button"
import { FEATURED_CATEGORIES, type FeaturedPizza } from "./featured-pizzas"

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

function PizzaCard({ pizza }: { pizza: FeaturedPizza }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-card text-card-foreground shadow-sm ring-1 ring-foreground/10 transition-shadow duration-300 hover:shadow-lg">
      <div className="relative aspect-[4/3] overflow-hidden">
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
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg leading-snug font-semibold tracking-tight">
            {pizza.name}
          </h3>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-sm font-medium">
            <Star
              className="size-3.5 fill-[#F2B705] text-[#F2B705]"
              aria-hidden
            />
            {pizza.rating.toFixed(1)}
          </span>
        </div>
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
            {pizza.oldPrice && (
              <span className="text-sm text-muted-foreground line-through">
                ${pizza.oldPrice.toFixed(2)}
              </span>
            )}
          </p>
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
        </div>
      </div>
    </article>
  )
}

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
            <PizzaCard key={pizza.id} pizza={pizza} />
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
