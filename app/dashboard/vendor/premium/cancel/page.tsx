import Link from "next/link"
import { ArrowLeft, Crown, XCircle } from "lucide-react"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
import { requireDashboardRole } from "@/lib/dashboard-guard"

/**
 * Stripe cancel landing page (private, vendors only). No charge was made.
 */
export default async function PremiumCancelPage() {
  await requireDashboardRole("vendor")

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-10 sm:px-6 lg:py-14">
      <div className="rounded-2xl bg-card px-6 py-12 text-center shadow-sm ring-1 ring-foreground/10 sm:px-10">
        <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-amber-600/10 text-amber-600 dark:text-amber-400">
          <XCircle className="size-7" aria-hidden />
        </span>
        <h1 className="mt-5 text-2xl font-semibold tracking-tight">
          Payment cancelled
        </h1>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
          You cancelled the Stripe checkout, so no charge was made and Premium
          has not been activated. You can try again whenever you&apos;re ready —
          it takes a minute.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            href="/dashboard/vendor/premium"
            className={cn(
              buttonVariants({ size: "lg" }),
              "bg-[#E4572E] text-white hover:bg-[#C94A26] dark:bg-[#E4572E] dark:hover:bg-[#C94A26]"
            )}
          >
            <Crown aria-hidden />
            Try Premium again
          </Link>
          <Link
            href="/dashboard/vendor"
            className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
          >
            <ArrowLeft aria-hidden />
            Back to dashboard
          </Link>
        </div>
      </div>
    </div>
  )
}
