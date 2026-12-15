import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { formatDate, formatMoney, type Order } from "@/lib/api"
import { StatusBadge } from "@/components/dashboard/status-badge"

export function OrderCard({
  order,
  href,
  showCustomer = false,
}: {
  order: Order
  href: string
  showCustomer?: boolean
}) {
  const itemSummary = order.items
    .map((item) => `${item.quantity} × ${item.name}`)
    .join(", ")

  return (
    <Link
      href={href}
      className="block rounded-2xl bg-card p-5 text-card-foreground shadow-sm ring-1 ring-foreground/10 transition-shadow hover:shadow-md sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="font-semibold">
            {order.vendorName}
            <span className="ml-2 text-sm font-normal text-muted-foreground">
              #{order._id.slice(-6).toUpperCase()}
            </span>
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            {formatDate(order.createdAt)}
            {showCustomer && (
              <>
                {" · "}Customer: {order.customerName} ({order.customerEmail})
              </>
            )}
          </p>
        </div>
        <StatusBadge status={order.status} />
      </div>
      <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">
        {itemSummary}
      </p>
      <div className="mt-4 flex items-center justify-between border-t pt-4">
        <p className="text-lg font-semibold">{formatMoney(order.total)}</p>
        <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#E4572E]">
          View order
          <ArrowRight className="size-4" aria-hidden />
        </span>
      </div>
    </Link>
  )
}
