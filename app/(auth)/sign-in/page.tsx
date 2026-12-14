"use client"

import * as React from "react"
import Link from "next/link"
import { Mail } from "lucide-react"

import { GoogleAuthButton } from "@/components/auth/google-auth-button"
import { IconInput } from "@/components/auth/icon-input"
import { PasswordInput } from "@/components/auth/password-input"
import { Button } from "@/components/ui/button"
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

export default function SignInPage() {
    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault()
        // TODO(step-2): authClient.signIn.email({ email, password, rememberMe })
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-xl">Welcome back</CardTitle>
                <CardDescription>
                    Sign in to track orders and reorder your favourites.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
                <GoogleAuthButton />
                <div className="flex items-center gap-3">
                    <Separator className="flex-1" />
                    <span className="text-xs text-muted-foreground">
                        or continue with email
                    </span>
                    <Separator className="flex-1" />
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <IconInput
                            id="email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            placeholder="jane@example.com"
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
                            placeholder="Your password"
                            required
                        />
                    </div>
                    <div className="flex items-center gap-2.5">
                        <Checkbox id="remember" />
                        <Label
                            htmlFor="remember"
                            className="text-sm font-normal text-muted-foreground"
                        >
                            Remember me for 30 days
                        </Label>
                    </div>
                    <Button
                        type="submit"
                        size="lg"
                        className="w-full bg-[#E4572E] text-white hover:bg-[#C94A26] dark:bg-[#E4572E] dark:hover:bg-[#C94A26]"
                    >
                        Sign in
                    </Button>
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
