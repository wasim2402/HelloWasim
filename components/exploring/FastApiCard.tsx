"use client"

import { useEffect, useState } from "react"
import { motion, useReducedMotion } from "framer-motion"
import { PikaIcon } from "@pikaicons/react"
import {
  CodeIcon,
  File02Icon,
  SendPlaneHorizontalIcon,
  ServerIcon,
} from "@pikaicons/core-free"
import { Counter } from "@/components/base/badges/counter"
import { BentoFrameCard } from "./BentoFrameCard"

const ENDPOINTS = [
  { id: "post", label: "POST", badge: "1", info: "/v1/agent/run -> 200 OK", icon: SendPlaneHorizontalIcon },
  { id: "api", label: "FastAPI", info: "async def run()", icon: CodeIcon },
  { id: "pyd", label: "Schema", info: "Pydantic typed", icon: File02Icon },
  { id: "srv", label: "Worker", info: "Uvicorn ASGI", icon: ServerIcon },
] as const

interface FastApiCardProps {
  cardRef?: (el: HTMLDivElement | null) => void
}

export function FastApiCard({ cardRef }: FastApiCardProps) {
  const prefersReducedMotion = useReducedMotion()
  const [selected, setSelected] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (prefersReducedMotion || paused) return
    const timer = setInterval(() => {
      setSelected((prev) => (prev + 1) % ENDPOINTS.length)
    }, 2800)
    return () => clearInterval(timer)
  }, [prefersReducedMotion, paused])

  return (
    <BentoFrameCard cardRef={cardRef} className="p-4 justify-between gap-3 flex-1">
      <div
        className="relative rounded-t-2xl bg-[#111216] border border-b-0 border-white/[0.07] px-3 pt-2.5 pb-3 overflow-hidden"
        style={{
          maskImage: "linear-gradient(180deg, #000 76%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(180deg, #000 76%, transparent 100%)",
        }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="flex items-center justify-center pb-2.5">
          <div className="w-7 h-1 rounded-full bg-white/10" />
        </div>

        <div className="grid grid-cols-4 gap-1.5">
          {ENDPOINTS.map((item, idx) => {
            const active = idx === selected
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setPaused(true)
                  setSelected(idx)
                }}
                className="flex flex-col items-center gap-1 group cursor-pointer focus-visible:outline-none"
              >
                <div
                  className={`relative w-9 h-9 rounded-xl border flex items-center justify-center transition-[background-color,border-color,color] duration-150 ${
                    active
                      ? "bg-[#1C1E25] border-white/25 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]"
                      : "bg-[#15171C] border-white/[0.06] text-neutral-500 group-hover:text-neutral-300"
                  }`}
                >
                  <PikaIcon icon={item.icon} size={14} />
                  {"badge" in item && (
                    <Counter
                      color="neutral"
                      className="absolute -top-1.5 -right-1.5 !size-4 !p-0 !rounded-full !bg-neutral-200 !text-[#111] text-[8px] font-bold"
                    >
                      {item.badge}
                    </Counter>
                  )}
                </div>
                <span className="text-[9px] font-mono text-neutral-400">
                  {item.label}
                </span>
              </button>
            )
          })}
        </div>

        <motion.div
          key={ENDPOINTS[selected].id}
          initial={prefersReducedMotion ? false : { opacity: 0.4 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.25 }}
          className="mt-2 text-center text-[10px] font-mono text-neutral-400 truncate"
        >
          {ENDPOINTS[selected].info}
        </motion.div>
      </div>

      <div className="space-y-1">
        <h3 className="text-[14px] font-semibold tracking-tight text-[#C8CCD4]">
          Python &amp; FastAPI
        </h3>
        <p className="text-[12px] text-neutral-400 leading-snug">
          Fast async APIs, request validation, and streaming AI orchestration backends.
        </p>
      </div>
    </BentoFrameCard>
  )
}
