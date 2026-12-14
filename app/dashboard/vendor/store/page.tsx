import { DashboardPlaceholder } from "@/components/dashboard/dashboard-placeholder"
import { requireDashboardRole } from "@/lib/dashboard-guard"

export default async function VendorStorePage() {
  const user = await requireDashboardRole("vendor")

  return (
    <DashboardPlaceholder
      title="My store"
      description="Your storefront details, opening hours and delivery areas, all in one place."
      user={user}
      backHref="/dashboard/vendor"
    />
  )
}
