"use client"

import * as React from "react"
import Link from "next/link"
import { ChefHat, Mail, User, UtensilsCrossed } from "lucide-react"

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
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"

const roleCopy = {
    customer: "Order from local pizzerias in minutes — no storefront needed.",
    vendor: "Sell your slices — set up a PizzaHub vendor storefront.",
} as const

type Role = keyof typeof roleCopy

export default function SignUpPage() {
    const [role, setRole] = React.useState<Role>("customer")

    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault()
        // TODO(step-2): authClient.signUp.email({ name, email, password, requestedRole: role })
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-xl">Create your PizzaHub account</CardTitle>
                <CardDescription>
                    Join to order wood-fired pizza, or sell your own slices.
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
                        <Label htmlFor="name">Full name</Label>
                        <IconInput
                            id="name"
                            name="name"
                            type="text"
                            autoComplete="name"
                            placeholder="Jane Doe"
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
                            placeholder="jane@example.com"
                            required
                            icon={Mail}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="role">I am a</Label>
                        <Select
                            name="requestedRole"
                            defaultValue="customer"
                            value={role}
                            onValueChange={(value) => {
                                if (value === "customer" || value === "vendor") {
                                    setRole(value)
                                }
                            }}
                        >
                            <SelectTrigger id="role" className="h-10 w-full">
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
                            {roleCopy[role]}
                        </p>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="password">Password</Label>
                        <PasswordInput
                            id="password"
                            name="password"
                            autoComplete="new-password"
                            placeholder="Create a password"
                            required
                            minLength={8}
                        />
                    </div>
                    <div className="flex items-start gap-2.5">
                        <Checkbox id="terms" className="mt-0.5" />
                        <Label
                            htmlFor="terms"
                            className="text-sm font-normal text-muted-foreground"
                        >
                            I agree to the terms and privacy policy.
                        </Label>
                    </div>
                    <Button
                        type="submit"
                        size="lg"
                        className="w-full bg-[#E4572E] text-white hover:bg-[#C94A26] dark:bg-[#E4572E] dark:hover:bg-[#C94A26]"
                    >
                        Create account
                    </Button>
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
