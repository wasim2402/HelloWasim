"use client"

import React, { useLayoutEffect, useRef } from "react"
import { Archivo } from "next/font/google"
import Link from "next/link"
import { generate, type UIGenerationRun } from "@/lib/transitions/ui-generation.js"

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["600", "800"],
})

interface HeroProps {
  ready?: boolean
}

export default function Hero({ ready = true }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const headlineRef = useRef<HTMLHeadingElement>(null)
  const yearRef = useRef<HTMLParagraphElement>(null)
  const buttonsRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const headlineEl = headlineRef.current
    const yearEl = yearRef.current
    const buttonsEl = buttonsRef.current
    if (!ready || !headlineEl || !yearEl || !buttonsEl) return

    let cancelled = false
    const runs: UIGenerationRun[] = []

    const startReveal = () => {
      if (cancelled) return

      if (headlineRef.current) {
        headlineRef.current.classList.remove("opacity-0")
        headlineRef.current.style.opacity = ""
        runs.push(
          generate(headlineRef.current, {
            variant: "text",
            mode: "skeleton",
            duration: 2400,
            fade: 90,
            fadeDelay: 120,
            fadeStagger: 75,
            particles: true,
            guides: true,
            parent: sectionRef.current ?? undefined,
          })
        )
      }

      if (yearRef.current) {
        yearRef.current.classList.remove("opacity-0")
        yearRef.current.style.opacity = ""
        runs.push(
          generate(yearRef.current, {
            variant: "text",
            mode: "skeleton",
            delay: 220,
            duration: 1850,
            fade: 90,
            fadeDelay: 110,
            fadeStagger: 70,
            particles: true,
            parent: sectionRef.current ?? undefined,
          })
        )
      }

      if (buttonsRef.current) {
        buttonsRef.current.classList.remove("opacity-0")
        buttonsRef.current.style.opacity = ""
        runs.push(
          generate(buttonsRef.current, {
            variant: "ui",
            mode: "skeleton",
            delay: 320,
            duration: 2100,
            rain: 0.7,
            keys: 3,
          })
        )
      }
    }

    if (document.fonts.status === "loaded") {
      startReveal()
    } else {
      void document.fonts.ready.then(startReveal)
    }

    return () => {
      cancelled = true
      runs.forEach((run) => run.cancel())
    }
  }, [ready])

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="min-h-[100svh] bg-white dark:bg-[#0B0B0C] flex flex-col items-center justify-center relative overflow-hidden text-black dark:text-[#F4F4F5] pt-24 pb-32 md:pt-32 md:pb-20 selection:bg-black selection:text-white dark:selection:bg-white dark:selection:text-[#111111] transition-colors duration-300"
    >
      <div className="w-full relative flex flex-col items-center justify-center h-full z-10 mt-0 px-4">
        {/* Giant Typography with transitions-ui-generation glyph outline tracing */}
        <h1
          ref={headlineRef}
          className={`relative w-full flex flex-col items-center justify-center pointer-events-none z-10 font-extrabold text-black dark:text-[#F4F4F5] tracking-tighter uppercase opacity-0 ${archivo.className}`}
          style={{
            fontSize: "clamp(2.65rem, 12.6vw, 184px)",
            lineHeight: "0.9",
            fontOpticalSizing: "none",
          }}
        >
          <span className="whitespace-nowrap translate-x-[4%] inline-block">
            Software
          </span>
          <span className="whitespace-nowrap -translate-x-[4%] inline-block mt-[0.04em]">
            Engineer
          </span>
        </h1>

        {/* Center Profile Image Card Placeholder */}
        <div
          id="hero-profile-placeholder"
          className="relative mx-auto mt-6 md:mt-0 md:absolute md:left-1/2 md:top-[113%] md:-translate-x-1/2 md:-translate-y-1/2 z-30 w-[136px] h-[160px] md:w-[180px] md:h-[200px] lg:w-[220px] lg:h-[240px] rounded-2xl pointer-events-none opacity-0"
        />
      </div>

      {/* Bottom Corner Elements — inline horizontal alignment */}
      <div className="absolute bottom-3 sm:bottom-4 md:bottom-4 lg:bottom-5 inset-x-0 px-5 sm:px-8 md:px-12 lg:px-16 z-30 flex items-center justify-between gap-4 pointer-events-none">
        <div className="pointer-events-auto">
          <p
            ref={yearRef}
            className={`tracking-tighter text-black dark:text-[#F4F4F5] opacity-0 ${archivo.className}`}
            style={{
              fontSize: "clamp(1.75rem, 5vw, 68px)",
              lineHeight: "1",
              fontWeight: 600,
              fontOpticalSizing: "none",
            }}
          >
            ©2026
          </p>
        </div>

        {/* Buttons */}
        <div
          ref={buttonsRef}
          className="pointer-events-auto flex flex-col gap-2 w-32 md:w-40 opacity-0 shrink-0"
        >
          <Link
            href="/blogs"
            className="btn-tactile px-4 py-2 md:py-2.5 text-white rounded-xl font-semibold text-[10px] md:text-xs hover:scale-105 w-full text-center whitespace-nowrap"
          >
            Read Blogs
          </Link>
          <a
            href="/Wasim_ResumeLatest.pdf"
            download
            className="btn-tactile-blue px-4 py-2 md:py-2.5 text-white rounded-xl font-semibold text-[10px] md:text-xs hover:scale-105 w-full text-center whitespace-nowrap"
          >
            Download Resume
          </a>
        </div>
      </div>
    </section>
  )
}
