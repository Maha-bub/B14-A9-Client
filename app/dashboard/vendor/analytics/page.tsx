import { DashboardPlaceholder } from "@/components/dashboard/dashboard-placeholder"
import { requireDashboardRole } from "@/lib/dashboard-guard"

export default async function VendorAnalyticsPage() {
  const user = await requireDashboardRole("vendor")

  return (
    <DashboardPlaceholder
      title="Analytics"
      description="Sales, best sellers and customer ratings over time."
      user={user}
      backHref="/dashboard/vendor"
    />
  )
}
