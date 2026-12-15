import Link from "next/link"
import { ArrowLeft, ArrowRight } from "lucide-react"

import { RouteToast } from "@/components/auth/route-toast"
import { OrderCard } from "@/components/orders/order-card"
import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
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

export default async function CustomerOrdersPage({
  searchParams,
}: {
  searchParams: Promise<{
    status?: string | string[]
    page?: string | string[]
  }>
}) {
  await requireDashboardRole("customer")
  const params = await searchParams
  const status = typeof params.status === "string" ? params.status : ""
  const page = Math.max(
    1,
    Number(typeof params.page === "string" ? params.page : "") || 1
  )

  const query = new URLSearchParams({ page: String(page), limit: "10" })
  if (status) query.set("status", status)

  const result = await serverGet<Order[]>(`/api/orders/my-orders?${query}`)
  const orders = result?.success ? (result.data ?? []) : []
  const meta = result?.meta

  function filterHref(value: string): string {
    return value
      ? `/dashboard/customer/orders?status=${value}`
      : "/dashboard/customer/orders"
  }

  function pageHref(target: number): string {
    const next = new URLSearchParams(query)
    next.set("page", String(target))
    return `/dashboard/customer/orders?${next}`
  }

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 lg:py-14">
      <RouteToast />
      <h1 className="text-3xl font-semibold tracking-tight">My orders</h1>
      <p className="mt-2 max-w-xl text-base leading-relaxed text-muted-foreground">
        Every order you have placed, newest first. Cancel pending orders any
        time before the vendor accepts them.
      </p>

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
                href={`/dashboard/customer/orders/${order._id}`}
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
      ) : (
        <div className="mt-6 rounded-2xl bg-muted/50 px-5 py-12 text-center">
          <h2 className="font-semibold">No orders here yet</h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
            Orders you place will show up here with vendor status updates.
          </p>
          <Link
            href="/menu"
            className={cn(
              buttonVariants({ size: "lg" }),
              "mt-6 bg-[#E4572E] text-white hover:bg-[#C94A26] dark:bg-[#E4572E] dark:hover:bg-[#C94A26]"
            )}
          >
            Browse pizzas
          </Link>
        </div>
      )}
    </div>
  )
}
