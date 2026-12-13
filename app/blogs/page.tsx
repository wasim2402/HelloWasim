import type { Metadata } from "next"
import { PORTFOLIO_SITE_URL } from "@/lib/blog"
import { JournalLanding } from "@/components/blog/JournalLanding"

export const metadata: Metadata = {
  title: "Journal & Writings — Wasim Aktar",
  description:
    "Exploring engineering, artificial intelligence, product thinking and everything I learn while building.",
  alternates: {
    canonical: `${PORTFOLIO_SITE_URL}/blogs`,
  },
  openGraph: {
    type: "website",
    url: `${PORTFOLIO_SITE_URL}/blogs`,
    title: "Thoughts, experiments & things worth sharing — Wasim Aktar",
    description:
      "Exploring engineering, artificial intelligence, product thinking and everything I learn while building.",
    images: [
      {
        url: `${PORTFOLIO_SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Wasim Aktar — Engineering Journal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Thoughts, experiments & things worth sharing — Wasim Aktar",
    description:
      "Exploring engineering, artificial intelligence, product thinking and everything I learn while building.",
    images: [`${PORTFOLIO_SITE_URL}/og-image.png`],
  },
}

export default function BlogsPage() {
  return <JournalLanding />
}
