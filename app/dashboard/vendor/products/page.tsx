import { DashboardPlaceholder } from "@/components/dashboard/dashboard-placeholder"
import { requireDashboardRole } from "@/lib/dashboard-guard"

export default async function VendorProductsPage() {
  const user = await requireDashboardRole("vendor")

  return (
    <DashboardPlaceholder
      title="Products"
      description="Your menu items, prices and availability — manage them from here."
      user={user}
      backHref="/dashboard/vendor"
    />
  )
}
