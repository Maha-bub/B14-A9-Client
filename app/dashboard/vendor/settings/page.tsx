import { DashboardPlaceholder } from "@/components/dashboard/dashboard-placeholder"
import { requireDashboardRole } from "@/lib/dashboard-guard"

export default async function VendorSettingsPage() {
  const user = await requireDashboardRole("vendor")

  return (
    <DashboardPlaceholder
      title="Settings"
      description="Store settings, notifications and payout preferences."
      user={user}
      backHref="/dashboard/vendor"
    />
  )
}
