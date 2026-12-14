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
      },
    },
  },
  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          const requestedRole = user.requestedRole

          return {
            data: {
              ...user,
              // Grant the requested role directly (customer / vendor / admin).
              role:
                requestedRole === "vendor"
                  ? "vendor"
                  : requestedRole === "admin"
                    ? "admin"
                    : "customer",
            },
          }
        },
      },
    },
  },
  emailAndPassword: {
    enabled: true,
    autoSignIn: true,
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
