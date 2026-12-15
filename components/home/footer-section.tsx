import Link from "next/link"
import { Clock, Mail, MapPin, Phone, Pizza } from "lucide-react"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 fill-current">
      <path d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.5 1.6-1.5h1.3V4.9c-.3 0-1.1-.1-2-.1-2 0-3.4 1.2-3.4 3.5V11H8.5v3H11v7h2.5Z" />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-4"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  )
}

function YoutubeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-4"
    >
      <rect x="2.5" y="6" width="19" height="12" rx="4" />
      <path d="M10 9.5v5l4.5-2.5Z" fill="currentColor" stroke="none" />
    </svg>
  )
}

const socials = [
  { label: "PizzaHub on Facebook", Icon: FacebookIcon },
  { label: "PizzaHub on Instagram", Icon: InstagramIcon },
  { label: "PizzaHub on YouTube", Icon: YoutubeIcon },
]

const exploreLinks = [
  { label: "Home", href: "/" },
  { label: "Featured pizzas", href: "/#featured" },
  { label: "Menu", href: "/#menu" },
  { label: "Deals", href: "/#deals" },
  { label: "About", href: "/#about" },
]

const contactItems = [
  {
    icon: MapPin,
    label: "221B Baker Street, Foodie District",
  },
  {
    icon: Phone,
    label: "+1 (555) 012-3456",
    href: "tel:+15550123456",
  },
  {
    icon: Mail,
    label: "hello@pizzahub.com",
    href: "mailto:hello@pizzahub.com",
  },
  {
    icon: Clock,
    label: "Open daily · 10:00 AM – 11:00 PM",
  },
]

export function FooterSection() {
  return (
    <footer className="bg-[#211510] text-white">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.2fr_1.3fr] lg:gap-12">
          <div>
            <Link
              href="/"
              aria-label="PizzaHub home"
              className="flex items-center gap-2.5 rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-white/40"
            >
              <span className="flex size-9 items-center justify-center rounded-lg bg-[#E4572E] text-white">
                <Pizza className="size-5" aria-hidden />
              </span>
              <span className="leading-tight">
                <span className="block text-base font-semibold tracking-tight">
                  PizzaHub
                </span>
                <span className="block text-[11px] text-white/50">
                  Wood-fired marketplace
                </span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
              Independent pizzerias and home bakers, one marketplace — every
              pizza fired to order and delivered while it is still steaming.
            </p>
            <div className="mt-5 flex gap-2">
              {socials.map(({ label, Icon }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="flex size-9 items-center justify-center rounded-full bg-white/5 text-white/70 ring-1 ring-white/10 transition-colors outline-none hover:bg-white/10 hover:text-white focus-visible:ring-3 focus-visible:ring-white/40"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Footer">
            <h3 className="text-sm font-semibold">Explore</h3>
            <ul className="mt-4 space-y-2.5">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-sm font-semibold">Contact us</h3>
            <ul className="mt-4 space-y-3">
              {contactItems.map((item) => {
                const Icon = item.icon
                const content = (
                  <>
                    <Icon
                      className="mt-0.5 size-4 shrink-0 text-[#F2B705]"
                      aria-hidden
                    />
                    <span>{item.label}</span>
                  </>
                )

                return (
                  <li key={item.label} className="text-sm text-white/60">
                    {item.href ? (
                      <a
                        href={item.href}
                        className="flex items-start gap-2.5 transition-colors hover:text-white"
                      >
                        {content}
                      </a>
                    ) : (
                      <span className="flex items-start gap-2.5">
                        {content}
                      </span>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold">Hungry already?</h3>
            <p className="mt-4 text-sm leading-relaxed text-white/60">
              Create your free account and get your first slice in about 30
              minutes.
            </p>
            <div className="mt-5 flex flex-col gap-2.5">
              <Link
                href="/sign-up"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "h-11 w-full bg-[#E4572E] text-white hover:bg-[#C94A26] dark:bg-[#E4572E] dark:hover:bg-[#C94A26]"
                )}
              >
                Order now — it is free to join
              </Link>
              <Link
                href="/sign-in"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "h-11 w-full border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white dark:border-white/20 dark:bg-white/5 dark:hover:bg-white/10 dark:hover:text-white"
                )}
              >
                Log in
              </Link>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 text-sm text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} PizzaHub. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <a href="#" className="transition-colors hover:text-white">
              Privacy Policy
            </a>
            <a href="#" className="transition-colors hover:text-white">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
