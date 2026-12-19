"use client"

import Link from "next/link"
import { PikaIcon } from "@pikaicons/react"
import { ArrowRightIcon, ClockIcon } from "@pikaicons/core-free"
import { CATEGORY_ACCENTS, type BlogPost } from "@/lib/blog"
import { Avatar } from "@/components/base/avatar/avatar"
import { Chip } from "@/components/base/badges/chip"
import { Counter } from "@/components/base/badges/counter"
import { StatusDot } from "@/components/base/badges/status-dot"
import { Divider } from "@/components/base/divider/divider"
import { ArticleVisual } from "./ArticleVisual"

interface BlogCardProps {
  post: BlogPost
  featured?: boolean
}

export function BlogCard({ post, featured = false }: BlogCardProps) {
  const accentMeta = CATEGORY_ACCENTS[post.category]
  const chipColor =
    post.accentTone === "lime" ? "lime" : accentMeta.chipColor

  if (featured) {
    return (
      <article className="group">
        <Link
          href={`/blog/${post.slug}`}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 rounded-2xl bg-[#FAFAFA] hover:bg-neutral-100 border border-black/[0.08] hover:border-black/20 dark:bg-[#151515] dark:hover:bg-[#1C1C1C] dark:border-[#292929] dark:hover:border-white/20 p-5 sm:p-7 transition-[background-color,border-color] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E]"
        >
          <div className="lg:col-span-6">
            <ArticleVisual
              kind={post.visualKind}
              accent={post.accent}
              variant="card"
              className="!h-56 sm:!h-64 lg:!h-full lg:min-h-[272px]"
            />
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between gap-6 py-1">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <Chip
                    variant="caption"
                    color={chipColor}
                    className="font-mono text-[11px] uppercase tracking-[0.14em] px-2.5 py-1 border border-white/10"
                  >
                    {post.category}
                  </Chip>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.18em] text-[#55D6D0]">
                    <StatusDot color="green" halo />
                    Featured
                  </span>
                </div>

                <span className="text-xs font-mono text-[#A1A1A1] inline-flex items-center gap-1.5">
                  <PikaIcon icon={ClockIcon} size={13} className="opacity-70" />
                  {post.readTime}
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl md:text-[34px] font-medium leading-[1.14] tracking-tight text-[#111111] dark:text-[#F5F5F5] group-hover:text-black dark:group-hover:text-white transition-colors">
                {post.title}
              </h2>

              <p className="text-sm sm:text-base text-[#737373] dark:text-[#A1A1A1] leading-relaxed">
                {post.excerpt}
              </p>
            </div>

            <div className="space-y-4">
              <Divider />
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <Avatar
                    size="xs"
                    src={post.author.avatar}
                    alt={post.author.name}
                  />
                  <span className="text-xs font-mono text-[#A1A1A1]">
                    {post.author.name} &middot; {post.date}
                  </span>
                </div>

                <span
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-wide transition-colors"
                  style={{ color: post.accent }}
                >
                  Read Essay
                  <PikaIcon
                    icon={ArrowRightIcon}
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </span>
              </div>
            </div>
          </div>
        </Link>
      </article>
    )
  }

  return (
    <article className="group h-full">
      <Link
        href={`/blog/${post.slug}`}
        className="flex flex-col h-full rounded-2xl bg-[#FAFAFA] hover:bg-neutral-100 border border-black/[0.08] hover:border-black/20 dark:bg-[#151515] dark:hover:bg-[#1C1C1C] dark:border-[#292929] dark:hover:border-white/20 p-4 transition-[background-color,border-color] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E]"
      >
        <ArticleVisual kind={post.visualKind} accent={post.accent} variant="card" />

        <div className="flex flex-col flex-1 justify-between pt-3.5 gap-3.5">
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <Chip
                variant="caption"
                color={chipColor}
                className="text-[10px] uppercase tracking-[0.08em] px-2 py-0.5 border border-black/10 dark:border-white/10"
              >
                {post.category}
              </Chip>
              <div className="flex items-center gap-1.5">
                <Counter color="neutral" className="text-[10px]">
                  {post.number}
                </Counter>
                <span className="text-[11px] text-[#737373] dark:text-[#A1A1A1]">
                  {post.readTime}
                </span>
              </div>
            </div>

            <h2 className="text-base sm:text-lg font-medium leading-snug tracking-tight text-[#111111] dark:text-[#F5F5F5] group-hover:text-black dark:group-hover:text-white transition-colors">
              {post.title}
            </h2>

            <p className="text-xs sm:text-[13px] text-[#737373] dark:text-[#A1A1A1] leading-relaxed line-clamp-2">
              {post.excerpt}
            </p>
          </div>

          <div className="space-y-2.5">
            <Divider />
            <div className="flex items-center justify-between gap-3">
              <span className="text-[11px] text-[#737373] dark:text-[#888]">
                {post.date}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#111111] dark:text-[#F5F5F5] transition-colors">
                Read
                <PikaIcon
                  icon={ArrowRightIcon}
                  size={13}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </span>
            </div>
          </div>
        </div>
      </Link>
    </article>
  )
}
