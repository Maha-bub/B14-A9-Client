import { Fraunces } from "next/font/google"
import { Flame, Pizza, Store, Timer } from "lucide-react"

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
})

const perks = [
  {
    icon: Flame,
    title: "Wood-fired flavour",
    description: "Partner kitchens fire every order fresh.",
  },
  {
    icon: Timer,
    title: "30-minute promise",
    description: "Live tracking from oven to doorstep.",
  },
  {
    icon: Store,
    title: "Local vendor storefronts",
    description: "Independent pizzerias near you, in one place.",
  },
]

function BrandMark() {
  return (
    <div className="flex items-center gap-3">
      <span className="flex size-10 items-center justify-center rounded-xl bg-[#E4572E] text-white shadow-lg shadow-[#E4572E]/30">
        <Pizza className="size-5" aria-hidden />
      </span>
      <span className="leading-tight">
        <span className="block text-base font-semibold tracking-tight text-[#FFF7ED]">
          PizzaHub
        </span>
        <span className="block text-xs text-white/50">
          Wood-fired marketplace
        </span>
      </span>
    </div>
  )
}

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div className="grid min-h-[calc(100svh-4rem)] lg:grid-cols-[1.05fr_1fr]">
      <aside className="relative hidden min-w-0 overflow-hidden bg-[#211510] text-[#FFF7ED] lg:flex">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,247,237,0.07) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-32 -left-32 size-80 rounded-full bg-[#E4572E]/20 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 right-0 size-64 rounded-full bg-[#F2B705]/10 blur-3xl"
        />
        <div className="relative flex w-full min-w-0 flex-col justify-between p-8 xl:p-14">
          <BrandMark />
          <div className="max-w-lg">
            <h1
              className={`${fraunces.className} text-4xl leading-[1.05] font-semibold tracking-tight text-balance min-[1100px]:text-5xl xl:text-6xl`}
            >
              Hot from the oven, straight to your door.
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-white/60">
              One account for slicing through dinner plans — order from local
              pizzerias, or open your own storefront and start serving.
            </p>
            <ul className="mt-10 space-y-5">
              {perks.map((perk) => (
                <li key={perk.title} className="flex items-start gap-4">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-white/5 ring-1 ring-white/10">
                    <perk.icon className="size-4 text-[#F2B705]" aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-medium">
                      {perk.title}
                    </span>
                    <span className="block text-sm text-white/50">
                      {perk.description}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <p className="text-sm text-white/40">
            Trusted by slice lovers across the city.
          </p>
        </div>
      </aside>
      <main className="flex w-full min-w-0 flex-col bg-orange-50/60 dark:bg-background">
        <div className="px-4 pt-5 pb-2 sm:px-6 sm:pt-6 lg:hidden">
          <div className="flex items-center gap-3">
            <span className="flex size-9 items-center justify-center rounded-lg bg-[#E4572E] text-white">
              <Pizza className="size-4" aria-hidden />
            </span>
            <span className="leading-tight">
              <span className="block text-sm font-semibold tracking-tight">
                PizzaHub
              </span>
              <span className="block text-xs text-muted-foreground">
                Hot from the oven, to your door
              </span>
            </span>
          </div>
        </div>
        <div className="flex flex-1 items-center justify-center px-3 pb-8 sm:px-6 sm:pb-10">
          <div className="w-full max-w-[420px] min-w-0 duration-500 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2">
            {children}
          </div>
        </div>
      </main>
    </div>
  )
}
