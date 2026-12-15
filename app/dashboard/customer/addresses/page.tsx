import { AddressesView } from "@/components/addresses/addresses-view"
import { requireDashboardRole } from "@/lib/dashboard-guard"
import type { Address } from "@/lib/api"
import { serverGet } from "@/lib/api-server"

export default async function CustomerAddressesPage() {
  await requireDashboardRole("customer")

  const result = await serverGet<Address[]>("/api/users/me/addresses")
  const addresses = result?.success ? (result.data ?? []) : []

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:py-14">
      <h1 className="text-3xl font-semibold tracking-tight">Saved addresses</h1>
      <p className="mt-2 max-w-xl text-base leading-relaxed text-muted-foreground">
        Manage your delivery addresses so checkout stays fast and one-tap.
      </p>
      <div className="mt-8">
        <AddressesView addresses={addresses} />
      </div>
    </div>
  )
}
