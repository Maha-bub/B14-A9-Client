import { Skeleton } from "@/components/ui/skeleton"

export default function CartLoading() {
  return (
    <main
      className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:py-14"
      aria-busy="true"
      aria-label="Loading cart"
    >
      <span className="sr-only" role="status">
        Loading cart…
      </span>
      <Skeleton className="h-10 w-48" />
      <Skeleton className="mt-3 h-5 w-full max-w-md" />
      <div className="mt-8 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <div className="space-y-4 rounded-2xl p-5 ring-1 ring-foreground/10 sm:p-6">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="flex items-center gap-4">
              <Skeleton className="size-16 shrink-0 rounded-xl" />
              <div className="min-w-0 flex-1 space-y-2">
                <Skeleton className="h-5 w-1/2" />
                <Skeleton className="h-4 w-1/3" />
              </div>
              <Skeleton className="h-8 w-24 rounded-full" />
            </div>
          ))}
        </div>
        <div className="h-fit space-y-4 rounded-2xl p-5 ring-1 ring-foreground/10 sm:p-6">
          <Skeleton className="h-6 w-32" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-11 w-full rounded-full" />
        </div>
      </div>
    </main>
  )
}
