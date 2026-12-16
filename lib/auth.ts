import { betterAuth } from "better-auth"
import { MongoClient } from "mongodb"
import { mongodbAdapter } from "@better-auth/mongo-adapter"
import { nextCookies } from "better-auth/next-js"
const client = new MongoClient(process.env.MONGODB_CLIENT_URI as string)
export const db = client.db("pizzaHub")

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL ?? process.env.BETTER_AUTH_BASE_URL,

  user: {
    additionalFields: {
      role: {
        type: ["customer", "vendor", "admin"],
        input: false,
        defaultValue: "customer",
      },
      requestedRole: {
        type: ["customer", "vendor", "admin"],
        required: true,
        input: true,
        defaultValue: "customer",
      },
    },
  },
  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          // Public registration may only create customers or vendors.
          // Admin is never granted here — admins are promoted server-side
          // (direct MongoDB update). Social sign-ups supply no
          // requestedRole and default to customer.
          const requestedRole =
            user.requestedRole === "vendor" ? "vendor" : "customer"

          return {
            data: {
              ...user,
              requestedRole,
              role: requestedRole,
            },
          }
        },
      },
    },
  },
  account: {
    accountLinking: {
      // Google emails are verified by Google, so allow linking a Google
      // sign-in to an existing email/password account with the same email
      // instead of failing with `unable_to_link_account`.
      enabled: true,
      trustedProviders: ["google"],
    },
  },
  emailAndPassword: {
    enabled: true,
    autoSignIn: true,
    // Password policy (enforced server-side on sign-up): minimum 6
    // characters. Uppercase+lowercase complexity is enforced in the
    // sign-up Server Action and the form (see app/(auth)/actions.ts).
    minPasswordLength: 6,
    maxPasswordLength: 128,
  },

  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },
  database: mongodbAdapter(db, {
    client,
  }),
  plugins: [nextCookies()],
})
