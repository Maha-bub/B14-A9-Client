import Link from "next/link"
import { ArrowRight, CheckCircle2, Clock3, ShoppingBag } from "lucide-react"

import { RouteToast } from "@/components/auth/route-toast"
import { OrderCard } from "@/components/orders/order-card"
import { StatCard } from "@/components/dashboard/stat-card"
import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
import { requireDashboardRole } from "@/lib/dashboard-guard"
import type { Order } from "@/lib/api"
import { serverGet } from "@/lib/api-server"

export default async function CustomerPage() {
  const user = await requireDashboardRole("customer")

  const [allOrders, pendingOrders, completedOrders] = await Promise.all([
    serverGet<Order[]>("/api/orders/my-orders?limit=5"),
    serverGet<Order[]>("/api/orders/my-orders?status=pending&limit=1"),
    serverGet<Order[]>("/api/orders/my-orders?status=completed&limit=1"),
  ])

  const recent = allOrders?.success ? (allOrders.data ?? []) : []

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
      <RouteToast />
      <p className="text-sm font-medium text-[#E4572E]">
        Welcome back, {user.name}
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
        Your customer dashboard
      </h1>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
        Track your orders, reorder your favourites and manage your PizzaHub
        profile.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-3">
        <StatCard
          icon={ShoppingBag}
          label="Total orders"
          value={allOrders?.meta?.total ?? 0}
        />
        <StatCard
          icon={Clock3}
          label="Pending orders"
          value={pendingOrders?.meta?.total ?? 0}
          description="Waiting for the vendor to accept"
        />
        <StatCard
          icon={CheckCircle2}
          label="Completed orders"
          value={completedOrders?.meta?.total ?? 0}
        />
      </div>

      <div className="mt-10 flex flex-wrap items-end justify-between gap-4">
        <h2 className="text-xl font-semibold tracking-tight">Recent orders</h2>
        <Link
          href="/dashboard/customer/orders"
          className={cn(buttonVariants({ variant: "outline" }))}
        >
          View all orders
          <ArrowRight aria-hidden />
        </Link>
      </div>

      {recent.length > 0 ? (
        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          {recent.map((order) => (
            <OrderCard
              key={order._id}
              order={order}
              href={`/dashboard/customer/orders/${order._id}`}
            />
          ))}
        </div>
      ) : (
        <div className="mt-5 rounded-2xl bg-muted/50 px-5 py-12 text-center">
          <h3 className="font-semibold">No orders yet</h3>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
            When you place an order it will appear here with live status updates
            from the vendor.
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
