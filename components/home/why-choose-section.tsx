import {
  BadgeCheck,
  Banknote,
  Bike,
  ClipboardCheck,
  ShieldCheck,
  ShoppingBasket,
} from "lucide-react"

import { FadeIn, StaggerGroup, StaggerItem } from "./motion-helpers"

const benefits = [
  {
    icon: BadgeCheck,
    title: "Verified local vendors",
    description:
      "Every pizza on the public menu is submitted by a real vendor account and approved by a PizzaHub admin before it goes live.",
  },
  {
    icon: ClipboardCheck,
    title: "Live order tracking",
    description:
      "Follow your order step by step — pending, accepted, completed — right from your customer dashboard.",
  },
  {
    icon: Banknote,
    title: "Cash on delivery",
    description:
      "No prepayment needed for food orders. Pay the vendor when your pizza arrives at your door.",
  },
  {
    icon: ShoppingBasket,
    title: "One cart, many pizzerias",
    description:
      "Mix pizzas from different vendors in a single checkout. Each vendor receives only their own items and prepares them fresh.",
  },
  {
    icon: ShieldCheck,
    title: "Admin-moderated menu",
    description:
      "Admins review every new pizza and can reject anything that doesn't meet PizzaHub standards — vendors see the reason and can fix it.",
  },
  {
    icon: Bike,
    title: "Fired to order, fast",
    description:
      "Your pizza is made after you order it and typically at your door in about half an hour, still steaming.",
  },
]

export function WhyChooseSection() {
  return (
    <section
      id="why-choose"
      aria-labelledby="why-choose-heading"
      className="border-t bg-background py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
        <FadeIn className="max-w-xl">
          <p className="text-sm font-medium text-[#E4572E]">
            The PizzaHub difference
          </p>
          <h2
            id="why-choose-heading"
            className="mt-2 text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
          >
            Why choose PizzaHub?
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            A marketplace built for people who take pizza seriously — honest
            menus, accountable vendors, and orders you can follow from oven to
            doorstep.
          </p>
        </FadeIn>

        <StaggerGroup className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit) => {
            const Icon = benefit.icon
            return (
              <StaggerItem key={benefit.title} className="h-full">
                <article className="h-full rounded-2xl bg-card p-6 text-card-foreground shadow-sm ring-1 ring-foreground/10">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-[#E4572E]/10 text-[#E4572E]">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <h3 className="mt-4 text-base font-semibold">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {benefit.description}
                  </p>
                </article>
              </StaggerItem>
            )
          })}
        </StaggerGroup>
      </div>
    </section>
  )
}
