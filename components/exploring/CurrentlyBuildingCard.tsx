"use client"

import { useEffect, useState } from "react"
import { useReducedMotion } from "framer-motion"
import { PikaIcon } from "@pikaicons/react"
import {
  BotIcon,
  CodeIcon,
  RocketShipIcon,
  ServerIcon,
} from "@pikaicons/core-free"
import { Divider } from "@/components/base/divider/divider"
import { BentoFrameCard } from "./BentoFrameCard"

const STACK = [
  { id: "next", label: "Next.js", icon: RocketShipIcon },
  { id: "ts", label: "TypeScript", icon: CodeIcon },
  { id: "py", label: "Python", icon: ServerIcon },
  { id: "llm", label: "LLMs", icon: BotIcon },
] as const

interface CurrentlyBuildingCardProps {
  cardRef?: (el: HTMLDivElement | null) => void
}

export function CurrentlyBuildingCard({ cardRef }: CurrentlyBuildingCardProps) {
  const prefersReducedMotion = useReducedMotion()
  const [activeIdx, setActiveIdx] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (prefersReducedMotion || paused) return
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % STACK.length)
    }, 2500)
    return () => clearInterval(timer)
  }, [prefersReducedMotion, paused])

  return (
    <BentoFrameCard cardRef={cardRef} className="p-4 justify-between gap-3.5">
      <div
        className="relative pt-0.5"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent"
        />
        <div className="relative z-10 flex items-center justify-center gap-2.5">
          {STACK.map((item, idx) => {
            const selected = idx === activeIdx
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setPaused(true)
                  setActiveIdx(idx)
                }}
                title={item.label}
                aria-label={item.label}
                className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-[background-color,border-color,color] duration-150 cursor-pointer ${
                  selected
                    ? "bg-[#E5E7EB] border-white text-[#111111]"
                    : "bg-[#111216] border-white/[0.07] text-neutral-400 hover:text-neutral-200 hover:border-white/15"
                }`}
              >
                <PikaIcon icon={item.icon} size={15} />
              </button>
            )
          })}
        </div>
      </div>

      <Divider />

      <div className="space-y-1">
        <h3 className="text-[14px] font-semibold tracking-tight text-[#C8CCD4]">
          Currently Building
        </h3>
        <p className="text-[12px] text-neutral-400 leading-snug">
          Production-ready AI apps combining Next.js, TypeScript, Python &amp; LLMs.
        </p>
      </div>
    </BentoFrameCard>
  )
}
