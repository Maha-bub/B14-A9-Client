import { DashboardPlaceholder } from "@/components/dashboard/dashboard-placeholder"
import { requireDashboardRole } from "@/lib/dashboard-guard"

export default async function AdminOrdersPage() {
  const user = await requireDashboardRole("admin")

  return (
    <DashboardPlaceholder
      title="Orders"
      description="A marketplace-wide view of orders across every storefront."
      user={user}
      backHref="/dashboard/admin"
    />
  )
}
