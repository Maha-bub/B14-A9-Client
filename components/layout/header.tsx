import { headers } from "next/headers"
import Link from "next/link"

import { auth } from "@/lib/auth"
import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
import { Logo } from "./logo"
import { MobileNav } from "./mobile-nav"
import { NavLinks } from "./nav-links"
import { ProfileMenu } from "./profile-menu"
import type { SessionUser } from "./session-user"

export async function Header() {
  const session = await auth.api.getSession({
    headers: await headers(),
  })

  const user: SessionUser | null = session?.user
    ? {
        name: session.user.name,
        email: session.user.email,
        image: session.user.image ?? null,
        role: session.user.role ?? "customer",
      }
    : null

  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur">
      <div className="mx-auto grid h-16 w-full max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-3 px-4 sm:px-6">
        <Logo />
        <nav
          aria-label="Primary"
          className="hidden justify-self-center md:block"
        >
          <NavLinks />
        </nav>
        <div className="flex items-center gap-1.5 justify-self-end sm:gap-2">
          {user ? (
            <ProfileMenu user={user} />
          ) : (
            <>
              <Link
                href="/sign-in"
                className={cn(
                  buttonVariants({ variant: "ghost" }),
                  "hidden sm:inline-flex"
                )}
              >
                Log in
              </Link>
              <Link
                href="/sign-up"
                className={cn(
                  buttonVariants({ variant: "default" }),
                  "hidden bg-[#E4572E] text-white hover:bg-[#C94A26] sm:inline-flex dark:bg-[#E4572E] dark:hover:bg-[#C94A26]"
                )}
              >
                Sign up free
              </Link>
            </>
          )}
          <MobileNav user={user} />
        </div>
      </div>
    </header>
  )
}
