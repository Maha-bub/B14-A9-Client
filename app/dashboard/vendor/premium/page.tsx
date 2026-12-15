import { requireDashboardRole } from "@/lib/dashboard-guard"
import type { CurrentUser } from "@/lib/api"
import { serverGet } from "@/lib/api-server"
import { PremiumView } from "@/components/vendor/premium-view"

export default async function VendorPremiumPage({
  searchParams,
}: {
  searchParams: Promise<{
    session_id?: string | string[]
    checkout?: string | string[]
  }>
}) {
  await requireDashboardRole("vendor")
  const params = await searchParams
  const sessionId =
    typeof params.session_id === "string" ? params.session_id : undefined
  const checkoutCancelled = params.checkout === "cancelled"

  const me = await serverGet<CurrentUser>("/api/auth/me")
  const isPremium = me?.success ? me.data?.isPremium === true : false
  const premiumSince = me?.success ? (me.data?.premiumSince ?? null) : null

  return (
    <PremiumView
      initialIsPremium={isPremium}
      premiumSince={premiumSince}
      sessionId={sessionId}
      checkoutCancelled={checkoutCancelled}
    />
  )
}
