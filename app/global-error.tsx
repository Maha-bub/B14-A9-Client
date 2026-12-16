"use client"

import * as React from "react"
import Link from "next/link"

/**
 * Last-resort error page for failures in the root layout itself (above
 * app/error.tsx), e.g. a transient database failure while reading the
 * session in the Header. Replaces the root layout, so it must render its
 * own <html>/<body> and cannot rely on app providers.
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  React.useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          fontFamily:
            "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
          background: "#ffffff",
          color: "#1a1a1a",
        }}
      >
        <main
          style={{
            minHeight: "70vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            padding: "4rem 1rem",
          }}
        >
          <div
            style={{
              fontSize: "2rem",
              lineHeight: 1,
              color: "#E4572E",
              fontWeight: 700,
            }}
            aria-hidden
          >
            ⚠
          </div>
          <h1
            style={{
              marginTop: "1.25rem",
              fontSize: "1.75rem",
              fontWeight: 600,
              letterSpacing: "-0.02em",
              textWrap: "balance",
            }}
          >
            Something went wrong
          </h1>
          <p
            style={{
              marginTop: "0.75rem",
              maxWidth: "28rem",
              lineHeight: 1.6,
              color: "#666666",
            }}
          >
            PizzaHub hit a server error while loading this page. Please try
            again in a moment.
          </p>
          <div
            style={{
              marginTop: "2rem",
              display: "flex",
              flexWrap: "wrap",
              gap: "0.75rem",
              justifyContent: "center",
            }}
          >
            <button
              type="button"
              onClick={() => reset()}
              style={{
                height: "2.75rem",
                padding: "0 1.5rem",
                borderRadius: "0.5rem",
                border: "none",
                background: "#E4572E",
                color: "#ffffff",
                fontSize: "0.95rem",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Try again
            </button>
            <Link
              href="/"
              style={{
                height: "2.75rem",
                padding: "0 1.5rem",
                borderRadius: "0.5rem",
                border: "1px solid #d9d9d9",
                color: "#1a1a1a",
                fontSize: "0.95rem",
                fontWeight: 600,
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                background: "#ffffff",
              }}
            >
              Go home
            </Link>
          </div>
        </main>
      </body>
    </html>
  )
}
