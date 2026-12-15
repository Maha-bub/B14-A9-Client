import Link from "next/link"
import {
  ArrowRight,
  CheckCircle2,
  Crown,
  Package,
  Pizza,
  Timer,
} from "lucide-react"

import { OrderCard } from "@/components/orders/order-card"
import { StatCard } from "@/components/dashboard/stat-card"
import { StatusBadge } from "@/components/dashboard/status-badge"
import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
import { requireDashboardRole } from "@/lib/dashboard-guard"
import {
  formatMoney,
  type CurrentUser,
  type Order,
  type Product,
} from "@/lib/api"
import { serverGet } from "@/lib/api-server"

export default async function VendorPage() {
  const user = await requireDashboardRole("vendor")

  const [me, allProducts, pendingProducts, incoming, completed] =
    await Promise.all([
      serverGet<CurrentUser>("/api/auth/me"),
      serverGet<Product[]>("/api/products/mine?limit=5"),
      serverGet<Product[]>("/api/products/mine?status=pending&limit=1"),
      serverGet<Order[]>("/api/orders/vendor?status=pending&limit=5"),
      serverGet<Order[]>("/api/orders/vendor?status=completed&limit=100"),
    ])

  const isPremium = me?.success ? me.data?.isPremium === true : false
  const recentProducts = allProducts?.success ? (allProducts.data ?? []) : []
  const incomingOrders = incoming?.success ? (incoming.data ?? []) : []
  const completedOrders = completed?.success ? (completed.data ?? []) : []
  const revenue = completedOrders.reduce((sum, order) => sum + order.total, 0)

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
      <p className="text-sm font-medium text-[#E4572E]">
        Welcome back, {user.name}
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
        Your vendor dashboard
      </h1>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
        Run your PizzaHub storefront — menus, incoming orders and sales at a
        glance.
      </p>

      {!isPremium && (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#211510] px-5 py-4 text-white">
          <p className="flex items-center gap-2 text-sm font-medium">
            <Crown className="size-4 text-[#F2B705]" aria-hidden />
            Go Premium to unlock lifetime vendor perks for your store.
          </p>
          <Link
            href="/dashboard/vendor/premium"
            className={cn(
              buttonVariants({ size: "sm" }),
              "bg-[#E4572E] text-white hover:bg-[#C94A26] dark:bg-[#E4572E] dark:hover:bg-[#C94A26]"
            )}
          >
            View Premium
            <ArrowRight aria-hidden />
          </Link>
        </div>
      )}

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          icon={Pizza}
          label="Total products"
          value={allProducts?.meta?.total ?? 0}
        />
        <StatCard
          icon={Timer}
          label="Pending approval"
          value={pendingProducts?.meta?.total ?? 0}
          description="Waiting for an admin review"
        />
        <StatCard
          icon={Package}
          label="Incoming orders"
          value={incoming?.meta?.total ?? 0}
          description="New orders needing attention"
        />
        <StatCard
          icon={CheckCircle2}
          label="Completed revenue"
          value={formatMoney(revenue)}
          description={
            completedOrders.length >= 100
              ? "Based on the latest 100 completed orders"
              : "From completed orders"
          }
        />
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-2">
        <section aria-labelledby="incoming-heading">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2
              id="incoming-heading"
              className="text-xl font-semibold tracking-tight"
            >
              Incoming orders
            </h2>
            <Link
              href="/dashboard/vendor/orders"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#E4572E] hover:underline"
            >
              All orders
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
          {incomingOrders.length > 0 ? (
            <div className="mt-4 grid gap-4">
              {incomingOrders.map((order) => (
                <OrderCard
                  key={order._id}
                  order={order}
                  href={`/dashboard/vendor/orders/${order._id}`}
                  showCustomer
                />
              ))}
            </div>
          ) : (
            <p className="mt-4 rounded-2xl bg-muted/50 px-5 py-10 text-center text-sm text-muted-foreground">
              No pending orders right now. New orders will appear here.
            </p>
          )}
        </section>

        <section aria-labelledby="products-heading">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2
              id="products-heading"
              className="text-xl font-semibold tracking-tight"
            >
              Latest products
            </h2>
            <Link
              href="/dashboard/vendor/products"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#E4572E] hover:underline"
            >
              Manage products
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
          {recentProducts.length > 0 ? (
            <ul className="mt-4 divide-y rounded-2xl bg-card shadow-sm ring-1 ring-foreground/10">
              {recentProducts.slice(0, 5).map((product) => (
                <li
                  key={product._id}
                  className="flex items-center gap-3 px-4 py-3"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={product.image}
                    alt=""
                    className="size-11 shrink-0 rounded-lg object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">
                      {product.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {formatMoney(product.price)}
                    </p>
                  </div>
                  <StatusBadge status={product.status ?? "pending"} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 rounded-2xl bg-muted/50 px-5 py-10 text-center text-sm text-muted-foreground">
              You have not added any pizzas yet.
            </p>
          )}
        </section>
      </div>
    </div>
  )
}
