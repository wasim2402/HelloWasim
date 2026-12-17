"use client"

import { useEffect, useState } from "react"
import { motion, useReducedMotion } from "framer-motion"
import { PikaIcon } from "@pikaicons/react"
import { ThreeDObjectCubeIcon } from "@pikaicons/core-free"
import { Meter } from "@/components/base/meter/meter"
import { BentoFrameCard } from "./BentoFrameCard"

interface CreativeExperimentsCardProps {
  cardRef?: (el: HTMLDivElement | null) => void
}

const LEVELS = [
  { angle: -68, pct: 28 },
  { angle: 24, pct: 66 },
  { angle: 102, pct: 94 },
] as const

export function CreativeExperimentsCard({ cardRef }: CreativeExperimentsCardProps) {
  const prefersReducedMotion = useReducedMotion()
  const [step, setStep] = useState(1)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (prefersReducedMotion || paused) return
    const timer = setInterval(() => {
      setStep((s) => (s + 1) % LEVELS.length)
    }, 2400)
    return () => clearInterval(timer)
  }, [prefersReducedMotion, paused])

  const current = LEVELS[step]
  const arcFill = (current.angle + 130) / 260

  return (
    <BentoFrameCard cardRef={cardRef} className="p-4 justify-between gap-4 flex-1">
      <div className="space-y-1">
        <h3 className="text-[14px] font-semibold tracking-tight text-[#C8CCD4]">
          Creative Experiments
        </h3>
        <p className="text-[12px] text-neutral-400 leading-snug">
          Interactive UI, GSAP timelines, and real-time Three.js motion studies.
        </p>
      </div>

      {/* Centered Rotary Motion Dial + Synced Board UI Meter */}
      <div
        className="flex flex-col items-center gap-3 pt-1"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <button
          type="button"
          onClick={() => {
            setPaused(true)
            setStep((s) => (s + 1) % LEVELS.length)
          }}
          aria-label="Cycle interactive motion dial"
          className="relative w-20 h-20 rounded-full bg-gradient-to-b from-[#23252C] to-[#131418] border border-white/15 shadow-[0_12px_24px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.12)] flex items-center justify-center cursor-pointer focus-visible:outline-none"
        >
          <div className="w-[62px] h-[62px] rounded-full bg-[#111216] border border-white/[0.06] relative flex items-center justify-center">
            {/* Static track + animated synced fill arc */}
            <svg viewBox="0 0 80 80" className="w-full h-full" fill="none">
              <path
                d="M 18.55 58 A 28 28 0 1 1 61.45 58"
                stroke="#2A2E38"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <motion.path
                d="M 18.55 58 A 28 28 0 1 1 61.45 58"
                stroke="#38BDF8"
                strokeWidth="3.5"
                strokeLinecap="round"
                initial={false}
                animate={{ pathLength: arcFill }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 160, damping: 20 }
                }
              />
              <circle cx="40" cy="40" r="10" fill="#1A1C22" stroke="#2E323D" />
            </svg>

            {/* Full-box overlay div pivots guaranteed at 50% 50% center */}
            <motion.div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              animate={{ rotate: current.angle }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 160, damping: 20 }
              }
            >
              <svg viewBox="0 0 80 80" className="w-full h-full" fill="none">
                <line
                  x1="40"
                  y1="30"
                  x2="40"
                  y2="14"
                  stroke="#38BDF8"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
              </svg>
            </motion.div>

            <PikaIcon
              icon={ThreeDObjectCubeIcon}
              size={10}
              className="text-neutral-300 absolute pointer-events-none"
            />
          </div>
        </button>

        <div className="w-full px-1">
          <Meter
            aria-label="Motion frame target"
            value={current.pct}
            variant="dashes"
            size="sm"
          />
        </div>
      </div>
    </BentoFrameCard>
  )
}
