import Link from "next/link"
import { ArrowRight, Bike, Flame, Star, Timer } from "lucide-react"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
import { FadeIn } from "./motion-helpers"

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-[#211510] text-white">
      <div aria-hidden className="absolute inset-0 overflow-hidden">
        <div
          className="hero-zoom absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=2400&auto=format&fit=crop)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#211510]/95 via-[#211510]/75 to-[#211510]/35" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-background to-transparent" />
      </div>

      <div className="relative mx-auto flex w-full max-w-7xl flex-col items-center gap-12 px-4 pt-16 pb-20 sm:px-6 lg:flex-row lg:pt-24 lg:pb-28">
        <FadeIn className="max-w-xl flex-1 text-center lg:text-left">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium ring-1 ring-white/15 backdrop-blur">
            <Flame className="size-3.5 text-[#F2B705]" aria-hidden />
            Wood-fired ovens, fresh daily
          </span>
          <h1 className="mt-6 text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl xl:text-6xl">
            Wood-fired pizza, delivered steaming hot.
          </h1>
          <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-white/70 lg:mx-0">
            Order from independent pizzerias near you, or open your own PizzaHub
            storefront — track every slice from oven to doorstep.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <Link
              href="/sign-up"
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-11 bg-[#E4572E] px-6 text-white hover:bg-[#C94A26] dark:bg-[#E4572E] dark:hover:bg-[#C94A26]"
              )}
            >
              Order now
              <ArrowRight aria-hidden />
            </Link>
            <Link
              href="/menu"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-11 border-white/30 bg-white/5 px-6 text-white backdrop-blur hover:bg-white/10 hover:text-white dark:border-white/30 dark:bg-white/5 dark:hover:bg-white/10 dark:hover:text-white"
              )}
            >
              Explore the menu
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-sm text-white/60 lg:justify-start">
            <span
              className="flex items-center gap-0.5"
              aria-label="Rated 4.9 out of 5"
            >
              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                  key={index}
                  className="size-4 fill-[#F2B705] text-[#F2B705]"
                  aria-hidden
                />
              ))}
            </span>
            <span className="font-medium text-white/80">4.9 rating</span>
            <span className="size-1 rounded-full bg-white/30" aria-hidden />
            <span>12,000+ pizzas delivered</span>
          </div>
        </FadeIn>

        <FadeIn
          delay={0.15}
          className="relative w-full max-w-sm flex-1 lg:max-w-md"
        >
          <div className="absolute -top-5 right-6 z-10 flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#211510] shadow-lg">
            <Bike className="size-4 text-[#E4572E]" aria-hidden />
            30 min delivery
          </div>
          <div className="rounded-3xl bg-white/10 p-6 shadow-2xl ring-1 ring-white/15 backdrop-blur-md sm:p-7">
            <div className="flex items-start gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-[#E4572E] text-white">
                <Flame className="size-5" aria-hidden />
              </span>
              <div className="min-w-0">
                <p className="text-sm text-white/60">Pizza of the day</p>
                <h2 className="mt-0.5 text-xl font-semibold tracking-tight">
                  Smoky pepperoni &amp; hot honey
                </h2>
              </div>
            </div>
            <div className="mt-5 flex items-center gap-2.5">
              <span className="text-2xl font-semibold">$12.99</span>
              <span className="text-white/50 line-through">$16.99</span>
              <span className="rounded-full bg-[#F2B705] px-2 py-0.5 text-xs font-semibold text-[#211510]">
                Save 24%
              </span>
            </div>
            <div className="mt-5 space-y-2.5 border-t border-white/10 pt-5 text-sm text-white/70">
              <p className="flex items-center gap-2.5">
                <Timer className="size-4 text-[#F2B705]" aria-hidden />
                25–35 min delivery
              </p>
              <p className="flex items-center gap-2.5">
                <Star
                  className="size-4 fill-[#F2B705] text-[#F2B705]"
                  aria-hidden
                />
                4.9 · 2,400+ reviews
              </p>
            </div>
            <Link
              href="/sign-up"
              className={cn(
                buttonVariants({ size: "lg" }),
                "mt-6 h-11 w-full bg-[#E4572E] text-white hover:bg-[#C94A26] dark:bg-[#E4572E] dark:hover:bg-[#C94A26]"
              )}
            >
              Order this pizza
              <ArrowRight aria-hidden />
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
