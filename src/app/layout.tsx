import type React from "react"
import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { Navigation } from "@/components/shared/layout/navigation"
import { Footer } from "@/components/shared/layout/footer"
import { ThemeProvider } from "@/components/shared/layout/theme-provider"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  metadataBase: new URL("https://buildtech.vercel.app"),
  title: {
    default: "BuildTech - Custom PC Components & Builder",
    template: "%s | BuildTech",
  },
  description:
    "Premium computer components and custom PC building services. Shop processors, graphics cards, motherboards, and more. Build your dream gaming or workstation PC with expert guidance.",
  keywords: [
    "PC components",
    "custom PC builder",
    "gaming PC",
    "computer parts",
    "graphics cards",
    "processors",
    "AMD",
    "Intel",
    "NVIDIA",
  ],
  authors: [{ name: "BuildTech" }],
  creator: "BuildTech",
  publisher: "BuildTech",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://buildtech.vercel.app",
    siteName: "BuildTech",
    title: "BuildTech - Custom PC Components & Builder",
    description:
      "Premium computer components and custom PC building services. Build your dream gaming or workstation PC with expert guidance.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "BuildTech - Custom PC Components",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BuildTech - Custom PC Components & Builder",
    description:
      "Premium computer components and custom PC building services. Build your dream gaming or workstation PC.",
    images: ["/og-image.jpg"],
    creator: "@buildtech",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
    yandex: "your-yandex-verification-code",
  },
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "BuildTech",
              url: "https://buildtech.vercel.app",
              logo: "https://buildtech.vercel.app/logo.png",
              description: "Premium computer components and custom PC building services",
              address: {
                "@type": "PostalAddress",
                addressCountry: "US",
              },
              sameAs: [
                "https://twitter.com/buildtech",
                "https://facebook.com/buildtech",
                "https://instagram.com/buildtech",
              ],
            }),
          }}
        />
      </head>
      <body className={`font-sans antialiased flex flex-col min-h-screen`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <Navigation />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
