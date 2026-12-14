import { DashboardPlaceholder } from "@/components/dashboard/dashboard-placeholder"
import { requireDashboardRole } from "@/lib/dashboard-guard"

export default async function VendorOrdersPage() {
  const user = await requireDashboardRole("vendor")

  return (
    <DashboardPlaceholder
      title="Orders"
      description="Incoming orders to confirm, prepare and hand off for delivery."
      user={user}
      backHref="/dashboard/vendor"
    />
  )
}
