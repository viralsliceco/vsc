import { Geist, Geist_Mono, Anton } from "next/font/google"

import "@workspace/ui/globals.css"
import { Providers } from "@/components/providers"
import { MetaPixel } from "@/components/meta-pixel"

import { Analytics } from "@vercel/analytics/next"
import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google"
import { Metadata, Viewport } from "next"
import { Suspense } from "react"

const GA_ID = process.env.NEXT_PUBLIC_GA_ID
// Google Tag Manager container (Google Ads). Public id, so a hardcoded fallback
// keeps the tag live even if the env var is never set on Vercel.
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "GTM-M8F7GV96"

const fontSans = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
  display: 'swap',
  preload: true,
})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: 'swap',
  preload: false,
})

const fontAnton = Anton({
  subsets: ["latin"],
  variable: "--font-anton",
  weight: "400",
  display: 'swap',
  preload: true,
})

export const metadata: Metadata = {
  title: {
    default: "Short-Form Video Agency in Columbus, Ohio | Viral Slice Co.",
    template: "%s | Viral Slice Co."
  },
  description: "Viral Slice Co. is a short-form video agency in Columbus, Ohio. Strategy, scripting, production and editing for TikTok, Reels and Shorts. Our clients' content earns 85M+ monthly views. Get a free 15-minute content teardown.",
  keywords: [
    "short form video agency",
    "video marketing agency",
    "social media video agency",
    "video production company columbus",
    "video marketing agency columbus",
    "tiktok marketing agency",
    "instagram reels agency",
    "youtube shorts agency",
    "video content agency",
    "columbus ohio video agency"
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://viralsliceco.com",
    siteName: "Viral Slice Co.",
    title: "Short-Form Video Agency in Columbus, Ohio | Viral Slice Co.",
    description: "Viral Slice Co. is a short-form video agency in Columbus, Ohio. Strategy, scripting, production and editing for TikTok, Reels and Shorts. Our clients' content earns 85M+ monthly views. Get a free 15-minute content teardown.",
    images: [
      {
        url: "/vsc-large.png",
        width: 1200,
        height: 630,
        alt: "Viral Slice Co. - Short-Form Video Agency in Columbus, Ohio",
        type: "image/png",
      }
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@viralsliceco",
    creator: "@viralsliceco",
    title: "Short-Form Video Agency in Columbus, Ohio | Viral Slice Co.",
    description: "Short-form video that sells: strategy, production and editing for TikTok, Reels and Shorts. 85M+ monthly views for our clients.",
    images: [
      {
        url: "/vsc-large.png",
        alt: "Viral Slice Co. - Short-Form Video Agency in Columbus, Ohio",
      }
    ],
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
  alternates: {
    canonical: "https://viralsliceco.com",
  },
  metadataBase: new URL("https://viralsliceco.com"),
  icons: {
    icon: [
      { url: "/icons/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/icons/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    other: [
      {
        rel: "android-chrome-192x192",
        url: "/icons/android-chrome-192x192.png",
      },
      {
        rel: "android-chrome-512x512", 
        url: "/icons/android-chrome-512x512.png",
      },
    ],
  },
  manifest: "/icons/site.webmanifest",
  authors: [{ name: "Viral Slice Co.", url: "https://viralsliceco.com" }],
  creator: "Viral Slice Co.",
  publisher: "Viral Slice Co.",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  category: "marketing",
  classification: "Business",
  applicationName: "Viral Slice Co.",
  appleWebApp: {
    capable: true,
    title: "Viral Slice Co.",
    statusBarStyle: "black-translucent",
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  },
  other: {
    "msapplication-TileColor": "#000000",
    "msapplication-config": "/icons/browserconfig.xml",
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${fontSans.variable} ${fontMono.variable} ${fontAnton.variable} font-sans antialiased `}
      >
        <Providers>
          {/* Suspense required because MetaPixel uses useSearchParams */}
          <Suspense fallback={null}>
            <MetaPixel />
          </Suspense>
          {children}
          <Analytics />
        </Providers>
        {/* Google Analytics 4 — only renders when NEXT_PUBLIC_GA_ID is set so
            local dev / preview deploys don't pollute production data. */}
        {GA_ID && <GoogleAnalytics gaId={GA_ID} />}
        {/* Google Tag Manager — loads the Google Ads tag on every page. */}
        <GoogleTagManager gtmId={GTM_ID} />
      </body>
    </html>
  )
}
