import Link from "next/link"
import { ArrowLeft, ArrowRight, Search } from "lucide-react"

import { OrderCard } from "@/components/orders/order-card"
import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { requireDashboardRole } from "@/lib/dashboard-guard"
import type { Order } from "@/lib/api"
import { serverGet } from "@/lib/api-server"

const STATUS_FILTERS = [
  { value: "", label: "All orders" },
  { value: "pending", label: "Pending" },
  { value: "accepted", label: "Accepted" },
  { value: "completed", label: "Completed" },
  { value: "cancelled", label: "Cancelled" },
] as const

export default async function AdminOrdersPage({
  searchParams,
}: {
  searchParams: Promise<{
    status?: string | string[]
    search?: string | string[]
    page?: string | string[]
  }>
}) {
  await requireDashboardRole("admin")
  const params = await searchParams
  const status = typeof params.status === "string" ? params.status : ""
  const search = typeof params.search === "string" ? params.search : ""
  const page = Math.max(
    1,
    Number(typeof params.page === "string" ? params.page : "") || 1
  )

  const query = new URLSearchParams({ page: String(page), limit: "10" })
  if (status) query.set("status", status)
  if (search) query.set("search", search)

  const result = await serverGet<Order[]>(`/api/admin/orders?${query}`)
  const orders = result?.success ? (result.data ?? []) : []
  const meta = result?.meta

  function filterHref(value: string): string {
    const next = new URLSearchParams()
    if (value) next.set("status", value)
    if (search) next.set("search", search)
    const qs = next.toString()
    return qs ? `/dashboard/admin/orders?${qs}` : "/dashboard/admin/orders"
  }

  function pageHref(target: number): string {
    const next = new URLSearchParams(query)
    next.set("page", String(target))
    return `/dashboard/admin/orders?${next}`
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:py-14">
      <h1 className="text-3xl font-semibold tracking-tight">Orders</h1>
      <p className="mt-2 max-w-2xl text-base leading-relaxed text-muted-foreground">
        Every order on PizzaHub. Search by customer or vendor, filter by status,
        and open an order to review its details.
      </p>

      <form
        method="get"
        action="/dashboard/admin/orders"
        className="mt-8 flex flex-wrap items-end gap-3 rounded-2xl bg-card p-4 shadow-sm ring-1 ring-foreground/10 sm:p-5"
      >
        <div className="min-w-56 flex-1 space-y-2">
          <Label htmlFor="order-search">Search customer or vendor</Label>
          <div className="relative">
            <Search
              aria-hidden
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              id="order-search"
              name="search"
              type="search"
              defaultValue={search}
              placeholder="Name or email…"
              className="h-10 pl-9"
            />
          </div>
        </div>
        {status && <input type="hidden" name="status" value={status} />}
        <button
          type="submit"
          className={cn(
            buttonVariants({ size: "lg" }),
            "h-11 bg-[#E4572E] text-white hover:bg-[#C94A26] dark:bg-[#E4572E] dark:hover:bg-[#C94A26]"
          )}
        >
          Search
        </button>
      </form>

      <div
        className="mt-6 flex flex-wrap gap-2"
        role="group"
        aria-label="Filter orders by status"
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

      {orders.length > 0 ? (
        <>
          <div className="mt-6 grid gap-4">
            {orders.map((order) => (
              <OrderCard
                key={order._id}
                order={order}
                href={`/dashboard/admin/orders/${order._id}`}
                showCustomer
              />
            ))}
          </div>
          {meta && meta.totalPages > 1 && (
            <nav
              aria-label="Order pages"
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
                Page {meta.page} of {meta.totalPages} · {meta.total} orders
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
          <h2 className="font-semibold">No orders match</h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
            Try a different search or status filter.
          </p>
        </div>
      )}
    </div>
  )
}
