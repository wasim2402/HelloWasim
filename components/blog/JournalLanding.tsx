"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { Archivo } from "next/font/google"
import { PikaIcon } from "@pikaicons/react"
import { ArrowLeftIcon } from "@pikaicons/core-free"
import {
  BLOG_CATEGORIES,
  BLOG_POSTS,
  type BlogCategory,
} from "@/lib/blog"
import { Breadcrumb, BreadcrumbItem } from "@/components/base/breadcrumb/breadcrumb"
import { Button } from "@/components/base/buttons/button"
import { Divider } from "@/components/base/divider/divider"
import { SearchField } from "@/components/base/search-field/search-field"
import { Tab, TabList, Tabs } from "@/components/base/tabs/tabs"
import { RoughAnnotate } from "@/components/ui/RoughAnnotate"
import { BlogCard } from "./BlogCard"

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
})

export function JournalLanding() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | BlogCategory>("All")
  const [query, setQuery] = useState("")

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: BLOG_POSTS.length }
    for (const post of BLOG_POSTS) {
      counts[post.category] = (counts[post.category] ?? 0) + 1
    }
    return counts
  }, [])

  const activeCategories = useMemo(
    () =>
      BLOG_CATEGORIES.filter(
        (category) =>
          category === "All" || (categoryCounts[category] ?? 0) > 0
      ),
    [categoryCounts]
  )

  const filteredPosts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    return BLOG_POSTS.filter((post) => {
      const categoryOk =
        selectedCategory === "All" || post.category === selectedCategory
      if (!categoryOk) return false
      if (!normalizedQuery) return true

      return (
        post.title.toLowerCase().includes(normalizedQuery) ||
        post.excerpt.toLowerCase().includes(normalizedQuery) ||
        post.category.toLowerCase().includes(normalizedQuery) ||
        post.tags.some((t) => t.toLowerCase().includes(normalizedQuery))
      )
    })
  }, [selectedCategory, query])

  return (
    <div className="dark [--color-accent-400:#55D6D0] [--color-accent-500:#55D6D0] [--color-accent-600:#55D6D0] [--color-accent-800:#134e4a] [--color-accent-900:#0d3331] [--color-tab-count-selected-background:rgba(85,214,208,0.16)] [--color-separator-border:#292929] [--color-border-button-default:#292929] [--color-border-button-group:#292929] [--color-background-primary-default:#151515] [--color-background-primary-hover:#1C1C1C] [--color-background-secondary-default:#111113] [--color-background-tertiary-default:#1C1C1C] [--color-text-primary:#F5F5F5] [--color-text-secondary:#A1A1A1] min-h-screen bg-[#050505] text-[#F5F5F5] pt-8 sm:pt-12 md:pt-14 pb-24 px-5 sm:px-8 md:px-12 lg:px-16 selection:bg-[#55D6D0] selection:text-[#050505]">
      <div className="max-w-[1240px] mx-auto">
        {/* Top navigation */}
        <header className="flex flex-wrap items-center justify-between gap-4 pb-6">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#151515] hover:bg-[#1C1C1C] border border-[#292929] text-xs font-medium text-[#D4D4D8] hover:text-white transition-colors"
            >
              <PikaIcon icon={ArrowLeftIcon} size={14} />
              Portfolio
            </Link>

            <Breadcrumb className="hidden sm:flex">
              <BreadcrumbItem href="/">Home</BreadcrumbItem>
              <BreadcrumbItem current>Journal</BreadcrumbItem>
            </Breadcrumb>
          </div>
        </header>

        <Divider />

        {/* Editorial Hero — always immediately visible (no SSR opacity:0 hide) */}
        <section className="pt-10 md:pt-12 pb-10 md:pb-12 space-y-5">
          <h1
            className={`text-4xl sm:text-5xl md:text-6xl lg:text-[72px] font-bold tracking-tight leading-[1.0] text-[#F5F5F5] max-w-4xl ${archivo.className}`}
          >
            Thoughts, experiments &amp;{" "}
            <RoughAnnotate
              type="underline"
              color="#55D6D0"
              strokeWidth={3}
              padding={4}
              delay={200}
            >
              things worth sharing
            </RoughAnnotate>
            .
          </h1>

          <p className="text-base sm:text-lg text-[#A1A1A1] max-w-2xl leading-relaxed font-manrope">
            Exploring engineering, artificial intelligence, product thinking and everything I learn while building.
          </p>
        </section>

        <Divider />

        {/* Board UI Tabs + SearchField Toolbar */}
        <div className="py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <Tabs
            selectedKey={selectedCategory}
            onSelectionChange={(key) =>
              setSelectedCategory(String(key) as "All" | BlogCategory)
            }
            className="w-full lg:w-auto"
          >
            <TabList
              aria-label="Filter articles by category"
              className="overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden border-b-0"
            >
              {activeCategories.map((category) => (
                <Tab
                  key={category}
                  id={category}
                  count={String(categoryCounts[category] ?? 0).padStart(2, "0")}
                >
                  {category}
                </Tab>
              ))}
            </TabList>
          </Tabs>

          <div className="w-full lg:w-72 shrink-0">
            <SearchField
              aria-label="Search journal essays"
              placeholder="Search essays or topics..."
              size="small"
              shape="pill"
              value={query}
              onChange={setQuery}
              onClear={() => setQuery("")}
            />
          </div>
        </div>

        <Divider />

        {/* Articles Grid */}
        <main className="pt-8 md:pt-10 space-y-8">
          {filteredPosts.length === 0 ? (
            <div className="rounded-2xl bg-[#151515] border border-[#292929] p-10 text-center space-y-4">
              <p className="text-lg font-semibold text-[#F5F5F5]">
                No essays match your current filter.
              </p>
              <p className="text-sm text-[#A1A1A1]">
                Try clearing the search query or switching back to all categories.
              </p>
              <div className="pt-2">
                <Button
                  variant="secondary"
                  size="small"
                  onClick={() => {
                    setSelectedCategory("All")
                    setQuery("")
                  }}
                >
                  Reset Filters
                </Button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredPosts.map((post) => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
