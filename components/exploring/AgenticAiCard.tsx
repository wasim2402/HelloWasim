"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { PikaIcon } from "@pikaicons/react"
import { BotIcon } from "@pikaicons/core-free"
import { Chip } from "@/components/base/badges/chip"
import { Button } from "@/components/base/buttons/button"
import { StatusDot } from "@/components/base/badges/status-dot"
import { BentoFrameCard } from "./BentoFrameCard"

const STAGES = [
  { runtime: "Gemini · LLM Agents", mode: "Multi-agent routing", status: "Planning task" },
  { runtime: "Tool Calling", mode: "Schema validated", status: "Executing API" },
  { runtime: "Autonomous Loop", mode: "Trace verified", status: "Completed" },
] as const

interface AgenticAiCardProps {
  cardRef?: (el: HTMLDivElement | null) => void
}

export function AgenticAiCard({ cardRef }: AgenticAiCardProps) {
  const prefersReducedMotion = useReducedMotion()
  const [stepIdx, setStepIdx] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (prefersReducedMotion || paused) return
    const timer = setInterval(() => {
      setStepIdx((prev) => (prev + 1) % STAGES.length)
    }, 2600)
    return () => clearInterval(timer)
  }, [prefersReducedMotion, paused])

  const active = STAGES[stepIdx]

  return (
    <BentoFrameCard cardRef={cardRef} className="p-4 justify-between gap-4 flex-1">
      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-[14px] font-semibold tracking-tight text-[#C8CCD4]">
            Agentic AI
          </h3>
          <Chip variant="caption" color="neutral" className="text-[10px] px-1.5 py-0.5 border border-white/[0.07]">
            Main Focus
          </Chip>
        </div>
        <p className="text-[12px] text-neutral-400 leading-snug">
          LLM agents, multi-agent systems, tool calling, Gemini, and autonomous workflows.
        </p>
      </div>

      {/* Compact Realistic Hardware/Agent Runner Frame */}
      <div
        className="rounded-xl bg-[#111216] border border-white/[0.07] px-3.5 pt-3.5 pb-3 flex flex-col items-center gap-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="flex flex-col items-center">
          <div className="w-16 h-11 rounded-t-lg bg-[#1A1C22] border border-white/15 flex items-center justify-center relative overflow-hidden">
            <PikaIcon icon={BotIcon} size={16} className="text-neutral-200" />
          </div>
          <div className="w-20 h-1.5 rounded-b-md bg-gradient-to-b from-[#3A3D47] to-[#202229] border-x border-b border-white/10" />
        </div>

        <div className="w-full space-y-1.5 text-[11px] font-mono">
          <div className="flex items-center justify-between gap-2">
            <span className="text-neutral-500">Engine</span>
            <AnimatePresence mode="wait">
              <motion.span
                key={active.runtime}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 3 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -3 }}
                transition={{ duration: 0.2 }}
                className="text-neutral-200 truncate"
              >
                {active.runtime}
              </motion.span>
            </AnimatePresence>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-neutral-500">Workflow</span>
            <span className="text-neutral-300 truncate">{active.mode}</span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-neutral-500">State</span>
            <span className="inline-flex items-center gap-1.5 text-neutral-200">
              <StatusDot color="green" halo={false} />
              {active.status}
            </span>
          </div>
        </div>

        <Button
          variant="secondary"
          size="small"
          onClick={() => {
            setPaused(true)
            setStepIdx((prev) => (prev + 1) % STAGES.length)
          }}
          className="w-full !bg-[#18191E] hover:!bg-[#20222A] !border-white/[0.08] !text-neutral-200"
        >
          Step workflow ({stepIdx + 1}/{STAGES.length})
        </Button>
      </div>
    </BentoFrameCard>
  )
}
