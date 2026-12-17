"use client"

import { useEffect, useState } from "react"
import { motion, useReducedMotion } from "framer-motion"
import { PikaIcon } from "@pikaicons/react"
import {
  BotIcon,
  CodeIcon,
  DatabaseIcon,
  ShieldCheckIcon,
  SparkleAi01Icon,
} from "@pikaicons/core-free"
import { Chip } from "@/components/base/badges/chip"
import { BentoFrameCard } from "./BentoFrameCard"

const NODES = [
  { id: "agents", label: "Agent", icon: BotIcon, detail: "Reasoning loop" },
  { id: "tools", label: "Tools", icon: CodeIcon, detail: "Typed handlers" },
  { id: "memory", label: "Memory", icon: DatabaseIcon, detail: "Vector recall" },
  { id: "router", label: "Router", icon: SparkleAi01Icon, detail: "Task routing" },
  { id: "guards", label: "Verify", icon: ShieldCheckIcon, detail: "Schema check" },
] as const

interface AiSystemsCardProps {
  cardRef?: (el: HTMLDivElement | null) => void
}

export function AiSystemsCard({ cardRef }: AiSystemsCardProps) {
  const prefersReducedMotion = useReducedMotion()
  const [activeIdx, setActiveIdx] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (prefersReducedMotion || paused) return
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % NODES.length)
    }, 2400)
    return () => clearInterval(timer)
  }, [prefersReducedMotion, paused])

  return (
    <BentoFrameCard cardRef={cardRef} className="p-4 justify-between gap-4 flex-1">
      <div
        className="pt-1 relative"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[22px] h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent"
        />
        <div className="relative z-10 grid grid-cols-5 gap-1.5">
          {NODES.map((node, idx) => {
            const active = idx === activeIdx
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => {
                  setActiveIdx(idx)
                  setPaused(true)
                }}
                aria-label={`${node.label}: ${node.detail}`}
                aria-pressed={active}
                className="relative h-10 rounded-[10px] bg-[#111216] border border-white/[0.06] flex items-center justify-center text-neutral-500 hover:text-neutral-200 transition-colors cursor-pointer focus-visible:outline-none"
              >
                {active && (
                  <motion.span
                    layoutId="ai-systems-active-slot"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-[10px] bg-[#12181E] border border-[#38BDF8]/75"
                  />
                )}
                <span className={`relative z-10 ${active ? "text-white" : ""}`}>
                  <PikaIcon icon={node.icon} size={14} />
                </span>
              </button>
            )
          })}
        </div>

        <div className="mt-2.5 flex items-center justify-between gap-2 text-[11px] font-mono">
          <Chip variant="caption" color="neutral" className="text-[10px] px-1.5 py-0.5 border border-white/[0.06]">
            {NODES[activeIdx].label}
          </Chip>
          <span className="text-neutral-400 truncate">{NODES[activeIdx].detail}</span>
        </div>
      </div>

      <div className="space-y-1">
        <h3 className="text-[14px] font-semibold tracking-tight text-[#C8CCD4]">
          AI Systems
        </h3>
        <p className="text-[12px] text-neutral-400 leading-snug">
          Connected agents, typed tools, and deterministic execution flows.
        </p>
      </div>
    </BentoFrameCard>
  )
}
