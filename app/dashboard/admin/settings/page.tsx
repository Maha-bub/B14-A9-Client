import { DashboardPlaceholder } from "@/components/dashboard/dashboard-placeholder"
import { requireDashboardRole } from "@/lib/dashboard-guard"

export default async function AdminSettingsPage() {
  const user = await requireDashboardRole("admin")

  return (
    <DashboardPlaceholder
      title="Settings"
      description="Marketplace configuration and platform preferences."
      user={user}
      backHref="/dashboard/admin"
    />
  )
}
