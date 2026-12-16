import { headers } from "next/headers"
import Link from "next/link"
import { redirect } from "next/navigation"
import { Mail, TriangleAlert } from "lucide-react"

import { signInAction } from "../actions"
import { AuthToast } from "@/components/auth/auth-toast"
import { GoogleAuthButton } from "@/components/auth/google-auth-button"
import { IconInput } from "@/components/auth/icon-input"
import { PasswordInput } from "@/components/auth/password-input"
import { SubmitButton } from "@/components/auth/submit-button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { getAuth } from "@/lib/auth"
import { getSafeCallbackUrl } from "@/lib/safe-callback"

export default async function SignInPage({
  searchParams,
}: {
  searchParams: Promise<{
    error?: string | string[]
    callbackURL?: string | string[]
  }>
}) {
  const params = await searchParams
  // Better Auth may append its own &error=<code> to our ?error=<message>,
  // making this an array — show our (first) message.
  const error =
    typeof params.error === "string"
      ? params.error
      : Array.isArray(params.error)
        ? params.error[0]
        : undefined
  const callbackURL = getSafeCallbackUrl(params.callbackURL)

  const auth = getAuth()
  const session = await auth.api.getSession({
    headers: await headers(),
  })
  if (session) {
    redirect(params.callbackURL ? callbackURL : "/dashboard")
  }

  return (
    <Card className="w-full min-w-0">
      <CardHeader>
        <CardTitle className="text-lg sm:text-xl">Welcome back</CardTitle>
        <CardDescription>
          Sign in to track orders and reorder your favourites.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 sm:space-y-5">
        <GoogleAuthButton callbackURL={callbackURL} returnPath="/sign-in" />
        <div className="flex items-center gap-3">
          <Separator className="min-w-0 flex-1" />
          <span className="shrink-0 text-xs whitespace-nowrap text-muted-foreground">
            or continue with email
          </span>
          <Separator className="min-w-0 flex-1" />
        </div>
        {error && (
          <>
            <Alert variant="destructive">
              <TriangleAlert aria-hidden />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
            <AuthToast
              type="error"
              title="Sign-in failed"
              description={error}
            />
          </>
        )}
        <form action={signInAction} className="space-y-4">
          <input type="hidden" name="callbackURL" value={callbackURL} />
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <IconInput
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="Enter your email"
              required
              icon={Mail}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <PasswordInput
              id="password"
              name="password"
              autoComplete="current-password"
              placeholder="Enter your password"
              required
            />
          </div>
          <div className="flex items-center gap-2.5">
            <Checkbox id="remember" name="rememberMe" />
            <Label
              htmlFor="remember"
              className="min-w-0 flex-1 text-sm font-normal text-muted-foreground"
            >
              Remember me for 30 days
            </Label>
          </div>
          <SubmitButton label="Sign in" pendingLabel="Signing in…" />
        </form>
        <p className="text-center text-sm text-muted-foreground">
          New to PizzaHub?{" "}
          <Link
            href="/sign-up"
            className="font-medium text-[#E4572E] hover:underline"
          >
            Create an account
          </Link>
        </p>
      </CardContent>
    </Card>
  )
}
