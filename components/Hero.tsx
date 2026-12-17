"use client"

import React, { useEffect, useRef } from "react"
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

  useEffect(() => {
    const headlineEl = headlineRef.current
    const yearEl = yearRef.current
    const buttonsEl = buttonsRef.current
    if (!ready || !headlineEl || !yearEl || !buttonsEl) return

    let cancelled = false
    const runs: UIGenerationRun[] = []

    const startReveal = () => {
      if (cancelled) return

      if (headlineRef.current) {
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
        yearRef.current.style.opacity = ""
        runs.push(
          generate(yearRef.current, {
            variant: "text",
            mode: "skeleton",
            delay: 300,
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
        buttonsRef.current.style.opacity = ""
        runs.push(
          generate(buttonsRef.current, {
            variant: "ui",
            mode: "skeleton",
            delay: 420,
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
      headlineEl.style.opacity = "0"
      yearEl.style.opacity = "0"
      buttonsEl.style.opacity = "0"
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
      data-theme="light"
      className="min-h-[100svh] bg-[#F7F7F7] flex flex-col items-center justify-center relative overflow-hidden text-black pt-24 pb-32 md:pt-32 md:pb-20 selection:bg-black selection:text-[#F7F7F7]"
      style={
        {
          "--tig-line": "#8f8f8f",
          "--tig-strong": "#444444",
          "--tig-ink": "rgba(17, 17, 17, 0.5)",
          "--tig-surface": "#f7f7f7",
          "--tig-text": "#111111",
          "--tig-muted": "#666666",
          "--tig-dot": "2.1px",
        } as React.CSSProperties
      }
    >
      <div className="w-full relative flex flex-col items-center justify-center h-full z-10 mt-0 px-4">
        {/* Giant Typography with transitions-ui-generation glyph outline tracing */}
        <h1
          ref={headlineRef}
          className={`relative w-full flex flex-col items-center justify-center pointer-events-none z-10 font-extrabold text-black tracking-tighter uppercase ${archivo.className}`}
          style={{
            fontSize: "clamp(2.65rem, 12.6vw, 184px)",
            lineHeight: "0.9",
            fontOpticalSizing: "none",
            opacity: ready ? undefined : 0,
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

      {/* Bottom Corner Elements */}
      <div className="absolute bottom-5 left-5 sm:left-8 md:bottom-0 md:left-32 lg:bottom-2 lg:left-36 z-30">
        <p
          ref={yearRef}
          className={`tracking-tighter text-black ${archivo.className}`}
          style={{
            fontSize: "clamp(1.75rem, 5vw, 68px)",
            lineHeight: "1",
            fontWeight: 600,
            fontOpticalSizing: "none",
            opacity: ready ? undefined : 0,
          }}
        >
          ©2026
        </p>
      </div>

      <div className="absolute bottom-5 right-5 sm:right-8 md:bottom-8 md:right-10 lg:right-12 z-30 flex flex-col items-end gap-2">
        {/* Buttons */}
        <div
          ref={buttonsRef}
          className="flex flex-col gap-2 w-32 md:w-40"
          style={{ opacity: ready ? undefined : 0 }}
        >
          <Link
            href="/blogs"
            className="btn-tactile px-4 py-2 md:py-2.5 text-white rounded-xl font-medium text-[11px] md:text-xs active:scale-[0.98] w-full text-center whitespace-nowrap"
          >
            Read Blogs
          </Link>
          <a
            href="/Wasim_ResumeLatest.pdf"
            download
            className="btn-tactile-blue px-4 py-2 md:py-2.5 text-white rounded-xl font-medium text-[11px] md:text-xs active:scale-[0.98] w-full text-center whitespace-nowrap"
          >
            Download Resume
          </a>
        </div>
      </div>
    </section>
  )
}
