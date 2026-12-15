"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { CheckCircle2, Crown, Loader2, TriangleAlert } from "lucide-react"
import { toast } from "sonner"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
import { clientApi } from "@/lib/api"

type PremiumSuccessViewProps = {
  sessionId?: string
}

type VerifyState =
  | { status: "verifying" }
  | { status: "success" }
  | { status: "failed"; message: string }

export function PremiumSuccessView({ sessionId }: PremiumSuccessViewProps) {
  const router = useRouter()
  const [state, setState] = React.useState<VerifyState>(
    sessionId
      ? { status: "verifying" }
      : {
          status: "failed",
          message:
            "No checkout session was provided. If you completed a payment, open the Premium page to check your status.",
        }
  )
  const verifyStarted = React.useRef(false)

  React.useEffect(() => {
    if (!sessionId || verifyStarted.current) {
      return
    }
    verifyStarted.current = true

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
          setState({ status: "success" })
          toast.success("Vendor Premium activated", {
            description: "Your store now has Premium status",
          })
          router.refresh()
        } else {
          setState({
            status: "failed",
            message:
              body.message ||
              "We could not verify that payment. If you were charged, contact PizzaHub support.",
          })
        }
      } catch {
        setState({
          status: "failed",
          message:
            "We could not verify that payment. If you were charged, contact PizzaHub support.",
        })
      }
    })()
  }, [sessionId, router])

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-10 sm:px-6 lg:py-14">
      <div className="rounded-2xl bg-card px-6 py-12 text-center shadow-sm ring-1 ring-foreground/10 sm:px-10">
        {state.status === "verifying" && (
          <>
            <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-[#E4572E]/10 text-[#E4572E]">
              <Loader2 className="size-7 animate-spin" aria-hidden />
            </span>
            <h1 className="mt-5 text-2xl font-semibold tracking-tight">
              Verifying your payment…
            </h1>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
              Stripe has handed you back to PizzaHub. We are confirming the
              payment server-side before activating Premium — please keep this
              tab open.
            </p>
          </>
        )}

        {state.status === "success" && (
          <>
            <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-green-600/10 text-green-600 dark:text-green-400">
              <CheckCircle2 className="size-7" aria-hidden />
            </span>
            <h1 className="mt-5 text-2xl font-semibold tracking-tight">
              Payment successful — Premium activated
            </h1>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
              Your one-time payment was verified and Vendor Premium is now
              active for your account for life. No subscription, nothing further
              to pay.
            </p>
          </>
        )}

        {state.status === "failed" && (
          <>
            <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-amber-600/10 text-amber-600 dark:text-amber-400">
              <TriangleAlert className="size-7" aria-hidden />
            </span>
            <h1 className="mt-5 text-2xl font-semibold tracking-tight">
              We couldn&apos;t verify that payment
            </h1>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
              {state.message}
            </p>
          </>
        )}

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            href="/dashboard/vendor/premium"
            className={cn(
              buttonVariants({ size: "lg" }),
              "bg-[#E4572E] text-white hover:bg-[#C94A26] dark:bg-[#E4572E] dark:hover:bg-[#C94A26]"
            )}
          >
            <Crown aria-hidden />
            View Premium status
          </Link>
          <Link
            href="/dashboard/vendor"
            className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
          >
            Back to dashboard
          </Link>
        </div>
      </div>
    </div>
  )
}
