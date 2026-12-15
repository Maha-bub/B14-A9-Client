import Link from "next/link"
import { ArrowRight, Home, Pizza } from "lucide-react"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"

export default function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col items-center px-4 py-20 text-center sm:px-6 lg:py-28">
      <span className="flex size-16 items-center justify-center rounded-full bg-[#E4572E]/10 text-[#E4572E]">
        <Pizza className="size-8" aria-hidden />
      </span>
      <p className="mt-6 text-6xl font-semibold tracking-tight text-[#E4572E] sm:text-7xl">
        404
      </p>
      <h1 className="mt-3 text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
        This slice doesn&apos;t exist
      </h1>
      <p className="mx-auto mt-3 max-w-md leading-relaxed text-muted-foreground">
        The page or pizza you&apos;re looking for may have moved, sold out, or
        never existed. Let&apos;s get you back to something delicious.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className={cn(
            buttonVariants({ size: "lg" }),
            "bg-[#E4572E] text-white hover:bg-[#C94A26] dark:bg-[#E4572E] dark:hover:bg-[#C94A26]"
          )}
        >
          <Home aria-hidden />
          Go home
        </Link>
        <Link
          href="/menu"
          className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
        >
          Browse the menu
          <ArrowRight aria-hidden />
        </Link>
        <Link
          href="/dashboard"
          className={cn(buttonVariants({ variant: "ghost", size: "lg" }))}
        >
          My dashboard
        </Link>
      </div>
    </main>
  )
}
