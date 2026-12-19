"use client"

import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion"
import { PikaIcon } from "@pikaicons/react"
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpIcon,
  CheckTickCircleIcon,
  ClockIcon,
  CopyIcon,
  ExternalLinkSquareIcon,
  GithubIcon,
  LinkedinIcon,
  Share01Icon,
} from "@pikaicons/core-free"
import {
  CATEGORY_ACCENTS,
  PORTFOLIO_SITE_URL,
  type BlogAccentTone,
  type BlogPost,
  type BlogSectionBlock,
} from "@/lib/blog"
import { Avatar } from "@/components/base/avatar/avatar"
import { Chip } from "@/components/base/badges/chip"
import { Counter } from "@/components/base/badges/counter"
import { StatusDot } from "@/components/base/badges/status-dot"
import { Breadcrumb, BreadcrumbItem } from "@/components/base/breadcrumb/breadcrumb"
import { Button } from "@/components/base/buttons/button"
import { ButtonGroup, ButtonGroupItem } from "@/components/base/buttons/button-group"
import { Divider } from "@/components/base/divider/divider"
import { toast } from "@/components/base/toast/toast"
import { ArticleVisual } from "./ArticleVisual"
import { ArticleDiagram } from "./ArticleDiagram"
import { InteractiveArticleVisual } from "./InteractiveArticleVisual"
import { BlogCard } from "./BlogCard"

interface ArticleReaderProps {
  post: BlogPost
  previous: BlogPost | null
  next: BlogPost | null
  related: BlogPost[]
}

export function ArticleReader({
  post,
  previous,
  next,
  related,
}: ArticleReaderProps) {
  const prefersReducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  })

  const headings = useMemo(
    () =>
      post.sections.filter(
        (s): s is Extract<BlogSectionBlock, { type: "heading" | "subheading" }> =>
          s.type === "heading" || s.type === "subheading"
      ),
    [post.sections]
  )

  const [activeId, setActiveId] = useState<string>(headings[0]?.id ?? "")
  const [copiedLink, setCopiedLink] = useState(false)

  useEffect(() => {
    if (headings.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        }
      },
      { rootMargin: "-18% 0px -68% 0px" }
    )

    for (const h of headings) {
      const el = document.getElementById(h.id)
      if (el) observer.observe(el)
    }

    return () => observer.disconnect()
  }, [headings])

  const canonicalUrl = `${PORTFOLIO_SITE_URL}/blog/${post.slug}`
  const accentMeta = CATEGORY_ACCENTS[post.category]

  const handleCopyLink = async () => {
    try {
      const shareTarget =
        typeof window !== "undefined" ? window.location.href : canonicalUrl
      await navigator.clipboard.writeText(shareTarget)
      setCopiedLink(true)
      toast.success("Article link copied", {
        description: "Ready to paste anywhere.",
      })
      setTimeout(() => setCopiedLink(false), 2000)
    } catch {
      toast.error("Copy failed", {
        description: "Please copy the URL from your browser address bar.",
      })
    }
  }

  const handleShare = async () => {
    const url =
      typeof window !== "undefined" ? window.location.href : canonicalUrl
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: post.title,
          text: post.excerpt,
          url,
        })
        return
      } catch {
        // Fallback to copy if share sheet is dismissed
      }
    }
    await handleCopyLink()
  }

  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" })
    }
  }

  const CopyGlyph = ({ className }: { className?: string }) => (
    <PikaIcon
      icon={copiedLink ? CheckTickCircleIcon : CopyIcon}
      size={14}
      className={className}
    />
  )

  const ShareGlyph = ({ className }: { className?: string }) => (
    <PikaIcon icon={Share01Icon} size={14} className={className} />
  )

  const BackToTopGlyph = ({ className }: { className?: string }) => (
    <PikaIcon icon={ArrowUpIcon} size={14} className={className} />
  )

  const accentHex = post.accent

  return (
    <div
      style={
        {
          "--color-accent-400": accentHex,
          "--color-accent-500": accentHex,
          "--color-accent-600": accentHex,
        } as React.CSSProperties
      }
      className="min-h-screen bg-white dark:bg-[#0B0B0C] text-[#111111] dark:text-[#F5F5F5] relative overflow-x-clip transition-colors duration-300 selection:bg-[#111111] selection:text-white dark:selection:bg-white dark:selection:text-[#111111]"
    >

      {/* Reading Progress Bar */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          className="fixed top-0 left-0 right-0 h-[2.5px] z-50 origin-left"
          style={{ scaleX, backgroundColor: post.accent }}
        />
      )}

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 md:px-12 pt-8 sm:pt-12 pb-24">
        {/* Top Navigation + Board UI Breadcrumb */}
        <header className="flex flex-wrap items-center justify-between gap-4 pb-6">
          <Breadcrumb className="w-auto">
            <BreadcrumbItem href="/">Portfolio</BreadcrumbItem>
            <BreadcrumbItem href="/blogs">Journal</BreadcrumbItem>
            <BreadcrumbItem current>{post.category}</BreadcrumbItem>
          </Breadcrumb>

          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#FAFAFA] hover:bg-neutral-100 border border-black/10 text-xs font-medium text-[#111111] dark:bg-[#151515] dark:hover:bg-[#1C1C1C] dark:border-[#292929] dark:text-[#F5F5F5] transition-colors"
          >
            <PikaIcon icon={ArrowLeftIcon} size={14} />
            All Articles
          </Link>
        </header>

        <Divider />

        {/* Article Hero Header */}
        <div className="pt-10 md:pt-12 pb-10 space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <Chip
              variant="caption"
              color={
                post.accentTone === "lime" ? "lime" : accentMeta.chipColor
              }
              className="text-[11px] uppercase tracking-[0.12em] px-2.5 py-1 border border-black/10 dark:border-white/10"
            >
              {post.category}
            </Chip>
            <Counter color="neutral" className="text-[11px]">
              {post.number}
            </Counter>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-[52px] font-semibold tracking-tight leading-[1.06] text-[#111111] dark:text-[#F5F5F5] max-w-4xl">
            {post.title}
          </h1>

          <p className="text-lg sm:text-xl text-[#737373] dark:text-[#A1A1A1] leading-relaxed max-w-3xl">
            {post.subtitle}
          </p>

          {/* Author & Metadata Strip */}
          <div className="pt-3 flex flex-wrap items-center justify-between gap-6">
            <div className="flex items-center gap-3.5">
              <Avatar
                size="lg"
                src={post.author.avatar}
                alt={post.author.name}
                className="border border-black/10 dark:border-[#292929]"
              />
              <div>
                <div className="text-sm font-semibold text-[#111111] dark:text-[#F5F5F5]">
                  {post.author.name}
                </div>
                <div className="text-xs text-[#737373] dark:text-[#A1A1A1]">{post.author.role}</div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5 text-xs text-[#737373] dark:text-[#A1A1A1]">
              <span className="inline-flex items-center gap-2">
                <StatusDot color="green" halo={false} />
                {post.date}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <PikaIcon icon={ClockIcon} size={13} />
                {post.readTime}
              </span>

              <ButtonGroup size="small" aria-label="Share controls">
                <ButtonGroupItem
                  size="small"
                  leadingIcon={CopyGlyph}
                  onClick={handleCopyLink}
                >
                  {copiedLink ? "Copied" : "Copy link"}
                </ButtonGroupItem>
                <ButtonGroupItem
                  size="small"
                  iconOnly
                  aria-label="Share article"
                  leadingIcon={ShareGlyph}
                  onClick={handleShare}
                />
              </ButtonGroup>
            </div>
          </div>

          {/* Cover Visualization */}
          <div className="pt-4">
            <ArticleVisual
              kind={post.visualKind}
              accent={post.accent}
              variant="cover"
              label={post.category.toUpperCase()}
            />
          </div>

          {/* Summary Telemetry Strip */}
          {post.metrics.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              {post.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl bg-[#151515] border border-[#292929] px-4 py-3 flex items-center justify-between"
                >
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#A1A1A1]">
                    {m.label}
                  </span>
                  <span
                    className="text-xs sm:text-sm font-mono font-semibold"
                    style={{ color: post.accent }}
                  >
                    {m.value}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <Divider />

        {/* Main Reading Body + Sticky TOC */}
        <div className="pt-12 md:pt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Reading Column */}
          <article className="lg:col-span-8 max-w-[68ch] space-y-6 font-manrope">
            {post.sections.map((block, index) => (
              <ArticleBlock
                key={`${post.slug}-block-${index}`}
                block={block}
                accent={post.accent}
                defaultTone={post.accentTone}
              />
            ))}

            {/* Article Tags */}
            <Divider className="pt-6" />
            <div className="pt-4 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono uppercase tracking-widest text-[#777] mr-2">
                  Topics:
                </span>
                {post.tags.map((tag) => (
                  <Chip
                    key={tag}
                    variant="caption"
                    color="neutral"
                    className="font-mono text-xs border border-[#292929]"
                  >
                    {tag}
                  </Chip>
                ))}
              </div>

              <Button
                variant="secondary"
                size="small"
                leadingIcon={BackToTopGlyph}
                onClick={scrollToTop}
              >
                Back to Top
              </Button>
            </div>

            {/* Compact Author Profile Card */}
            <section
              aria-label="About the author"
              className="mt-8 rounded-2xl bg-[#FAFAFA] dark:bg-[#151515] border border-black/[0.08] dark:border-[#292929] p-6 space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <Avatar
                    size="lg"
                    src={post.author.avatar}
                    alt={post.author.name}
                    className="border border-black/10 dark:border-[#292929]"
                  />
                  <div>
                    <div className="text-base font-semibold text-[#111111] dark:text-[#F5F5F5]">
                      {post.author.name}
                    </div>
                    <div className="text-xs text-[#737373] dark:text-[#A1A1A1]">
                      Software Engineer &middot; Frontend Engineering &middot; AI-Powered Product Development
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href="https://github.com/wasim2402"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Wasim Aktar GitHub"
                    className="w-9 h-9 rounded-xl bg-white dark:bg-[#1C1C1C] hover:bg-neutral-100 dark:hover:bg-[#242429] border border-black/10 dark:border-[#292929] flex items-center justify-center text-[#525252] hover:text-[#111111] dark:text-[#D4D4D8] dark:hover:text-white transition-colors"
                  >
                    <PikaIcon icon={GithubIcon} size={16} />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/wasim-aktar-aa7a5a256/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Wasim Aktar LinkedIn"
                    className="w-9 h-9 rounded-xl bg-white dark:bg-[#1C1C1C] hover:bg-neutral-100 dark:hover:bg-[#242429] border border-black/10 dark:border-[#292929] flex items-center justify-center text-[#525252] hover:text-[#111111] dark:text-[#D4D4D8] dark:hover:text-white transition-colors"
                  >
                    <PikaIcon icon={LinkedinIcon} size={16} />
                  </a>
                  <Link
                    href="/"
                    className="inline-flex items-center gap-1.5 px-3 h-9 rounded-xl bg-white dark:bg-[#1C1C1C] hover:bg-neutral-100 dark:hover:bg-[#242429] border border-black/10 dark:border-[#292929] text-xs font-medium text-[#111111] dark:text-[#F5F5F5] transition-colors"
                  >
                    Portfolio
                    <PikaIcon icon={ExternalLinkSquareIcon} size={13} />
                  </Link>
                </div>
              </div>

              <Divider />

              <p className="text-sm text-[#737373] dark:text-[#A1A1A1] leading-relaxed">
                Building thoughtful web interfaces and intelligent products using Next.js, React, TypeScript, and exploring Agentic AI workflows.
              </p>
            </section>
          </article>

          {/* Sticky Sidebar: Table of Contents & Share */}
          <aside className="lg:col-span-4 lg:sticky lg:top-10 space-y-6">
            {headings.length > 0 && (
              <div className="rounded-2xl bg-[#FAFAFA] dark:bg-[#151515] border border-black/[0.08] dark:border-[#292929] p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-[#737373] dark:text-[#A1A1A1]">
                    Contents
                  </span>
                  <StatusDot color="green" halo />
                </div>
                <Divider />
                <nav aria-label="Table of contents" className="space-y-1.5">
                  {headings.map((h) => {
                    const isActive = activeId === h.id
                    return (
                      <a
                        key={h.id}
                        href={`#${h.id}`}
                        className={`block py-1.5 text-sm leading-snug transition-colors border-l-2 pl-3 ${
                          h.type === "subheading" ? "ml-2 text-xs" : ""
                        } ${
                          isActive
                            ? "text-[#111111] dark:text-[#F5F5F5] font-medium"
                            : "text-[#737373] dark:text-[#A1A1A1] hover:text-[#111111] dark:hover:text-[#F5F5F5] border-transparent"
                        }`}
                        style={{
                          borderColor: isActive ? post.accent : "transparent",
                        }}
                      >
                        {h.text}
                      </a>
                    )
                  })}
                </nav>
              </div>
            )}

            <div className="rounded-2xl bg-[#FAFAFA] dark:bg-[#151515] border border-black/[0.08] dark:border-[#292929] p-5 space-y-3">
              <p className="text-xs font-medium text-[#737373] dark:text-[#A1A1A1]">
                Share Essay
              </p>
              <p className="text-xs text-[#737373] dark:text-[#A1A1A1] leading-relaxed">
                Found something useful? Copy the direct canonical URL below.
              </p>
              <ButtonGroup size="small" className="w-full">
                <ButtonGroupItem
                  size="small"
                  leadingIcon={CopyGlyph}
                  onClick={handleCopyLink}
                  className="flex-1"
                >
                  {copiedLink ? "Link Copied" : "Copy URL"}
                </ButtonGroupItem>
                <ButtonGroupItem
                  size="small"
                  iconOnly
                  aria-label="Share URL"
                  leadingIcon={ShareGlyph}
                  onClick={handleShare}
                />
              </ButtonGroup>

              <Divider />

              <button
                type="button"
                onClick={scrollToTop}
                className="w-full inline-flex items-center justify-center gap-1.5 py-1.5 text-xs text-[#737373] hover:text-[#111111] dark:text-[#A1A1A1] dark:hover:text-[#F5F5F5] transition-colors cursor-pointer"
              >
                <PikaIcon icon={ArrowUpIcon} size={12} />
                Back to top
              </button>
            </div>
          </aside>
        </div>

        {/* Previous / Next Navigation */}
        {(previous || next) && (
          <>
            <Divider className="mt-16" />
            <nav
              aria-label="Article navigation"
              className="pt-10 grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              {previous ? (
                <Link
                  href={`/blog/${previous.slug}`}
                  className="group rounded-2xl bg-[#FAFAFA] hover:bg-neutral-100 dark:bg-[#151515] dark:hover:bg-[#1C1C1C] border border-black/[0.08] dark:border-[#292929] p-5 transition-colors"
                >
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#737373] dark:text-[#A1A1A1] mb-2">
                    <PikaIcon
                      icon={ArrowLeftIcon}
                      size={12}
                      className="group-hover:-translate-x-0.5 transition-transform"
                    />
                    Previous
                  </span>
                  <div className="text-lg font-medium text-[#111111] dark:text-[#F5F5F5]">
                    {previous.title}
                  </div>
                </Link>
              ) : (
                <div />
              )}

              {next && (
                <Link
                  href={`/blog/${next.slug}`}
                  className="group rounded-2xl bg-[#FAFAFA] hover:bg-neutral-100 dark:bg-[#151515] dark:hover:bg-[#1C1C1C] border border-black/[0.08] dark:border-[#292929] p-5 transition-colors md:text-right"
                >
                  <span className="inline-flex items-center justify-end gap-1.5 text-xs text-[#737373] dark:text-[#A1A1A1] mb-2">
                    Next
                    <PikaIcon
                      icon={ArrowRightIcon}
                      size={12}
                      className="group-hover:translate-x-0.5 transition-transform"
                    />
                  </span>
                  <div className="text-lg font-medium text-[#111111] dark:text-[#F5F5F5]">
                    {next.title}
                  </div>
                </Link>
              )}
            </nav>
          </>
        )}

        {/* Related Articles */}
        {related.length > 0 && (
          <section className="mt-16 space-y-8">
            <Divider />
            <div className="flex flex-wrap items-end justify-between gap-4 pt-2">
              <div>
                <p className="text-xs text-[#737373] dark:text-[#A1A1A1] mb-2">
                  Continue Reading
                </p>
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#111111] dark:text-[#F5F5F5]">
                  Related Essays
                </h2>
              </div>
              <Link
                href="/blogs"
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#55D6D0] hover:underline"
              >
                View Journal
                <PikaIcon icon={ArrowRightIcon} size={13} />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((item) => (
                <BlogCard key={item.slug} post={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}

function ArticleBlock({
  block,
  accent,
  defaultTone,
}: {
  block: BlogSectionBlock
  accent: string
  defaultTone: BlogAccentTone
}) {
  const [copiedCode, setCopiedCode] = useState(false)

  if (block.type === "heading") {
    return (
      <h2
        id={block.id}
        className="scroll-mt-12 pt-6 text-2xl sm:text-3xl font-semibold tracking-tight text-[#111111] dark:text-[#F5F5F5]"
      >
        {block.text}
      </h2>
    )
  }

  if (block.type === "subheading") {
    return (
      <h3
        id={block.id}
        className="scroll-mt-12 pt-4 text-xl font-medium tracking-tight text-[#111111] dark:text-[#F5F5F5]"
      >
        {block.text}
      </h3>
    )
  }

  if (block.type === "paragraph") {
    return (
      <p
        className={`text-base sm:text-[17px] leading-[1.78] ${
          block.bold
            ? "font-semibold text-[#111111] dark:text-[#F5F5F5]"
            : block.italic
              ? "italic text-[#737373] dark:text-[#A1A1A1]"
              : "text-[#3F3F46] dark:text-[#D4D4D8]"
        }`}
      >
        {block.strongPrefix && (
          <strong className="font-semibold text-[#111111] dark:text-[#F5F5F5] mr-1.5">
            {block.strongPrefix}
          </strong>
        )}
        {block.text}
      </p>
    )
  }

  if (block.type === "quote") {
    return (
      <blockquote
        className="my-8 border-l-2 pl-5 sm:pl-6 py-1 italic text-lg sm:text-xl leading-relaxed text-[#111111] dark:text-[#F5F5F5]"
        style={{ borderColor: accent }}
      >
        &ldquo;{block.text}&rdquo;
        {block.attribution && (
          <footer className="mt-2 not-italic text-xs text-[#737373] dark:text-[#A1A1A1]">
            — {block.attribution}
          </footer>
        )}
      </blockquote>
    )
  }

  if (block.type === "callout") {
    const toneColor =
      block.tone === "lime"
        ? "#65a30d"
        : block.tone === "teal"
          ? "#0d9488"
          : accent
    return (
      <aside className="my-8 rounded-2xl bg-[#FAFAFA] dark:bg-[#151515] border border-black/[0.08] dark:border-[#292929] p-5 sm:p-6 space-y-2">
        <div
          className="text-xs font-semibold"
          style={{ color: toneColor }}
        >
          {block.title}
        </div>
        <p className="text-sm sm:text-base leading-relaxed text-[#3F3F46] dark:text-[#E5E5E5]">
          {block.text}
        </p>
      </aside>
    )
  }

  if (block.type === "list") {
    const ListTag = block.ordered ? "ol" : "ul"
    return (
      <div className="my-6 rounded-2xl bg-[#FAFAFA] dark:bg-[#111113] border border-black/[0.08] dark:border-[#292929] p-5 sm:p-6 space-y-3">
        {block.title && (
          <div className="text-xs font-medium text-[#737373] dark:text-[#A1A1A1]">
            {block.title}
          </div>
        )}
        <ListTag className="space-y-2.5">
          {block.items.map((item, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3 text-sm sm:text-base text-[#3F3F46] dark:text-[#D4D4D8] leading-relaxed"
            >
              {block.ordered ? (
                <span
                  className="text-xs font-semibold mt-1 shrink-0 min-w-[20px] tabular-nums"
                  style={{ color: accent }}
                >
                  {String(idx + 1).padStart(2, "0")}.
                </span>
              ) : (
                <span
                  className="w-1.5 h-1.5 rounded-full mt-2.5 shrink-0"
                  style={{ backgroundColor: accent }}
                />
              )}
              <span>
                {typeof item === "string" ? (
                  item
                ) : (
                  <>
                    <strong className="font-semibold text-[#111111] dark:text-[#F5F5F5] mr-1.5">
                      {item.label}
                    </strong>
                    {item.text}
                  </>
                )}
              </span>
            </li>
          ))}
        </ListTag>
      </div>
    )
  }

  if (block.type === "table") {
    return (
      <figure className="my-8 rounded-2xl overflow-hidden bg-[#FAFAFA] dark:bg-[#111113] border border-black/[0.08] dark:border-[#292929]">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm sm:text-[15px]">
            <thead>
              <tr className="bg-neutral-100 dark:bg-[#16161B] border-b border-black/[0.08] dark:border-[#292929]">
                {block.headers.map((header) => (
                  <th
                    key={header}
                    scope="col"
                    className="px-5 py-3.5 text-xs font-semibold text-[#111111] dark:text-[#F5F5F5]"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-black/[0.06] dark:divide-[#222228]">
              {block.rows.map((row, rowIdx) => (
                <tr
                  key={rowIdx}
                  className="hover:bg-black/[0.02] dark:hover:bg-[#17171C] transition-colors"
                >
                  {row.map((cell, cellIdx) => (
                    <td
                      key={cellIdx}
                      className={`px-5 py-3.5 ${
                        cellIdx === 0
                          ? "text-[#737373] dark:text-[#A1A1A1]"
                          : "text-[#111111] dark:text-[#F5F5F5] font-medium"
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {block.caption && (
          <figcaption className="px-5 py-3 border-t border-black/[0.06] dark:border-[#222228] text-xs text-[#737373] dark:text-[#888]">
            {block.caption}
          </figcaption>
        )}
      </figure>
    )
  }

  if (block.type === "diagram") {
    return (
      <ArticleDiagram
        diagram={block.diagram}
        caption={block.caption}
        accent={accent}
      />
    )
  }

  if (block.type === "code") {
    const copySnippet = async () => {
      try {
        await navigator.clipboard.writeText(block.code)
        setCopiedCode(true)
        toast.success("Snippet copied")
        setTimeout(() => setCopiedCode(false), 1800)
      } catch {
        // Ignore clipboard errors
      }
    }

    return (
      <div className="my-8 rounded-2xl overflow-hidden bg-[#0D0D0F] border border-[#292929]">
        <div className="flex items-center justify-between px-4 py-2.5 bg-[#151517] border-b border-[#292929] text-xs font-mono">
          <div className="flex items-center gap-2 text-[#A1A1A1]">
            <span style={{ color: accent }}>{block.language}</span>
            <span className="text-[#444]">/</span>
            <span className="text-[#E5E5E5]">{block.filename}</span>
          </div>
          <button
            type="button"
            onClick={copySnippet}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#1C1C20] hover:bg-[#25252A] border border-[#292929] text-[11px] text-[#E5E5E5] transition-colors cursor-pointer"
          >
            <PikaIcon
              icon={copiedCode ? CheckTickCircleIcon : CopyIcon}
              size={12}
            />
            {copiedCode ? "Copied" : "Copy"}
          </button>
        </div>
        <pre className="p-4 sm:p-5 overflow-x-auto text-xs sm:text-[13px] leading-relaxed font-mono text-[#E4E4E7]">
          <code>{block.code}</code>
        </pre>
      </div>
    )
  }

  return (
    <InteractiveArticleVisual
      widget={block.widget}
      caption={block.caption}
      tone={defaultTone}
    />
  )
}
