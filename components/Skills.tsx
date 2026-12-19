"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { SectionLabel, TwoToneLead } from "./ui/SectionHeader"
import { RoughAnnotate } from "./ui/RoughAnnotate"

const baseRow1 = ["React", "Next.js", "TypeScript", "Node.js", "Tailwind CSS"]
const baseRow2 = ["Three.js", "GSAP", "Lenis", "Framer Motion", "MongoDB"]
const baseRow3 = ["Python", "FastAPI", "REST APIs", "JavaScript", "Git", "PostgreSQL"]

const row1 = [...baseRow1, ...baseRow1, ...baseRow1, ...baseRow1]
const row2 = [...baseRow2, ...baseRow2, ...baseRow2, ...baseRow2]
const row3 = [...baseRow3, ...baseRow3, ...baseRow3, ...baseRow3]

export default function Skills() {
  const containerRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const x1 = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"])
  const x2 = useTransform(scrollYProgress, [0, 1], ["-15%", "0%"])
  const x3 = useTransform(scrollYProgress, [0, 1], ["-5%", "-20%"])

  return (
    <section
      ref={containerRef}
      id="skills"
      className="py-20 md:py-28 relative overflow-hidden bg-white dark:bg-[#0B0B0C] text-[#111111] dark:text-[#F4F4F5] border-t border-black/[0.08] dark:border-white/[0.08] transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto w-full px-5 sm:px-8 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-start mb-14 md:mb-20">
          {/* Left Column (1/4 rail): + Skills */}
          <div className="md:col-span-3 pt-1">
            <SectionLabel title="Skills" subtitle="Tooling & stack" />
          </div>

          {/* Right Column (3/4 rail): Two-tone statement */}
          <div className="md:col-span-9 flex flex-col">
            <TwoToneLead
              primary="I don't just use frameworks."
              secondary={
                <>
                  I study their{" "}
                  <RoughAnnotate
                    type="underline"
                    color="#C8102E"
                    strokeWidth={2.5}
                    padding={3}
                    delay={200}
                  >
                    underlying mechanics
                  </RoughAnnotate>
                  , composing raw primitives and modern abstractions into resilient systems.
                </>
              }
              className="max-w-3xl"
            />
          </div>
        </div>
      </div>

      {/* Scroll-driven Skill Rows */}
      <div className="w-[200%] -ml-[50%] flex flex-col gap-4 md:gap-5 pb-4 -rotate-[3deg] origin-center relative z-10">
        <motion.div className="flex gap-3 md:gap-4 w-max px-4" style={{ x: x1 }}>
          {row1.map((skill, i) => (
            <div
              key={`r1-${i}`}
              className="px-5 py-2 md:px-7 md:py-3 rounded-full border border-black/[0.08] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#141416] text-[#111111] dark:text-[#E4E4E7] text-xs md:text-sm lg:text-base font-medium whitespace-nowrap flex items-center justify-center hover:border-black/25 dark:hover:border-white/25 transition-colors"
            >
              {skill}
            </div>
          ))}
        </motion.div>

        <motion.div className="flex gap-3 md:gap-4 w-max px-4" style={{ x: x2 }}>
          {row2.map((skill, i) => (
            <div
              key={`r2-${i}`}
              className="px-5 py-2 md:px-7 md:py-3 rounded-full border border-black/[0.08] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#141416] text-[#111111] dark:text-[#E4E4E7] text-xs md:text-sm lg:text-base font-medium whitespace-nowrap flex items-center justify-center hover:border-black/25 dark:hover:border-white/25 transition-colors"
            >
              {skill}
            </div>
          ))}
        </motion.div>

        <motion.div className="flex gap-3 md:gap-4 w-max px-4" style={{ x: x3 }}>
          {row3.map((skill, i) => (
            <div
              key={`r3-${i}`}
              className="px-5 py-2 md:px-7 md:py-3 rounded-full border border-black/[0.08] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#141416] text-[#111111] dark:text-[#E4E4E7] text-xs md:text-sm lg:text-base font-medium whitespace-nowrap flex items-center justify-center hover:border-black/25 dark:hover:border-white/25 transition-colors"
            >
              {skill}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
