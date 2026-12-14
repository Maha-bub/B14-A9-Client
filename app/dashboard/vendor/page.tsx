import { Package, Store, TrendingUp } from "lucide-react"

import { DashboardOverview } from "@/components/dashboard/dashboard-overview"
import { requireDashboardRole } from "@/lib/dashboard-guard"

export default async function VendorPage() {
  const user = await requireDashboardRole("vendor")

  return (
    <DashboardOverview
      title="Your vendor dashboard"
      description="Run your PizzaHub storefront — menus, incoming orders and sales at a glance."
      user={user}
      cards={[
        {
          icon: Store,
          label: "My store",
          description: "Storefront details, opening hours and delivery areas.",
        },
        {
          icon: Package,
          label: "Orders",
          description: "Incoming orders to confirm, prepare and hand off.",
        },
        {
          icon: TrendingUp,
          label: "Analytics",
          description: "Sales, best sellers and customer ratings over time.",
        },
      ]}
    />
  )
}
