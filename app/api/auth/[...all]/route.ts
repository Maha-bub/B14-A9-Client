import { getAuth } from "@/lib/auth"

/**
 * Per-request handler via getAuth() so a serverless instance whose Mongo
 * client was closed self-heals by recreating client + auth (see lib/auth.ts).
 */
export async function GET(request: Request) {
  return getAuth().handler(request)
}

export async function POST(request: Request) {
  return getAuth().handler(request)
}
