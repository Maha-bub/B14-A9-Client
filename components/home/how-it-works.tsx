import Link from "next/link"
import { ArrowRight, Bike, ChefHat, Pizza } from "lucide-react"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
import { FadeIn, StaggerGroup, StaggerItem } from "./motion-helpers"

const steps = [
  {
    icon: Pizza,
    title: "Browse the menu",
    description:
      "Search and filter pizzas from independent PizzaHub vendors — every menu item is reviewed before it goes live.",
  },
  {
    icon: ChefHat,
    title: "Vendors fire your order",
    description:
      "Your order goes straight to the pizzeria. Track it from pending to accepted to completed in your dashboard.",
  },
  {
    icon: Bike,
    title: "Delivered hot",
    description:
      "Pay cash on delivery and enjoy your pizza about half an hour after it leaves the oven.",
  },
]

export function HowItWorksSection() {
  return (
    <section
      id="about"
      aria-labelledby="how-heading"
      className="border-t bg-muted/40 py-16 sm:py-20"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
        <FadeIn className="max-w-xl">
          <p className="text-sm font-medium text-[#E4572E]">About PizzaHub</p>
          <h2
            id="how-heading"
            className="mt-2 text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
          >
            How PizzaHub works
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            PizzaHub connects customers with local pizzerias. Vendors manage
            their menus, admins keep quality high, and customers track every
            order until it is completed.
          </p>
        </FadeIn>

        <StaggerGroup className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step) => {
            const Icon = step.icon
            return (
              <StaggerItem key={step.title} className="h-full">
                <article className="h-full rounded-2xl bg-card p-6 text-card-foreground shadow-sm ring-1 ring-foreground/10">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-[#E4572E]/10 text-[#E4572E]">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <h3 className="mt-4 text-base font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </article>
              </StaggerItem>
            )
          })}
        </StaggerGroup>

        <FadeIn delay={0.1} className="mt-10 flex flex-wrap gap-3">
          <Link
            href="/menu"
            className={cn(
              buttonVariants({ size: "lg" }),
              "bg-[#E4572E] text-white hover:bg-[#C94A26] dark:bg-[#E4572E] dark:hover:bg-[#C94A26]"
            )}
          >
            Browse pizzas
            <ArrowRight aria-hidden />
          </Link>
          <Link
            href="/sign-up"
            className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
          >
            Open a vendor account
          </Link>
        </FadeIn>
      </div>
    </section>
  )
}
