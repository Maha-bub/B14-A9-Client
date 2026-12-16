export type ProductStatus = "pending" | "approved" | "rejected"

export type Product = {
  _id: string
  name: string
  description: string
  image: string
  price: number
  oldPrice: number | null
  rating: number
  reviews: number
  deliveryTime: string
  location: string | null
  isVeg: boolean
  isAvailable?: boolean
  badge: string | null
  categories: string[]
  vendorId?: string
  vendorName?: string
  status?: ProductStatus
  rejectionReason?: string | null
  createdAt: string
  updatedAt: string
}

export type OrderStatus = "pending" | "accepted" | "completed" | "cancelled"

export type OrderItem = {
  productId: string
  name: string
  image: string
  price: number
  quantity: number
  lineTotal: number
}

export type Order = {
  _id: string
  checkoutId: string
  customerId: string
  customerName: string
  customerEmail: string
  vendorId: string
  vendorName: string
  items: OrderItem[]
  total: number
  status: OrderStatus
  paymentMethod: string
  delivery: {
    name: string
    phone: string
    address: string
  }
  createdAt: string
  updatedAt: string
}

export type Address = {
  _id: string
  userId: string
  label: string
  address: string
  phone: string
  createdAt: string
  updatedAt: string
}

export type AdminUser = {
  _id: string
  name: string
  email: string
  image: string | null
  role: string
  requestedRole?: string
  emailVerified: boolean
  isPremium?: boolean
  createdAt: string
  updatedAt: string
}

export type PlatformStats = {
  users: { total: number; customers: number; vendors: number; admins: number }
  products: {
    total: number
    pending: number
    approved: number
    rejected: number
  }
  orders: {
    total: number
    pending: number
    accepted: number
    completed: number
    cancelled: number
  }
}

export type CurrentUser = {
  id: string
  name: string
  email: string
  image: string | null
  emailVerified: boolean
  role: string
  isPremium: boolean
  premiumSince: string | null
  createdAt: string
  updatedAt: string
}

export type ApiMeta = {
  page: number
  limit: number
  total: number
  totalPages: number
}

export type ApiResponse<T> = {
  success: boolean
  message: string
  data?: T
  meta?: ApiMeta
}

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "https://b14-a9-server-eta.vercel.app"

/** Browser-side call to the Express backend, forwarding the session cookie. */
export async function clientApi<T>(
  path: string,
  init: RequestInit = {}
): Promise<{ status: number; body: ApiResponse<T> }> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...(init.headers ?? {}),
    },
  })
  const body = (await response.json().catch(() => ({
    success: false,
    message: "Request failed",
  }))) as ApiResponse<T>
  return { status: response.status, body }
}

/** Clears the backend JWT httpOnly cookie (best-effort, never throws). */
export async function clearAccessToken(): Promise<void> {
  try {
    // Allow the next login in this tab to request a fresh JWT.
    window.sessionStorage.removeItem("ph-jwt-requested")
  } catch {
    // Non-browser environment — ignore.
  }
  try {
    await fetch(`${API_BASE_URL}/api/auth/logout`, {
      method: "POST",
      credentials: "include",
    })
  } catch {
    // Stateless tokens expire on their own; nothing else to do.
  }
}

export function formatMoney(value: number): string {
  return `$${value.toFixed(2)}`
}

export function formatDate(value: string | Date | null | undefined): string {
  if (!value) {
    return "—"
  }
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value))
}
