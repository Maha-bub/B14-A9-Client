import { headers } from "next/headers"

import { TokenBootstrap } from "@/components/auth/token-bootstrap"
import { DashboardPageHeader } from "@/components/dashboard/dashboard-page-header"
import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar"
import type { SessionUser } from "@/components/layout/session-user"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { getAuth } from "@/lib/auth"

export default async function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const auth = getAuth()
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
    <SidebarProvider className="min-h-[calc(100svh-4rem)]">
      <TokenBootstrap />
      <DashboardSidebar user={user} />
      <SidebarInset className="min-w-0">
        <DashboardPageHeader user={user} />
        {children}
      </SidebarInset>
    </SidebarProvider>
  )
}
