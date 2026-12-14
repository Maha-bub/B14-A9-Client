import type { LucideIcon } from "lucide-react"

import { RouteToast } from "@/components/auth/route-toast"
import { getRoleMeta, type SessionUser } from "@/components/layout/session-user"

export type DashboardCard = {
  icon: LucideIcon
  label: string
  description: string
}

type DashboardOverviewProps = {
  title: string
  description: string
  user: SessionUser
  cards: DashboardCard[]
}

export function DashboardOverview({
  title,
  description,
  user,
  cards,
}: DashboardOverviewProps) {
  const role = getRoleMeta(user.role)
  const RoleIcon = role.icon

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
      <RouteToast />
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

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => {
          const Icon = card.icon
          return (
            <article
              key={card.label}
              className="rounded-2xl bg-card p-6 text-card-foreground shadow-sm ring-1 ring-foreground/10"
            >
              <span className="flex size-11 items-center justify-center rounded-xl bg-[#E4572E]/10 text-[#E4572E]">
                <Icon className="size-5" aria-hidden />
              </span>
              <h2 className="mt-4 text-base font-semibold">{card.label}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {card.description}
              </p>
              <span className="mt-4 inline-flex rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
                Coming soon
              </span>
            </article>
          )
        })}
      </div>
    </div>
  )
}
