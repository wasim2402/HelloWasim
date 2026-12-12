import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Playfair_Display, Instrument_Serif } from "next/font/google"
import "@fontsource/bebas-neue/400.css"
import "@fontsource/manrope/400.css"
import "@fontsource/manrope/500.css"
import "@fontsource/manrope/600.css"
import "@fontsource/manrope/700.css"
import "@fontsource/manrope/800.css"

import "./globals.css"
import "@/lib/transitions/ui-generation.css"
import "@/lib/transitions/text-image-generation.css"
import { ThemeProvider } from "@/components/ThemeProvider"
import { Toaster } from "@/components/base/toast/toast"
import { Analytics } from "@vercel/analytics/next"

const playfair = Playfair_Display({ subsets: ["latin"], weight: "700", variable: "--font-playfair" })
const instrument = Instrument_Serif({ weight: "400", style: ["normal", "italic"], subsets: ["latin"], variable: "--font-instrument" })

export const metadata: Metadata = {
  metadataBase: new URL("https://hello-wasim.vercel.app"),
  title: "Wasim Aktar - Portfolio",
  description:
    "Modern portfolio website showcasing full-stack development and UI/UX design skills. Built with Next.js, React, and Tailwind CSS.",
  keywords: "portfolio, full-stack developer, UI/UX designer, React, Next.js, web development, Wasim Aktar",
  authors: [{ name: "Wasim Aktar" }],
  creator: "Wasim Aktar",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://hello-wasim.vercel.app",
    title: "Wasim Aktar — Software Engineer",
    description: "Building digital experiences with code & creativity.",
    siteName: "Wasim Aktar Portfolio",
    images: [
      {
        url: "https://hello-wasim.vercel.app/og-image.png",
        secureUrl: "https://hello-wasim.vercel.app/og-image.png",
        width: 1200,
        height: 630,
        alt: "Wasim Aktar — Software Engineer",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Wasim Aktar — Software Engineer",
    description: "Building digital experiences with code & creativity.",
    images: ["https://hello-wasim.vercel.app/og-image.png"],
    creator: "@wasimaktar",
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

}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${GeistSans.className} ${GeistMono.variable} ${playfair.variable} ${instrument.variable} antialiased`}
        suppressHydrationWarning
      >
        <ThemeProvider>
          <div className="relative z-10">
            {children}
          </div>
          <Toaster position="bottom-left" className="dark" />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
