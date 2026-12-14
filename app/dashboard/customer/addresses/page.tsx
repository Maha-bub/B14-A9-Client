import { DashboardPlaceholder } from "@/components/dashboard/dashboard-placeholder"
import { requireDashboardRole } from "@/lib/dashboard-guard"

export default async function CustomerAddressesPage() {
  const user = await requireDashboardRole("customer")

  return (
    <DashboardPlaceholder
      title="Saved addresses"
      description="Manage your delivery addresses so checkout stays fast and one-tap."
      user={user}
      backHref="/dashboard/customer"
    />
  )
}
