import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Shopping Cart",
  description: "Review your selected computer components and proceed to checkout.",
  robots: {
    index: false,
    follow: true,
  },
}

export default function CartLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
