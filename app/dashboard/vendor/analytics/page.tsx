import {
  CheckCircle2,
  CircleDollarSign,
  Package,
  Pizza,
  TrendingUp,
  XCircle,
} from "lucide-react"

import { StatCard } from "@/components/dashboard/stat-card"
import { StatusBadge } from "@/components/dashboard/status-badge"
import { requireDashboardRole } from "@/lib/dashboard-guard"
import { formatMoney, type Order, type Product } from "@/lib/api"
import { serverGet } from "@/lib/api-server"

export default async function VendorAnalyticsPage() {
  await requireDashboardRole("vendor")

  const [ordersResult, productsResult] = await Promise.all([
    serverGet<Order[]>("/api/orders/vendor?limit=100"),
    serverGet<Product[]>("/api/products/mine?limit=100"),
  ])

  const orders = ordersResult?.success ? (ordersResult.data ?? []) : []
  const products = productsResult?.success ? (productsResult.data ?? []) : []

  const completed = orders.filter((order) => order.status === "completed")
  const cancelled = orders.filter((order) => order.status === "cancelled")
  const revenue = completed.reduce((sum, order) => sum + order.total, 0)
  const averageOrder = completed.length > 0 ? revenue / completed.length : 0
  const completionRate =
    orders.length > 0 ? Math.round((completed.length / orders.length) * 100) : 0

  const itemCounts = new Map<string, number>()
  for (const order of orders) {
    for (const item of order.items) {
      itemCounts.set(
        item.name,
        (itemCounts.get(item.name) ?? 0) + item.quantity
      )
    }
  }
  const topItems = [...itemCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)

  const approved = products.filter((p) => p.status === "approved").length
  const pending = products.filter((p) => p.status === "pending").length
  const rejected = products.filter((p) => p.status === "rejected").length

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:py-14">
      <h1 className="text-3xl font-semibold tracking-tight">Analytics</h1>
      <p className="mt-2 max-w-xl text-base leading-relaxed text-muted-foreground">
        Sales performance derived from your actual PizzaHub orders and menu.
        Figures cover your latest 100 orders.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          icon={CircleDollarSign}
          label="Completed revenue"
          value={formatMoney(revenue)}
          description={`${completed.length} completed orders`}
        />
        <StatCard
          icon={TrendingUp}
          label="Average completed order"
          value={formatMoney(averageOrder)}
        />
        <StatCard
          icon={Package}
          label="Total orders"
          value={ordersResult?.meta?.total ?? orders.length}
          description={`${completionRate}% completed`}
        />
        <StatCard
          icon={CheckCircle2}
          label="Completed orders"
          value={completed.length}
        />
        <StatCard
          icon={XCircle}
          label="Cancelled orders"
          value={cancelled.length}
        />
        <StatCard
          icon={Pizza}
          label="Menu items"
          value={products.length}
          description={`${approved} approved · ${pending} pending · ${rejected} rejected`}
        />
      </div>

      <section
        aria-labelledby="top-items-heading"
        className="mt-10 rounded-2xl bg-card p-5 shadow-sm ring-1 ring-foreground/10 sm:p-6"
      >
        <h2 id="top-items-heading" className="text-lg font-semibold">
          Best sellers by quantity
        </h2>
        {topItems.length > 0 ? (
          <ul className="mt-4 divide-y">
            {topItems.map(([name, quantity]) => (
              <li
                key={name}
                className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
              >
                <span className="font-medium">{name}</span>
                <span className="text-sm text-muted-foreground">
                  {quantity} ordered
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-sm text-muted-foreground">
            Order data will appear here once customers buy your pizzas.
          </p>
        )}
        <div className="mt-5 flex flex-wrap gap-2 border-t pt-4">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            Menu status:
          </span>
          <StatusBadge status="approved" />
          <span className="text-xs font-medium text-muted-foreground">
            {approved} approved
          </span>
          <StatusBadge status="pending" />
          <span className="text-xs font-medium text-muted-foreground">
            {pending} pending
          </span>
          <StatusBadge status="rejected" />
          <span className="text-xs font-medium text-muted-foreground">
            {rejected} rejected
          </span>
        </div>
      </section>
    </div>
  )
}
