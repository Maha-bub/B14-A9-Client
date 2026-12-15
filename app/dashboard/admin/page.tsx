import Link from "next/link"
import {
  ArrowRight,
  CheckCircle2,
  CircleDollarSign,
  Package,
  Pizza,
  ShieldCheck,
  Timer,
  Users,
} from "lucide-react"

import { OrderCard } from "@/components/orders/order-card"
import { StatCard } from "@/components/dashboard/stat-card"
import { StatusBadge } from "@/components/dashboard/status-badge"
import { requireDashboardRole } from "@/lib/dashboard-guard"
import {
  formatMoney,
  type Order,
  type PlatformStats,
  type Product,
} from "@/lib/api"
import { serverGet } from "@/lib/api-server"

export default async function AdminPage() {
  const user = await requireDashboardRole("admin")

  const [stats, pendingProducts, recentOrders, completedOrders] =
    await Promise.all([
      serverGet<PlatformStats>("/api/admin/stats"),
      serverGet<Product[]>("/api/admin/products?status=pending&limit=5"),
      serverGet<Order[]>("/api/admin/orders?limit=5"),
      serverGet<Order[]>("/api/admin/orders?status=completed&limit=100"),
    ])

  const data = stats?.success ? stats.data : null
  const pending = pendingProducts?.success ? (pendingProducts.data ?? []) : []
  const recent = recentOrders?.success ? (recentOrders.data ?? []) : []
  const completed = completedOrders?.success ? (completedOrders.data ?? []) : []
  const revenue = completed.reduce((sum, order) => sum + order.total, 0)

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
      <p className="text-sm font-medium text-[#E4572E]">
        Platform control · signed in as {user.email}
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
        Admin dashboard
      </h1>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
        Marketplace overview — customers, vendors, product approvals and orders
        in one place.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          icon={Users}
          label="Total users"
          value={data?.users.total ?? 0}
          description={
            data
              ? `${data.users.customers} customers · ${data.users.vendors} vendors · ${data.users.admins} admins`
              : undefined
          }
        />
        <StatCard
          icon={Timer}
          label="Pending products"
          value={data?.products.pending ?? 0}
          description="Waiting for approval"
        />
        <StatCard
          icon={Package}
          label="Total orders"
          value={data?.orders.total ?? 0}
          description={
            data
              ? `${data.orders.pending} pending · ${data.orders.completed} completed`
              : undefined
          }
        />
        <StatCard
          icon={CircleDollarSign}
          label="Completed revenue"
          value={formatMoney(revenue)}
          description="From completed orders"
        />
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-3">
        <StatCard
          icon={Pizza}
          label="Approved products"
          value={data?.products.approved ?? 0}
          description={`${data?.products.rejected ?? 0} rejected`}
        />
        <StatCard
          icon={CheckCircle2}
          label="Completed orders"
          value={data?.orders.completed ?? 0}
          description={`${data?.orders.cancelled ?? 0} cancelled`}
        />
        <StatCard
          icon={ShieldCheck}
          label="Admins"
          value={data?.users.admins ?? 0}
          description="Accounts with platform access"
        />
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-2">
        <section aria-labelledby="pending-heading">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2
              id="pending-heading"
              className="text-xl font-semibold tracking-tight"
            >
              Products awaiting approval
            </h2>
            <Link
              href="/dashboard/admin/products?status=pending"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#E4572E] hover:underline"
            >
              Review queue
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
          {pending.length > 0 ? (
            <ul className="mt-4 divide-y rounded-2xl bg-card shadow-sm ring-1 ring-foreground/10">
              {pending.map((product) => (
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
                    <p className="truncate text-xs text-muted-foreground">
                      {product.vendorName ?? "Unknown vendor"} ·{" "}
                      {formatMoney(product.price)}
                    </p>
                  </div>
                  <StatusBadge status={product.status ?? "pending"} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 rounded-2xl bg-muted/50 px-5 py-10 text-center text-sm text-muted-foreground">
              Approval queue is clear. New vendor pizzas will appear here.
            </p>
          )}
        </section>

        <section aria-labelledby="recent-orders-heading">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2
              id="recent-orders-heading"
              className="text-xl font-semibold tracking-tight"
            >
              Recent orders
            </h2>
            <Link
              href="/dashboard/admin/orders"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#E4572E] hover:underline"
            >
              All orders
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
          {recent.length > 0 ? (
            <div className="mt-4 grid gap-4">
              {recent.slice(0, 3).map((order) => (
                <OrderCard
                  key={order._id}
                  order={order}
                  href={`/dashboard/admin/orders/${order._id}`}
                  showCustomer
                />
              ))}
            </div>
          ) : (
            <p className="mt-4 rounded-2xl bg-muted/50 px-5 py-10 text-center text-sm text-muted-foreground">
              No orders have been placed yet.
            </p>
          )}
        </section>
      </div>
    </div>
  )
}
