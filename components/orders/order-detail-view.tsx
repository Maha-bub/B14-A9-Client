import { formatDate, formatMoney, type Order } from "@/lib/api"
import { StatusBadge } from "@/components/dashboard/status-badge"

export function OrderDetailView({ order }: { order: Order }) {
  return (
    <div className="space-y-6">
      <section
        aria-label="Order summary"
        className="rounded-2xl bg-card p-5 shadow-sm ring-1 ring-foreground/10 sm:p-6"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold">
              Order #{order._id.slice(-6).toUpperCase()}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Placed {formatDate(order.createdAt)} · from {order.vendorName}
            </p>
            <p className="text-sm text-muted-foreground">
              Customer: {order.customerName} ({order.customerEmail}) · Payment:
              cash on delivery
            </p>
          </div>
          <StatusBadge status={order.status} />
        </div>

        <ul className="mt-5 divide-y">
          {order.items.map((item) => (
            <li
              key={item.productId}
              className="flex items-center gap-4 py-3 first:pt-0 last:pb-0"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.image}
                alt=""
                className="size-12 shrink-0 rounded-lg object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="font-medium">{item.name}</p>
                <p className="text-sm text-muted-foreground">
                  {item.quantity} × {formatMoney(item.price)}
                </p>
              </div>
              <p className="font-semibold">{formatMoney(item.lineTotal)}</p>
            </li>
          ))}
        </ul>

        <dl className="mt-5 space-y-1 border-t pt-4 text-sm">
          <div className="flex justify-between text-base">
            <dt className="font-semibold">Total</dt>
            <dd className="font-semibold">{formatMoney(order.total)}</dd>
          </div>
        </dl>
      </section>

      <section
        aria-label="Delivery details"
        className="rounded-2xl bg-card p-5 shadow-sm ring-1 ring-foreground/10 sm:p-6"
      >
        <h2 className="text-lg font-semibold">Delivery</h2>
        <dl className="mt-3 grid gap-x-8 gap-y-3 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-muted-foreground">Name</dt>
            <dd className="mt-0.5 font-medium">{order.delivery.name}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Phone</dt>
            <dd className="mt-0.5 font-medium">{order.delivery.phone}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-muted-foreground">Address</dt>
            <dd className="mt-0.5 font-medium">{order.delivery.address}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Last updated</dt>
            <dd className="mt-0.5 font-medium">
              {formatDate(order.updatedAt)}
            </dd>
          </div>
        </dl>
      </section>
    </div>
  )
}
