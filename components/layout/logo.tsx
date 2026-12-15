import Link from "next/link"
import { Pizza } from "lucide-react"

export function Logo() {
  return (
    <Link
      href="/"
      aria-label="PizzaHub home"
      className="flex shrink-0 items-center gap-2.5 rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <span className="flex size-9 items-center justify-center rounded-lg bg-[#E4572E] text-white shadow-md shadow-[#E4572E]/25">
        <Pizza className="size-5" aria-hidden />
      </span>
      <span className="leading-tight">
        <span className="block text-base font-semibold tracking-tight">
          PizzaHub
        </span>
        <span className="hidden text-[11px] text-muted-foreground sm:block">
          Wood-fired marketplace
        </span>
      </span>
    </Link>
  )
}
