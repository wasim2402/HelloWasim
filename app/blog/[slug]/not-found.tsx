import Link from "next/link"
import { PikaIcon } from "@pikaicons/react"
import { ArrowLeftIcon } from "@pikaicons/core-free"

export default function ArticleNotFound() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#0B0B0C] text-[#111111] dark:text-[#F5F5F5] flex items-center justify-center px-6">
      <div className="max-w-lg w-full rounded-2xl bg-[#FAFAFA] dark:bg-[#151515] border border-black/[0.08] dark:border-[#292929] p-8 sm:p-10 space-y-6 text-center">
        <span className="inline-block text-xs font-medium text-[#C8102E]">
          404 &middot; Entry missing
        </span>
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">
          Article not found
        </h1>
        <p className="text-sm sm:text-base text-[#737373] dark:text-[#A1A1A1] leading-relaxed">
          That essay URL does not match any published note in the engineering journal.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#111111] text-white dark:bg-white dark:text-[#111111] text-sm font-medium"
          >
            <PikaIcon icon={ArrowLeftIcon} size={15} />
            Browse Journal
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white dark:bg-[#1C1C1C] border border-black/10 dark:border-[#292929] text-sm font-medium text-[#111111] dark:text-[#F5F5F5] transition-colors"
          >
            Back to Portfolio
          </Link>
        </div>
      </div>
    </div>
  )
}
