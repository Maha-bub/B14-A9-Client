import type { LucideIcon } from "lucide-react"

type StatCardProps = {
  icon: LucideIcon
  label: string
  value: string | number
  description?: string
}

export function StatCard({
  icon: Icon,
  label,
  value,
  description,
}: StatCardProps) {
  return (
    <div className="rounded-2xl bg-card p-5 text-card-foreground shadow-sm ring-1 ring-foreground/10 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-medium text-muted-foreground">{label}</p>
        <span className="flex size-9 items-center justify-center rounded-xl bg-[#E4572E]/10 text-[#E4572E]">
          <Icon className="size-4.5" aria-hidden />
        </span>
      </div>
      <p className="mt-2 text-3xl font-semibold tracking-tight">{value}</p>
      {description && (
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      )}
    </div>
  )
}
