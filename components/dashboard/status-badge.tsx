import { cn } from "@/lib/utils"

const styles: Record<string, string> = {
  pending: "bg-amber-600/10 text-amber-700 dark:text-amber-400",
  approved: "bg-green-600/10 text-green-700 dark:text-green-400",
  accepted: "bg-sky-600/10 text-sky-700 dark:text-sky-400",
  rejected: "bg-red-600/10 text-red-700 dark:text-red-400",
  completed: "bg-green-600/10 text-green-700 dark:text-green-400",
  cancelled: "bg-zinc-600/10 text-zinc-600 dark:text-zinc-400",
}

export function StatusBadge({ status }: { status: string }) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center rounded-full px-2.5 py-1 text-xs font-semibold capitalize",
        styles[status] ?? "bg-muted text-muted-foreground"
      )}
    >
      {status}
    </span>
  )
}
