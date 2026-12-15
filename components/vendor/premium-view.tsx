"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { CheckCircle2, Crown, Loader2 } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { clientApi, formatDate } from "@/lib/api"

type PremiumViewProps = {
  initialIsPremium: boolean
  premiumSince: string | null
  sessionId?: string
  checkoutCancelled: boolean
}

const perks = [
  "Lifetime Premium status for your vendor account",
  "One-time payment — no subscription, ever",
  "Premium badge on your PizzaHub storefront",
]

export function PremiumView({
  initialIsPremium,
  premiumSince,
  sessionId,
  checkoutCancelled,
}: PremiumViewProps) {
  const router = useRouter()
  const [isPremium, setIsPremium] = React.useState(initialIsPremium)
  const [pending, setPending] = React.useState(false)
  const [verifying, setVerifying] = React.useState(false)
  const [message, setMessage] = React.useState<string | null>(
    checkoutCancelled
      ? "Checkout was cancelled. Premium has not been activated."
      : null
  )
  const verifyStarted = React.useRef(false)

  React.useEffect(() => {
    if (!sessionId || verifyStarted.current) {
      return
    }
    verifyStarted.current = true
    setVerifying(true)

    void (async () => {
      try {
        const { body } = await clientApi<{ isPremium: boolean }>(
          "/api/payments/verify-session",
          {
            method: "POST",
            body: JSON.stringify({ sessionId }),
          }
        )
        if (body.success && body.data?.isPremium) {
          setIsPremium(true)
          setMessage(null)
          toast.success("Vendor Premium activated", {
            description: "Your store now has Premium status",
          })
          router.replace("/dashboard/vendor/premium?toast=premium-activated")
          router.refresh()
        } else {
          setMessage(
            body.message ||
              "We could not verify that payment. If you were charged, contact PizzaHub support."
          )
        }
      } catch {
        setMessage(
          "We could not verify that payment. If you were charged, contact PizzaHub support."
        )
      } finally {
        setVerifying(false)
      }
    })()
  }, [sessionId, router])

  async function startCheckout() {
    setMessage(null)
    setPending(true)
    try {
      const { body } = await clientApi<{ url: string; sessionId: string }>(
        "/api/payments/create-checkout-session",
        { method: "POST", body: JSON.stringify({}) }
      )
      if (!body.success || !body.data?.url) {
        if (body.message?.toLowerCase().includes("already active")) {
          setIsPremium(true)
        }
        setMessage(
          body.message ||
            "Premium checkout is unavailable right now. Please try again later."
        )
        return
      }
      window.location.href = body.data.url
    } catch {
      setMessage(
        "Premium checkout is unavailable right now. Please try again later."
      )
    } finally {
      setPending(false)
    }
  }

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 lg:py-14">
      <p className="flex items-center gap-1.5 text-sm font-medium text-[#E4572E]">
        <Crown className="size-4" aria-hidden />
        Vendor Premium
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
        {isPremium ? "Premium is active" : "Upgrade your store with Premium"}
      </h1>
      <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">
        A one-time payment that permanently marks your vendor account as Premium
        on PizzaHub.
      </p>

      {verifying && (
        <p
          role="status"
          className="mt-6 flex items-center gap-2 rounded-2xl bg-card px-5 py-4 text-sm font-medium shadow-sm ring-1 ring-foreground/10"
        >
          <Loader2 className="animate-spin" aria-hidden />
          Verifying your payment with Stripe…
        </p>
      )}

      {message && (
        <p
          role="alert"
          className="mt-6 rounded-2xl bg-amber-600/10 px-5 py-4 text-sm font-medium text-amber-700 dark:text-amber-400"
        >
          {message}
        </p>
      )}

      <section
        aria-label="Premium status"
        className="mt-8 rounded-2xl bg-card p-6 shadow-sm ring-1 ring-foreground/10 sm:p-8"
      >
        {isPremium ? (
          <div>
            <p className="flex items-center gap-2 font-semibold text-green-700 dark:text-green-400">
              <CheckCircle2 className="size-5" aria-hidden />
              Vendor Premium is active for your account
            </p>
            {premiumSince && (
              <p className="mt-2 text-sm text-muted-foreground">
                Active since {formatDate(premiumSince)}. This was a one-time
                payment — there is nothing further to pay.
              </p>
            )}
          </div>
        ) : (
          <div>
            <ul className="space-y-2.5">
              {perks.map((perk) => (
                <li key={perk} className="flex items-start gap-2 text-sm">
                  <CheckCircle2
                    className="mt-0.5 size-4 shrink-0 text-[#E4572E]"
                    aria-hidden
                  />
                  {perk}
                </li>
              ))}
            </ul>
            <Button
              type="button"
              size="lg"
              disabled={pending || verifying}
              onClick={() => void startCheckout()}
              className="mt-6 h-11 w-full bg-[#E4572E] px-6 text-white hover:bg-[#C94A26] disabled:opacity-60 sm:w-auto dark:bg-[#E4572E] dark:hover:bg-[#C94A26]"
            >
              {pending ? (
                <>
                  <Loader2 className="animate-spin" aria-hidden />
                  Opening Stripe checkout…
                </>
              ) : (
                <>
                  <Crown aria-hidden />
                  Get Premium with Stripe
                </>
              )}
            </Button>
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              You will be redirected to secure Stripe Checkout. Premium is
              activated only after PizzaHub verifies your payment server-side.
            </p>
          </div>
        )}
      </section>
    </div>
  )
}
