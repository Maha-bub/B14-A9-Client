import { DashboardPlaceholder } from "@/components/dashboard/dashboard-placeholder"
import { requireDashboardRole } from "@/lib/dashboard-guard"

export default async function CustomerOrdersPage() {
  const user = await requireDashboardRole("customer")

  return (
    <DashboardPlaceholder
      title="My orders"
      description="Track live orders, browse your order history and reorder your favourites in one tap."
      user={user}
      backHref="/dashboard/customer"
    />
  )
}
