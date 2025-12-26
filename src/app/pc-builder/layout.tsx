import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Custom PC Builder Tool",
  description:
    "Build your perfect custom PC with our interactive PC builder. Real-time compatibility checking, performance estimates, and expert recommendations.",
  openGraph: {
    title: "Custom PC Builder Tool | BuildTech",
    description:
      "Build your perfect custom PC with our interactive PC builder. Real-time compatibility checking and performance estimates.",
    url: "https://buildtech.vercel.app/pc-builder",
  },
}

export default function PCBuilderLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
