import { LayoutDashboard, Settings, Users } from "lucide-react"

import { DashboardOverview } from "@/components/dashboard/dashboard-overview"
import { requireDashboardRole } from "@/lib/dashboard-guard"

export default async function AdminPage() {
  const user = await requireDashboardRole("admin")

  return (
    <DashboardOverview
      title="Admin dashboard"
      description="Marketplace overview — customers, vendors and platform settings in one place."
      user={user}
      cards={[
        {
          icon: LayoutDashboard,
          label: "Overview",
          description:
            "Platform-wide orders, revenue and activity at a glance.",
        },
        {
          icon: Users,
          label: "Users",
          description: "Manage customer, vendor and admin accounts and roles.",
        },
        {
          icon: Settings,
          label: "Settings",
          description: "Marketplace configuration and platform preferences.",
        },
      ]}
    />
  )
}
