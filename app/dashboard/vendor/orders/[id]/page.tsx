import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"

import { OrderActions } from "@/components/orders/order-actions"
import { OrderDetailView } from "@/components/orders/order-detail-view"
import { requireDashboardRole } from "@/lib/dashboard-guard"
import type { Order } from "@/lib/api"
import { serverGet } from "@/lib/api-server"

export default async function VendorOrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  await requireDashboardRole("vendor")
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
        href="/dashboard/vendor/orders"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Back to incoming orders
      </Link>

      <h1 className="mt-4 text-3xl font-semibold tracking-tight">
        Order details
      </h1>

      <div className="mt-6">
        <OrderDetailView order={order} />
      </div>

      <div className="mt-6 rounded-2xl bg-card p-5 shadow-sm ring-1 ring-foreground/10 sm:p-6">
        <h2 className="font-semibold">Fulfilment</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {order.status === "pending" &&
            "Accept this order to start preparing it, or reject it if you cannot fulfil it."}
          {order.status === "accepted" &&
            "This order is accepted. Mark it completed once it is handed off for delivery."}
          {order.status === "completed" &&
            "This order is completed. Thank you for serving PizzaHub customers."}
          {order.status === "cancelled" && "This order was cancelled."}
        </p>
        <div className="mt-4">
          <OrderActions
            orderId={order._id}
            status={order.status}
            viewer="vendor"
          />
        </div>
      </div>
    </div>
  )
}
