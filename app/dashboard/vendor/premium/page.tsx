import { requireDashboardRole } from "@/lib/dashboard-guard"
import type { CurrentUser } from "@/lib/api"
import { serverGet } from "@/lib/api-server"
import { PremiumView } from "@/components/vendor/premium-view"

export default async function VendorPremiumPage() {
  await requireDashboardRole("vendor")

  const me = await serverGet<CurrentUser>("/api/auth/me")
  const isPremium = me?.success ? me.data?.isPremium === true : false
  const premiumSince = me?.success ? (me.data?.premiumSince ?? null) : null

  return (
    <PremiumView initialIsPremium={isPremium} premiumSince={premiumSince} />
  )
}
