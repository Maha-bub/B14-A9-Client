import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"

import { AdminOrderCancel } from "@/components/admin/admin-order-cancel"
import { OrderDetailView } from "@/components/orders/order-detail-view"
import { requireDashboardRole } from "@/lib/dashboard-guard"
import type { Order } from "@/lib/api"
import { serverGet } from "@/lib/api-server"

export default async function AdminOrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  await requireDashboardRole("admin")
  const { id } = await params

  const result = await serverGet<Order>(`/api/orders/${id}`)
  if (!result) {
    throw new Error("PizzaHub server is unreachable")
  }
  if (!result.success || !result.data) {
    notFound()
  }
  const order = result.data

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 lg:py-14">
      <Link
        href="/dashboard/admin/orders"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Back to all orders
      </Link>

      <h1 className="mt-4 text-3xl font-semibold tracking-tight">
        Order details
      </h1>

      <div className="mt-6">
        <OrderDetailView order={order} />
      </div>

      {(order.status === "pending" || order.status === "accepted") && (
        <div className="mt-6 rounded-2xl bg-card p-5 shadow-sm ring-1 ring-foreground/10 sm:p-6">
          <h2 className="font-semibold">Admin moderation</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Status is normally managed by the customer and vendor. As an admin
            you can cancel exceptional orders on their behalf.
          </p>
          <div className="mt-4">
            <AdminOrderCancel orderId={order._id} />
          </div>
        </div>
      )}
    </div>
  )
}
