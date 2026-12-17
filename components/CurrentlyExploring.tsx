"use client"

import Link from "next/link"
import { Archivo } from "next/font/google"
import { PikaIcon } from "@pikaicons/react"
import { ArrowRightIcon } from "@pikaicons/core-free"
import { AiSystemsCard } from "./exploring/AiSystemsCard"
import { AgenticAiCard } from "./exploring/AgenticAiCard"
import { FastApiCard } from "./exploring/FastApiCard"
import { RagSystemsCard } from "./exploring/RagSystemsCard"
import { CreativeExperimentsCard } from "./exploring/CreativeExperimentsCard"
import { CurrentlyBuildingCard } from "./exploring/CurrentlyBuildingCard"

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
})

export default function CurrentlyExploring() {
  return (
    <section
      id="exploring"
      data-theme="dark"
      className="dark [--color-accent-500:#38BDF8] [--color-accent-600:#38BDF8] [--color-background-primary-default:#18191E] [--color-background-primary-hover:#20222A] [--color-border-button-default:rgba(255,255,255,0.08)] [--color-separator-border:rgba(255,255,255,0.07)] [--color-text-primary:#F4F4F5] [--color-text-secondary:#A1A1AA] py-14 md:py-20 bg-[#111111] text-white relative border-t border-white/10 overflow-hidden"
    >
      <div className="max-w-[980px] w-full mx-auto px-5 sm:px-8 relative z-10">
        {/* Centered Header */}
        <div className="text-center max-w-lg mx-auto mb-8 md:mb-10 space-y-2">
          <h2
            className={`text-2xl sm:text-3xl md:text-[34px] font-semibold tracking-tight text-white leading-tight ${archivo.className}`}
          >
            Currently Exploring
          </h2>
          <p className="text-neutral-400 text-xs sm:text-[13px] leading-relaxed">
            Building across autonomous agents, retrieval pipelines, Python APIs, and interactive interfaces.
          </p>
          <div className="pt-0.5">
            <Link
              href="/blogs"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-300 hover:text-white transition-colors"
            >
              Read engineering notes
              <PikaIcon icon={ArrowRightIcon} size={12} />
            </Link>
          </div>
        </div>

        {/* Flush 3-Column Bento Grid — equal top & bottom baselines */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch">
          {/* Left Column */}
          <div className="flex flex-col gap-4 h-full">
            <AiSystemsCard />
            <RagSystemsCard />
          </div>

          {/* Center Column: Agentic AI (flex-1) + Currently Building */}
          <div className="flex flex-col gap-4 h-full">
            <AgenticAiCard />
            <CurrentlyBuildingCard />
          </div>

          {/* Right Column */}
          <div className="md:col-span-2 md:grid md:grid-cols-2 lg:col-span-1 lg:flex lg:flex-col gap-4 h-full">
            <FastApiCard />
            <CreativeExperimentsCard />
          </div>
        </div>
      </div>
    </section>
  )
}
