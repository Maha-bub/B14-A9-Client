import { PremiumSuccessView } from "@/components/vendor/premium-success-view"
import { requireSessionUser } from "@/lib/dashboard-guard"

/**
 * Stripe success landing page (private). Anonymous visitors are sent to
 * sign-in with a callback that preserves the checkout session id, so the
 * payment can still be verified after login.
 */
export default async function PremiumSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string | string[] }>
}) {
  const params = await searchParams
  const sessionId =
    typeof params.session_id === "string" ? params.session_id : undefined

  const callbackPath = sessionId
    ? `/dashboard/vendor/premium/success?session_id=${sessionId}`
    : "/dashboard/vendor/premium/success"
  await requireSessionUser(callbackPath)

  return <PremiumSuccessView sessionId={sessionId} />
}
