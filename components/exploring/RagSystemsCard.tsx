"use client"

import { useEffect, useState } from "react"
import { motion, useReducedMotion } from "framer-motion"
import { PikaIcon } from "@pikaicons/react"
import { DatabaseIcon, File02Icon, SearchIcon } from "@pikaicons/core-free"
import { StatusDot } from "@/components/base/badges/status-dot"
import { ProgressBar } from "@/components/base/progress/progress"
import { BentoFrameCard } from "./BentoFrameCard"

const TRACE = [
  { id: "docs", label: "Documents chunked & indexed", time: "ingest", pct: 35, icon: File02Icon },
  { id: "vector", label: "Vector similarity search", time: "k = 4", pct: 70, icon: SearchIcon },
  { id: "context", label: "Grounded context retrieved", time: "14ms", pct: 100, icon: DatabaseIcon },
] as const

interface RagSystemsCardProps {
  cardRef?: (el: HTMLDivElement | null) => void
}

export function RagSystemsCard({ cardRef }: RagSystemsCardProps) {
  const prefersReducedMotion = useReducedMotion()
  const [idx, setIdx] = useState(1)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (prefersReducedMotion || paused) return
    const timer = setInterval(() => {
      setIdx((i) => (i + 1) % TRACE.length)
    }, 2600)
    return () => clearInterval(timer)
  }, [prefersReducedMotion, paused])

  const CurrentIcon = TRACE[idx].icon

  return (
    <BentoFrameCard cardRef={cardRef} className="p-4 justify-between gap-4 flex-1">
      <div className="space-y-1">
        <h3 className="text-[14px] font-semibold tracking-tight text-[#C8CCD4]">
          RAG Systems
        </h3>
        <p className="text-[12px] text-neutral-400 leading-snug">
          Documents entering an embedding pipeline, vector search, and context retrieval.
        </p>
      </div>

      {/* Animated Trace Pill + Board UI ProgressBar + Fading Vertical Signal Line */}
      <div
        className="relative flex flex-col items-center space-y-2.5"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <button
          type="button"
          onClick={() => {
            setPaused(true)
            setIdx((i) => (i + 1) % TRACE.length)
          }}
          aria-label="Cycle retrieval trace stage"
          className="w-full rounded-lg bg-[#111216] hover:bg-[#15171D] border border-white/[0.08] px-3 py-2 flex items-center justify-between gap-2 text-[11px] font-mono transition-colors cursor-pointer"
        >
          <span className="flex items-center gap-2 text-neutral-200 truncate">
            <StatusDot color="indigo" halo={false} />
            <PikaIcon icon={CurrentIcon} size={12} className="text-neutral-400 shrink-0" />
            <span className="truncate">{TRACE[idx].label}</span>
          </span>
          <span className="text-neutral-500 shrink-0">{TRACE[idx].time}</span>
        </button>

        <div className="w-full px-0.5">
          <ProgressBar
            aria-label="Retrieval stage progress"
            value={TRACE[idx].pct}
            size="sm"
          />
        </div>

        {/* Animated signal dot along subtle stem */}
        <div className="relative w-px h-10 bg-gradient-to-b from-white/20 to-transparent flex justify-center">
          {!prefersReducedMotion && (
            <motion.span
              className="absolute w-1.5 h-1.5 rounded-full bg-[#38BDF8]"
              animate={{ top: ["0px", "28px"], opacity: [0, 1, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            />
          )}
        </div>
      </div>
    </BentoFrameCard>
  )
}
