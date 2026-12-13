import type { Metadata } from "next"
import { notFound } from "next/navigation"
import {
  PORTFOLIO_SITE_URL,
  getAdjacentPosts,
  getAllPosts,
  getPostBySlug,
  getRelatedPosts,
} from "@/lib/blog"
import { ArticleReader } from "@/components/blog/ArticleReader"

interface PageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)

  if (!post) {
    return {
      title: "Article Not Found — Wasim Aktar",
    }
  }

  const canonicalUrl = `${PORTFOLIO_SITE_URL}/blog/${post.slug}`

  return {
    title: `${post.title} — Wasim Aktar`,
    description: post.excerpt,
    keywords: post.tags.join(", "),
    authors: [{ name: post.author.name }],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "article",
      url: canonicalUrl,
      title: post.title,
      description: post.excerpt,
      publishedTime: post.publishedTime,
      authors: [post.author.name],
      tags: post.tags,
      siteName: "Wasim Aktar Portfolio",
      images: [
        {
          url: `${PORTFOLIO_SITE_URL}/og-image.png`,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [`${PORTFOLIO_SITE_URL}/og-image.png`],
    },
  }
}

export default async function BlogArticlePage({ params }: PageProps) {
  const { slug } = await params
  const post = getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const { previous, next } = getAdjacentPosts(post.slug)
  const related = getRelatedPosts(post, 3)

  return (
    <ArticleReader
      post={post}
      previous={previous}
      next={next}
      related={related}
    />
  )
}
