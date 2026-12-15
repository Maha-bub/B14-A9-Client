import Link from "next/link"
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  RotateCcw,
  Search,
  TriangleAlert,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { PizzaCard } from "@/components/products/pizza-card"
import { FEATURED_CATEGORIES } from "@/components/home/featured-pizzas"
import type { Product } from "@/lib/api"
import { serverGet } from "@/lib/api-server"

type MenuSearchParams = {
  category?: string | string[]
  search?: string | string[]
  location?: string | string[]
  sort?: string | string[]
  minPrice?: string | string[]
  maxPrice?: string | string[]
  page?: string | string[]
}

function first(value: string | string[] | undefined): string {
  return typeof value === "string" ? value : ""
}

const SORT_OPTIONS = [
  { value: "", label: "Featured" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "newest", label: "Newest" },
  { value: "rating", label: "Top rated" },
] as const

const selectClassName =
  "h-10 w-full rounded-md border border-input bg-background px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]"

export default async function MenuPage({
  searchParams,
}: {
  searchParams: Promise<MenuSearchParams>
}) {
  const params = await searchParams
  const category = first(params.category)
  const search = first(params.search)
  const location = first(params.location)
  const sort = first(params.sort)
  const minPrice = first(params.minPrice)
  const maxPrice = first(params.maxPrice)
  const page = Math.max(1, Number(first(params.page)) || 1)

  const query = new URLSearchParams({ page: String(page), limit: "12" })
  if (category && category !== "all") query.set("category", category)
  if (search) query.set("search", search)
  if (location) query.set("location", location)
  if (sort) query.set("sort", sort)
  if (minPrice) query.set("minPrice", minPrice)
  if (maxPrice) query.set("maxPrice", maxPrice)

  const result = await serverGet<Product[]>(`/api/products?${query}`)
  const products = result?.success ? (result.data ?? []) : []
  const meta = result?.meta
  // null = backend unreachable (fetch failed); distinct from "no matches".
  const loadFailed = result === null

  function pageHref(targetPage: number): string {
    const next = new URLSearchParams(query)
    next.set("page", String(targetPage))
    return `/menu?${next}`
  }

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
      <div className="max-w-xl">
        <p className="text-sm font-medium text-[#E4572E]">PizzaHub menu</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          Browse pizzas
        </h1>
        <p className="mt-3 text-base leading-relaxed text-muted-foreground">
          Every pizza below is approved by PizzaHub and ready to order from its
          vendor.
        </p>
      </div>

      <form
        method="get"
        action="/menu"
        className="mt-8 grid gap-4 rounded-2xl bg-card p-4 shadow-sm ring-1 ring-foreground/10 sm:p-5 lg:grid-cols-[1.3fr_1fr_1fr_1fr_auto_auto]"
      >
        <div className="space-y-2">
          <Label htmlFor="search">Search by name</Label>
          <div className="relative">
            <Search
              aria-hidden
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              id="search"
              name="search"
              type="search"
              placeholder="Pepperoni, margherita…"
              defaultValue={search}
              className="h-10 pl-9"
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="location">Location</Label>
          <div className="relative">
            <MapPin
              aria-hidden
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              id="location"
              name="location"
              type="text"
              placeholder="e.g. Banani, Dhaka"
              defaultValue={location}
              className="h-10 pl-9"
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="category">Category</Label>
          <select
            id="category"
            name="category"
            defaultValue={category || "all"}
            className={selectClassName}
          >
            {FEATURED_CATEGORIES.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="sort">Sort by</Label>
          <select
            id="sort"
            name="sort"
            defaultValue={sort}
            className={selectClassName}
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="minPrice">Min price</Label>
          <Input
            id="minPrice"
            name="minPrice"
            type="number"
            min="0"
            step="0.01"
            placeholder="0"
            defaultValue={minPrice}
            className="h-10"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="maxPrice">Max price</Label>
          <Input
            id="maxPrice"
            name="maxPrice"
            type="number"
            min="0"
            step="0.01"
            placeholder="Any"
            defaultValue={maxPrice}
            className="h-10"
          />
        </div>
        <div className="flex flex-wrap items-end gap-2 lg:col-span-6">
          <button
            type="submit"
            className={cn(
              buttonVariants({ size: "lg" }),
              "bg-[#E4572E] text-white hover:bg-[#C94A26] dark:bg-[#E4572E] dark:hover:bg-[#C94A26]"
            )}
          >
            Apply filters
          </button>
          <Link
            href="/menu"
            className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
          >
            Clear all
          </Link>
        </div>
      </form>

      {products.length > 0 ? (
        <>
          <p className="mt-8 text-sm text-muted-foreground" role="status">
            {meta?.total ?? products.length} pizza
            {(meta?.total ?? products.length) === 1 ? "" : "s"} found
          </p>
          <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {products.map((product) => (
              <PizzaCard
                key={product._id}
                pizza={{
                  id: product._id,
                  name: product.name,
                  description: product.description,
                  image: product.image,
                  price: product.price,
                  oldPrice: product.oldPrice,
                  rating: product.rating,
                  reviews: product.reviews,
                  deliveryTime: product.deliveryTime,
                  isVeg: product.isVeg,
                  badge: product.badge,
                  categories: product.categories,
                  vendorName: product.vendorName,
                  isAvailable: product.isAvailable,
                  location: product.location,
                }}
              />
            ))}
          </div>

          {meta && meta.totalPages > 1 && (
            <nav
              aria-label="Menu pages"
              className="mt-10 flex items-center justify-between gap-3"
            >
              {page > 1 ? (
                <Link
                  href={pageHref(page - 1)}
                  className={cn(buttonVariants({ variant: "outline" }))}
                >
                  <ArrowLeft aria-hidden />
                  Previous
                </Link>
              ) : (
                <span />
              )}
              <span className="text-sm text-muted-foreground">
                Page {meta.page} of {meta.totalPages}
              </span>
              {page < meta.totalPages ? (
                <Link
                  href={pageHref(page + 1)}
                  className={cn(buttonVariants({ variant: "outline" }))}
                >
                  Next
                  <ArrowRight aria-hidden />
                </Link>
              ) : (
                <span />
              )}
            </nav>
          )}
        </>
      ) : loadFailed ? (
        <div
          className="mt-8 rounded-2xl bg-red-600/5 px-5 py-14 text-center ring-1 ring-red-600/20"
          role="alert"
        >
          <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-red-600/10 text-red-600 dark:text-red-400">
            <TriangleAlert className="size-6" aria-hidden />
          </span>
          <h2 className="mt-4 text-lg font-semibold">
            Couldn&apos;t load the menu
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
            The PizzaHub server appears to be unreachable right now. Please try
            again in a moment.
          </p>
          <Link
            href="/menu"
            className={cn(
              buttonVariants({ size: "lg" }),
              "mt-6 bg-[#E4572E] text-white hover:bg-[#C94A26] dark:bg-[#E4572E] dark:hover:bg-[#C94A26]"
            )}
          >
            <RotateCcw aria-hidden />
            Try again
          </Link>
        </div>
      ) : (
        <div className="mt-8 rounded-2xl bg-muted/50 px-5 py-14 text-center">
          <h2 className="text-lg font-semibold">
            No pizzas match your filters
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
            Try a different search or category — or check back soon while
            vendors fire up their ovens.
          </p>
          <Link
            href="/menu"
            className={cn(buttonVariants({ variant: "outline" }), "mt-5")}
          >
            Clear filters
          </Link>
        </div>
      )}
    </main>
  )
}
