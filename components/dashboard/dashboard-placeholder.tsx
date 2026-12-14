import Link from "next/link"
import { ArrowLeft, Construction } from "lucide-react"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
import { getRoleMeta, type SessionUser } from "@/components/layout/session-user"

type DashboardPlaceholderProps = {
  title: string
  description: string
  user: SessionUser
  backHref: string
}

export function DashboardPlaceholder({
  title,
  description,
  user,
  backHref,
}: DashboardPlaceholderProps) {
  const role = getRoleMeta(user.role)
  const RoleIcon = role.icon

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E4572E]/10 px-3 py-1 text-xs font-semibold text-[#E4572E]">
        <RoleIcon className="size-3.5" aria-hidden />
        {role.label} dashboard
      </span>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
        {title}
      </h1>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
        {description}
      </p>
      <p className="mt-2 text-sm text-muted-foreground">
        Signed in as{" "}
        <span className="font-medium text-foreground">{user.email}</span>
      </p>

      <div className="mt-10 rounded-2xl bg-card p-8 text-center shadow-sm ring-1 ring-foreground/10 sm:p-10">
        <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
          <Construction className="size-6" aria-hidden />
        </span>
        <h2 className="mt-4 text-lg font-semibold">Coming soon</h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
          This part of your dashboard is being prepared. Everything else already
          works — head back to your dashboard overview in the meantime.
        </p>
        <Link
          href={backHref}
          className={cn(
            buttonVariants({ variant: "outline" }),
            "mt-6 h-10 px-5"
          )}
        >
          <ArrowLeft aria-hidden />
          Back to dashboard overview
        </Link>
      </div>
    </div>
  )
}
