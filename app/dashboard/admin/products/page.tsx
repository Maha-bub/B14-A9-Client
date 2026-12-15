import Link from "next/link"
import { ArrowLeft, ArrowRight, TriangleAlert } from "lucide-react"

import { AdminProductActions } from "@/components/admin/admin-product-actions"
import { StatusBadge } from "@/components/dashboard/status-badge"
import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
import { requireDashboardRole } from "@/lib/dashboard-guard"
import { formatDate, formatMoney, type Product } from "@/lib/api"
import { serverGet } from "@/lib/api-server"

const STATUS_FILTERS = [
  { value: "", label: "All products" },
  { value: "pending", label: "Pending approval" },
  { value: "approved", label: "Approved" },
  { value: "rejected", label: "Rejected" },
] as const

export default async function AdminProductsPage({
  searchParams,
}: {
  searchParams: Promise<{
    status?: string | string[]
    page?: string | string[]
  }>
}) {
  await requireDashboardRole("admin")
  const params = await searchParams
  const status = typeof params.status === "string" ? params.status : ""
  const page = Math.max(
    1,
    Number(typeof params.page === "string" ? params.page : "") || 1
  )

  const query = new URLSearchParams({ page: String(page), limit: "10" })
  if (status) query.set("status", status)

  const result = await serverGet<Product[]>(`/api/admin/products?${query}`)
  const products = result?.success ? (result.data ?? []) : []
  const meta = result?.meta

  function filterHref(value: string): string {
    return value
      ? `/dashboard/admin/products?status=${value}`
      : "/dashboard/admin/products"
  }

  function pageHref(target: number): string {
    const next = new URLSearchParams(query)
    next.set("page", String(target))
    return `/dashboard/admin/products?${next}`
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:py-14">
      <h1 className="text-3xl font-semibold tracking-tight">Products</h1>
      <p className="mt-2 max-w-2xl text-base leading-relaxed text-muted-foreground">
        Review vendor submissions, approve pizzas for the public menu, or reject
        them with a reason the vendor will see.
      </p>

      <div
        className="mt-6 flex flex-wrap gap-2"
        role="group"
        aria-label="Filter products by approval status"
      >
        {STATUS_FILTERS.map((filter) => {
          const active = status === filter.value
          return (
            <Link
              key={filter.value}
              href={filterHref(filter.value)}
              aria-current={active ? "true" : undefined}
              className={cn(
                buttonVariants({
                  size: "sm",
                  variant: active ? "default" : "outline",
                }),
                "rounded-full",
                active &&
                  "bg-[#E4572E] text-white hover:bg-[#C94A26] dark:bg-[#E4572E] dark:hover:bg-[#C94A26]"
              )}
            >
              {filter.label}
            </Link>
          )
        })}
      </div>

      {products.length > 0 ? (
        <>
          <ul className="mt-6 space-y-4">
            {products.map((product) => (
              <li
                key={product._id}
                className="rounded-2xl bg-card p-5 shadow-sm ring-1 ring-foreground/10"
              >
                <div className="flex flex-wrap gap-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={product.image}
                    alt=""
                    className="size-20 shrink-0 rounded-xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-semibold">{product.name}</h2>
                      <StatusBadge status={product.status ?? "pending"} />
                      {product.isAvailable === false && (
                        <span className="rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">
                          Unavailable
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Vendor: {product.vendorName ?? "Unknown"} · Submitted{" "}
                      {formatDate(product.createdAt)} ·{" "}
                      {formatMoney(product.price)}
                    </p>
                    <p className="mt-1.5 line-clamp-2 text-sm text-muted-foreground">
                      {product.description}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground capitalize">
                      {product.categories.join(", ")} · {product.deliveryTime}
                      {product.isVeg ? " · Vegetarian" : ""}
                    </p>
                    {product.status === "rejected" &&
                      product.rejectionReason && (
                        <p className="mt-2 flex items-start gap-1.5 rounded-lg bg-red-600/10 px-3 py-2 text-sm text-red-700 dark:text-red-400">
                          <TriangleAlert
                            className="mt-0.5 size-4 shrink-0"
                            aria-hidden
                          />
                          Rejection reason: {product.rejectionReason}
                        </p>
                      )}
                  </div>
                </div>
                <div className="mt-4 border-t pt-4">
                  <AdminProductActions
                    productId={product._id}
                    productName={product.name}
                    status={product.status ?? "pending"}
                  />
                </div>
              </li>
            ))}
          </ul>

          {meta && meta.totalPages > 1 && (
            <nav
              aria-label="Product pages"
              className="mt-8 flex items-center justify-between gap-3"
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
                Page {meta.page} of {meta.totalPages} · {meta.total} products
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
      ) : (
        <div className="mt-6 rounded-2xl bg-muted/50 px-5 py-12 text-center">
          <h2 className="font-semibold">No products in this view</h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
            {status === "pending"
              ? "The approval queue is clear. New vendor submissions will appear here."
              : "No products match this filter yet."}
          </p>
        </div>
      )}
    </div>
  )
}
