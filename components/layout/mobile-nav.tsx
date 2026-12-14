"use client"

import * as React from "react"
import Link from "next/link"
import { Menu } from "lucide-react"

import { Button, buttonVariants } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import type { NavLink } from "@/lib/nav-links"
import { Logo } from "./logo"
import { NavLinks } from "./nav-links"
import { getRoleMeta, type SessionUser } from "./session-user"
import { SignOutButton } from "./sign-out-button"
import { UserAvatar } from "./user-avatar"

export function MobileNav({
  user,
  links,
}: {
  user: SessionUser | null
  links?: NavLink[]
}) {
  const [open, setOpen] = React.useState(false)
  const close = () => setOpen(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label="Open menu"
          />
        }
      >
        <Menu aria-hidden />
      </SheetTrigger>
      <SheetContent side="right" className="w-72 max-w-[85vw] p-0">
        <SheetHeader className="border-b p-4 pr-12">
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <div onClick={close}>
            <Logo />
          </div>
        </SheetHeader>
        <nav aria-label="Mobile" className="p-3">
          <NavLinks links={links} variant="mobile" onNavigate={close} />
        </nav>
        <SheetFooter className="border-t">
          {user ? (
            <div className="space-y-3">
              <div className="flex items-center gap-3 px-1">
                <UserAvatar user={user} />
                <div className="min-w-0 leading-tight">
                  <p className="truncate text-sm font-medium">{user.name}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {user.email}
                  </p>
                  <p className="mt-0.5 flex items-center gap-1 text-xs text-[#E4572E]">
                    {(() => {
                      const RoleIcon = getRoleMeta(user.role).icon
                      return (
                        <>
                          <RoleIcon className="size-3" aria-hidden />
                          {getRoleMeta(user.role).label}
                        </>
                      )
                    })()}
                  </p>
                </div>
              </div>
              <SignOutButton onDone={close} />
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              <Link
                href="/sign-in"
                onClick={close}
                className={buttonVariants({ variant: "outline", size: "lg" })}
              >
                Log in
              </Link>
              <Link
                href="/sign-up"
                onClick={close}
                className={buttonVariants({
                  size: "lg",
                  className:
                    "bg-[#E4572E] text-white hover:bg-[#C94A26] dark:bg-[#E4572E] dark:hover:bg-[#C94A26]",
                })}
              >
                Sign up free
              </Link>
            </div>
          )}
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
