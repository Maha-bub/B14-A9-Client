import { headers } from "next/headers"
import Link from "next/link"
import { redirect } from "next/navigation"
import {
    ChefHat,
    Mail,
    TriangleAlert,
    User,
    UtensilsCrossed,
} from "lucide-react"

import { signUpAction } from "../actions"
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
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { getAuth } from "@/lib/auth"

export default async function SignUpPage({
    searchParams,
}: {
    searchParams: Promise<{ error?: string | string[] }>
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

    const auth = getAuth()
    const session = await auth.api.getSession({
        headers: await headers(),
    })
    if (session) {
        redirect("/dashboard")
    }

    return (
        <Card className="w-full min-w-0">
            <CardHeader>
                <CardTitle className="text-lg sm:text-xl">
                    Create your PizzaHub account
                </CardTitle>
                <CardDescription>
                    Join to order wood-fired pizza, or sell your own slices.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 sm:space-y-5">
                <GoogleAuthButton returnPath="/sign-up" />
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
                            title="Sign-up failed"
                            description={error}
                        />
                    </>
                )}
                <form action={signUpAction} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="name">Full name</Label>
                        <IconInput
                            id="name"
                            name="name"
                            type="text"
                            autoComplete="name"
                            placeholder="Enter your name"
                            required
                            icon={User}
                        />
                    </div>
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
                        <Label htmlFor="role">I am a</Label>
                        <Select name="requestedRole" defaultValue="customer">
                            <SelectTrigger id="role" className="h-10 w-full min-w-0">
                                <SelectValue placeholder="Select your role" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="customer">
                                    <UtensilsCrossed aria-hidden />
                                    Customer
                                </SelectItem>
                                <SelectItem value="vendor">
                                    <ChefHat aria-hidden />
                                    Vendor
                                </SelectItem>
                            </SelectContent>
                        </Select>
                        <p className="text-xs leading-relaxed text-muted-foreground">
                            Customers order from local pizzerias, vendors sell their slices.
                        </p>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="password">Password</Label>
                        <PasswordInput
                            id="password"
                            name="password"
                            autoComplete="new-password"
                            placeholder="Enter your password"
                            required
                            minLength={6}
                            pattern="(?=.*[a-z])(?=.*[A-Z]).+"
                            title="Password must be at least 6 characters and include at least one uppercase and one lowercase letter."
                        />
                        <p className="text-xs leading-relaxed text-muted-foreground">
                            At least 6 characters, including one uppercase and
                            one lowercase letter.
                        </p>
                    </div>
                    <div className="flex items-start gap-2.5">
                        <Checkbox id="terms" name="terms" className="mt-0.5" />
                        <Label
                            htmlFor="terms"
                            className="min-w-0 flex-1 text-sm leading-relaxed font-normal text-muted-foreground"
                        >
                            I agree to the terms and privacy policy.
                        </Label>
                    </div>
                    <SubmitButton
                        label="Create account"
                        pendingLabel="Creating account…"
                    />
                </form>
                <p className="text-center text-sm text-muted-foreground">
                    Already have an account?{" "}
                    <Link
                        href="/sign-in"
                        className="font-medium text-[#E4572E] hover:underline"
                    >
                        Sign in
                    </Link>
                </p>
            </CardContent>
        </Card>
    )
}
