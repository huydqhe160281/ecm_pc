import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Computer Components & PC Parts",
  description:
    "Shop premium computer components including processors, graphics cards, storage, cooling, and more. Free shipping on orders over $100.",
  openGraph: {
    title: "Computer Components & PC Parts | BuildTech",
    description: "Shop premium computer components including processors, graphics cards, storage, cooling, and more.",
    url: "https://buildtech.vercel.app/products",
  },
}

export default function ProductsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
