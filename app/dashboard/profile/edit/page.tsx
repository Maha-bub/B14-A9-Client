import Link from "next/link"
import { ArrowLeft, TriangleAlert } from "lucide-react"

import { updateProfileAction } from "../actions"
import { AuthToast } from "@/components/auth/auth-toast"
import { SubmitButton } from "@/components/auth/submit-button"
import { getRoleMeta } from "@/components/layout/session-user"
import { cn } from "@/lib/utils"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { buttonVariants } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { requireSessionUser } from "@/lib/dashboard-guard"

export default async function EditProfilePage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string | string[] }>
}) {
  const params = await searchParams
  const error = typeof params.error === "string" ? params.error : undefined

  const user = await requireSessionUser("/dashboard/profile/edit")
  const role = getRoleMeta(user.role)
  const RoleIcon = role.icon

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 lg:py-14">
      <Link
        href="/dashboard/profile"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Back to profile
      </Link>

      <h1 className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
        Edit profile info
      </h1>
      <p className="mt-2 max-w-xl text-base leading-relaxed text-muted-foreground">
        Update the name and photo shown across PizzaHub. Your email and role are
        managed separately.
      </p>

      {error && (
        <>
          <Alert variant="destructive" className="mt-6">
            <TriangleAlert aria-hidden />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
          <AuthToast
            type="error"
            title="Profile update failed"
            description={error}
          />
        </>
      )}

      <form
        action={updateProfileAction}
        className="mt-8 space-y-5 rounded-2xl bg-card p-6 text-card-foreground shadow-sm ring-1 ring-foreground/10 sm:p-8"
      >
        <div className="space-y-2">
          <Label htmlFor="name">Full name</Label>
          <Input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Enter your name"
            defaultValue={user.name}
            required
            className="h-10"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="image">Profile photo URL</Label>
          <Input
            id="image"
            name="image"
            type="text"
            inputMode="url"
            autoComplete="off"
            placeholder="Enter image URL (optional)"
            defaultValue={user.image ?? ""}
            className="h-10"
          />
          <p className="text-xs text-muted-foreground">
            Paste a direct link to an image, or leave empty to remove your
            photo.
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Email address</Label>
          <Input
            id="email"
            type="email"
            value={user.email}
            disabled
            readOnly
            className="h-10"
          />
          <p className="text-xs text-muted-foreground">
            Email cannot be changed here.
          </p>
        </div>

        <div className="space-y-2">
          <span className="text-sm font-medium">Role</span>
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E4572E]/10 px-2.5 py-1 text-xs font-semibold text-[#E4572E]">
              <RoleIcon className="size-3.5" aria-hidden />
              {role.label}
            </span>
          </div>
          <p className="text-xs text-muted-foreground">
            Your role is assigned by PizzaHub and cannot be changed here.
          </p>
        </div>

        <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
          <Link
            href="/dashboard/profile"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-11 w-full px-6 sm:w-auto"
            )}
          >
            Cancel
          </Link>
          <SubmitButton
            label="Save changes"
            pendingLabel="Saving…"
            className="h-11 w-full bg-[#E4572E] px-6 text-white hover:bg-[#C94A26] sm:w-auto dark:bg-[#E4572E] dark:hover:bg-[#C94A26]"
          />
        </div>
      </form>
    </div>
  )
}
