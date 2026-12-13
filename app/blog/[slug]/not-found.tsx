import Link from "next/link"
import { PikaIcon } from "@pikaicons/react"
import { ArrowLeftIcon } from "@pikaicons/core-free"

export default function ArticleNotFound() {
  return (
    <div className="dark min-h-screen bg-[#050505] text-[#F5F5F5] flex items-center justify-center px-6">
      <div className="max-w-lg w-full rounded-2xl bg-[#151515] border border-[#292929] p-8 sm:p-10 space-y-6 text-center">
        <span className="inline-block text-xs font-mono uppercase tracking-[0.22em] text-[#55D6D0]">
          404 &middot; Entry Missing
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
          Article not found
        </h1>
        <p className="text-sm sm:text-base text-[#A1A1A1] leading-relaxed">
          That essay URL does not match any published note in the engineering journal.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/blogs"
            className="btn-tactile inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white"
          >
            <PikaIcon icon={ArrowLeftIcon} size={15} />
            Browse Journal
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1C1C1C] hover:bg-[#242428] border border-[#292929] text-sm font-medium text-[#F5F5F5] transition-colors"
          >
            Back to Portfolio
          </Link>
        </div>
      </div>
    </div>
  )
}
