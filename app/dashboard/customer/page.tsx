import { MapPin, ShoppingBag, UserRound } from "lucide-react"

import { DashboardOverview } from "@/components/dashboard/dashboard-overview"
import { requireDashboardRole } from "@/lib/dashboard-guard"

export default async function CustomerPage() {
  const user = await requireDashboardRole("customer")

  return (
    <DashboardOverview
      title="Your customer dashboard"
      description="Track your orders, reorder your favourites and manage your PizzaHub profile."
      user={user}
      cards={[
        {
          icon: ShoppingBag,
          label: "My orders",
          description:
            "Live order tracking, order history and one-tap reordering.",
        },
        {
          icon: UserRound,
          label: "Profile settings",
          description:
            "Your name, contact details and notification preferences.",
        },
        {
          icon: MapPin,
          label: "Saved addresses",
          description: "Delivery addresses for faster checkout.",
        },
      ]}
    />
  )
}
