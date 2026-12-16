import { betterAuth } from "better-auth"
import { MongoClient } from "mongodb"
import { mongodbAdapter } from "@better-auth/mongo-adapter"
import { nextCookies } from "better-auth/next-js"

/**
 * Serverless-resilient Mongo client + auth instance.
 *
 * On Vercel, a warm function's MongoClient can end up permanently closed
 * (driver: once closed, its topology is discarded and every operation
 * fails with "Topology is closed" until the instance is recycled). Cache
 * client + auth on globalThis and recreate them whenever the cached
 * client's topology is gone, so a poisoned instance self-heals instead of
 * failing sign-in/sign-up/session reads indefinitely.
 */
type AuthGlobals = {
  __phMongoClient?: MongoClient
  __phAuth?: ReturnType<typeof buildAuth>
}

const globals = globalThis as unknown as AuthGlobals

function isClientClosed(client: MongoClient): boolean {
  // The driver sets `topology` to undefined only when the client is closed
  // (see MongoClient._close); a live client always has one from construction.
  const topology = (client as unknown as { topology?: unknown }).topology
  return topology === undefined
}

function getMongoClient(): MongoClient {
  const cached = globals.__phMongoClient
  if (cached && !isClientClosed(cached)) {
    return cached
  }
  const client = new MongoClient(process.env.MONGODB_CLIENT_URI as string, {
    maxPoolSize: 10,
    serverSelectionTimeoutMS: 10000,
  })
  globals.__phMongoClient = client
  // Force auth rebuild against the fresh client.
  globals.__phAuth = undefined
  return client
}

function buildAuth(client: MongoClient) {
  const db = client.db("pizzaHub")

  return betterAuth({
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
}

/** Returns a live auth instance, recreating client+auth if the cached Mongo client was closed. */
export function getAuth(): ReturnType<typeof buildAuth> {
  const client = getMongoClient()
  if (!globals.__phAuth) {
    globals.__phAuth = buildAuth(client)
  }
  return globals.__phAuth
}

/** Initial instance (kept for type inference in auth-client and back-compat). */
export const auth = getAuth()

/** Database handle of the initially created client (kept for back-compat). */
export const db = getMongoClient().db("pizzaHub")
