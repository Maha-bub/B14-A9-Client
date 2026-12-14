import { DashboardPlaceholder } from "@/components/dashboard/dashboard-placeholder"
import { requireDashboardRole } from "@/lib/dashboard-guard"

export default async function AdminUsersPage() {
  const user = await requireDashboardRole("admin")

  return (
    <DashboardPlaceholder
      title="Users"
      description="Manage customer, vendor and admin accounts and their roles."
      user={user}
      backHref="/dashboard/admin"
    />
  )
}
