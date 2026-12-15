import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"

import { OrderActions } from "@/components/orders/order-actions"
import { OrderDetailView } from "@/components/orders/order-detail-view"
import { requireDashboardRole } from "@/lib/dashboard-guard"
import type { Order } from "@/lib/api"
import { serverGet } from "@/lib/api-server"

export default async function CustomerOrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  await requireDashboardRole("customer")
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
        href="/dashboard/customer/orders"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Back to my orders
      </Link>

      <h1 className="mt-4 text-3xl font-semibold tracking-tight">
        Order details
      </h1>

      <div className="mt-6">
        <OrderDetailView order={order} />
      </div>

      <div className="mt-6 rounded-2xl bg-card p-5 shadow-sm ring-1 ring-foreground/10 sm:p-6">
        <h2 className="font-semibold">Order actions</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {order.status === "pending"
            ? "This order is still pending. You can cancel it before the vendor accepts."
            : "This order can no longer be changed from your account."}
        </p>
        <div className="mt-4">
          <OrderActions
            orderId={order._id}
            status={order.status}
            viewer="customer"
          />
        </div>
      </div>
    </div>
  )
}
