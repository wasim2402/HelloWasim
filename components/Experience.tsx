"use client"

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { Archivo, Instrument_Serif } from "next/font/google"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
})

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
})

interface MilestoneItem {
  id: string
  period: string
  stage: string
  role: string
  organization: string
  location: string
  description: string
  tags: string[]
  /** Exact SVG anchor coordinates in desktop 1200x860 viewBox */
  svgX: number
  svgY: number
  /** Placement relative to its row curve on desktop */
  placement: "above" | "below"
  /** Fallback fraction along path before SVG measurement runs */
  fallbackProgress: number
  /** X coordinate inside the 68px mobile curve gutter */
  mobileX: number
}

const MILESTONES: MilestoneItem[] = [
  {
    id: "01",
    period: "2018 – 2020",
    stage: "Foundation",
    role: "Secondary Education · Matriculation",
    organization: "Guidance Academy",
    location: "MSD, WB, India",
    description:
      "Built early academic discipline and analytical foundations across core sciences, graduating with 74%.",
    tags: ["Foundation", "Science", "74%"],
    svgX: 260,
    svgY: 215,
    placement: "above",
    fallbackProgress: 0.14,
    mobileX: 46,
  },
  {
    id: "02",
    period: "2020 – 2022",
    stage: "Intermediate",
    role: "Higher Secondary Education",
    organization: "Guidance Academy",
    location: "MSD, WB, India",
    description:
      "Graduated top of class with 92.8% in Physics, Chemistry, Mathematics & Biology while diving into computing.",
    tags: ["PSMB Science", "Mathematics", "92.8%"],
    svgX: 820,
    svgY: 302,
    placement: "below",
    fallbackProgress: 0.39,
    mobileX: 16,
  },
  {
    id: "03",
    period: "2022 – 2026",
    stage: "Engineering",
    role: "B.Tech — Information Technology",
    organization: "MAKAUT (WBUT)",
    location: "Nadia, WB, India",
    description:
      "Studied algorithms, data structures, and system design while shipping full-stack web apps and interactive UIs (CGPA 8.2).",
    tags: ["React", "Next.js", "TypeScript", "Node.js", "CGPA 8.2"],
    svgX: 855,
    svgY: 622,
    placement: "below",
    fallbackProgress: 0.71,
    mobileX: 48,
  },
  {
    id: "04",
    period: "July 2026 – Present",
    stage: "Current Role",
    role: "AI Frontend Engineer",
    organization: "Napplied",
    location: "Bangalore, India",
    description:
      "Founding engineer architecting autonomous AI interfaces, design systems, and scalable modern web products.",
    tags: ["Next.js", "TypeScript", "Agentic AI", "Frontend Architecture"],
    svgX: 285,
    svgY: 542,
    placement: "above",
    fallbackProgress: 0.9,
    mobileX: 16,
  },
]

// Desktop continuous winding serpentine Bezier path in 1200x860 coordinate space.
// Unmistakable wave crests (peaks for 'above' milestones) and valleys (troughs for 'below' milestones).
const DESKTOP_PATH_D = [
  "M 40 285",
  "C 115 285, 175 215, 260 215",
  "C 425 215, 650 302, 820 302",
  "C 935 302, 995 268, 1065 268",
  "C 1172 268, 1172 588, 1065 588",
  "C 995 588, 940 622, 855 622",
  "C 665 622, 470 542, 285 542",
  "C 175 542, 110 605, 40 605",
].join(" ")

interface PathMetrics {
  totalLength: number
  stopLengths: number[]
  stopProgress: number[]
}

function findClosestPathLength(path: SVGPathElement, targetX: number, targetY: number): number {
  const total = path.getTotalLength()
  const samples = 200
  let bestLen = 0
  let bestDist = Infinity

  for (let i = 0; i <= samples; i++) {
    const len = (i / samples) * total
    const pt = path.getPointAtLength(len)
    const dist = Math.hypot(pt.x - targetX, pt.y - targetY)
    if (dist < bestDist) {
      bestDist = dist
      bestLen = len
    }
  }

  let lo = Math.max(0, bestLen - total / samples)
  let hi = Math.min(total, bestLen + total / samples)
  for (let step = 0; step < 10; step++) {
    const m1 = lo + (hi - lo) / 3
    const m2 = hi - (hi - lo) / 3
    const p1 = path.getPointAtLength(m1)
    const p2 = path.getPointAtLength(m2)
    const d1 = Math.hypot(p1.x - targetX, p1.y - targetY)
    const d2 = Math.hypot(p2.x - targetX, p2.y - targetY)
    if (d1 < d2) hi = m2
    else lo = m1
  }

  return (lo + hi) / 2
}

function buildMobileSpline(ys: number[], totalH: number): string {
  const pts = MILESTONES.map((m, i) => ({ x: m.mobileX, y: ys[i] ?? 80 + i * 180 }))
  const first = pts[0]
  const last = pts[pts.length - 1]
  const startY = Math.max(0, first.y - 38)
  const endY = Math.min(totalH, last.y + 44)

  const segs: string[] = [`M 30 ${startY}`]
  segs.push(`C 30 ${(startY + first.y) / 2}, ${first.x} ${(startY + first.y) / 2}, ${first.x} ${first.y}`)

  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i]
    const b = pts[i + 1]
    const midY = (a.y + b.y) / 2
    segs.push(`C ${a.x} ${midY}, ${b.x} ${midY}, ${b.x} ${b.y}`)
  }

  segs.push(`C ${last.x} ${(last.y + endY) / 2}, 30 ${(last.y + endY) / 2}, 30 ${endY}`)
  return segs.join(" ")
}

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null)
  const desktopStageRef = useRef<HTMLDivElement>(null)
  const desktopPathRef = useRef<SVGPathElement>(null)
  const desktopHaloRef = useRef<SVGPathElement>(null)
  const mobileStageRef = useRef<HTMLDivElement>(null)
  const mobilePathRef = useRef<SVGPathElement>(null)

  const desktopItemRefs = useRef<(HTMLDivElement | null)[]>([])
  const mobileCardRefs = useRef<(HTMLDivElement | null)[]>([])
  const mobileNodeRefs = useRef<(SVGGElement | null)[]>([])

  // Latest progress refs updated imperatively on scroll (zero React re-renders)
  const desktopProgressRef = useRef(0)
  const mobileProgressRef = useRef(0)
  const desktopMetricsRef = useRef<PathMetrics>({
    totalLength: 2600,
    stopLengths: MILESTONES.map((m) => m.fallbackProgress * 2600),
    stopProgress: MILESTONES.map((m) => m.fallbackProgress),
  })
  const mobileMetricsRef = useRef<PathMetrics>({
    totalLength: 720,
    stopLengths: MILESTONES.map((_, i) => 60 + i * 185),
    stopProgress: MILESTONES.map((_, i) => (60 + i * 185) / 720),
  })

  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null)
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null)
  const [reducedMotion, setReducedMotion] = useState(false)

  // Used only when a milestone is hovered/clicked to compute highlighted arc dasharray
  const [metricsSnapshot, setMetricsSnapshot] = useState<{
    desktop: PathMetrics
    mobile: PathMetrics
  }>({
    desktop: desktopMetricsRef.current,
    mobile: mobileMetricsRef.current,
  })

  const [mobileLayout, setMobileLayout] = useState<{
    height: number
    nodeYs: number[]
    pathD: string
  }>(() => {
    const initialYs = [24, 210, 396, 582]
    const h = 680
    return { height: h, nodeYs: initialYs, pathD: buildMobileSpline(initialYs, h) }
  })

  const focusedIdx = hoveredIdx ?? selectedIdx

  const syncDesktopProgress = useCallback((p: number, forceAll = false) => {
    desktopProgressRef.current = p
    const metrics = desktopMetricsRef.current
    const offset = `${metrics.totalLength * (1 - (forceAll ? 1 : p))}`

    if (desktopPathRef.current) {
      desktopPathRef.current.style.strokeDashoffset = offset
    }
    if (desktopHaloRef.current) {
      desktopHaloRef.current.style.strokeDashoffset = offset
    }

    MILESTONES.forEach((m, idx) => {
      const el = desktopItemRefs.current[idx]
      if (!el) return
      const threshold = metrics.stopProgress[idx] ?? m.fallbackProgress
      const reached = forceAll || p >= threshold - 0.03
      const nextAttr = reached ? "true" : "false"
      if (el.getAttribute("data-reached") !== nextAttr) {
        el.setAttribute("data-reached", nextAttr)
      }
    })
  }, [])

  const syncMobileProgress = useCallback((p: number, forceAll = false) => {
    mobileProgressRef.current = p
    const metrics = mobileMetricsRef.current
    const offset = `${metrics.totalLength * (1 - (forceAll ? 1 : p))}`

    if (mobilePathRef.current) {
      mobilePathRef.current.style.strokeDashoffset = offset
    }

    MILESTONES.forEach((_, idx) => {
      const threshold = metrics.stopProgress[idx] ?? (idx + 1) * 0.22
      const reached = forceAll || p >= threshold - 0.12
      const nextAttr = reached ? "true" : "false"

      const cardEl = mobileCardRefs.current[idx]
      if (cardEl && cardEl.getAttribute("data-reached") !== nextAttr) {
        cardEl.setAttribute("data-reached", nextAttr)
      }
      const nodeEl = mobileNodeRefs.current[idx]
      if (nodeEl && nodeEl.getAttribute("data-reached") !== nextAttr) {
        nodeEl.setAttribute("data-reached", nextAttr)
      }
    })
  }, [])

  const measureMobileGeometry = useCallback(() => {
    const stage = mobileStageRef.current
    if (!stage) return
    const h = stage.offsetHeight
    const ys = MILESTONES.map((_, i) => {
      const card = mobileCardRefs.current[i]
      return card ? card.offsetTop + 10 : 24 + i * 180
    })
    if (h > 0) {
      setMobileLayout({
        height: h,
        nodeYs: ys,
        pathD: buildMobileSpline(ys, h),
      })
    }
  }, [])

  // Measure mobile card positions once and on resize
  useEffect(() => {
    measureMobileGeometry()
    const stage = mobileStageRef.current
    if (!stage) return
    const ro = new ResizeObserver(measureMobileGeometry)
    ro.observe(stage)
    return () => ro.disconnect()
  }, [measureMobileGeometry])

  // Re-measure mobile path arc lengths ONLY when mobileLayout or reducedMotion changes (never on scroll)
  useEffect(() => {
    const mPath = mobilePathRef.current
    if (!mPath) return
    const total = mPath.getTotalLength()
    const lens = MILESTONES.map((m, i) =>
      findClosestPathLength(mPath, m.mobileX, mobileLayout.nodeYs[i] ?? 24)
    )
    const nextMetrics: PathMetrics = {
      totalLength: total,
      stopLengths: lens,
      stopProgress: lens.map((l) => l / total),
    }
    mobileMetricsRef.current = nextMetrics
    mPath.style.strokeDasharray = `${total}`
    setMetricsSnapshot((prev) => ({ ...prev, mobile: nextMetrics }))

    syncMobileProgress(mobileProgressRef.current, reducedMotion)
  }, [mobileLayout, reducedMotion, syncMobileProgress])

  // Measure desktop path once and wire zero-re-render ScrollTrigger
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    setReducedMotion(prefersReduced)

    const dPath = desktopPathRef.current
    const dHalo = desktopHaloRef.current
    if (dPath) {
      const total = dPath.getTotalLength()
      const lens = MILESTONES.map((m) => findClosestPathLength(dPath, m.svgX, m.svgY))
      const nextDesktop: PathMetrics = {
        totalLength: total,
        stopLengths: lens,
        stopProgress: lens.map((l) => l / total),
      }
      desktopMetricsRef.current = nextDesktop
      dPath.style.strokeDasharray = `${total}`
      if (dHalo) dHalo.style.strokeDasharray = `${total}`
      setMetricsSnapshot((prev) => ({ ...prev, desktop: nextDesktop }))
    }

    if (prefersReduced) {
      syncDesktopProgress(1, true)
      syncMobileProgress(1, true)
      return
    }

    syncDesktopProgress(0, false)
    syncMobileProgress(0, false)

    const ctx = gsap.context(() => {
      if (desktopStageRef.current) {
        ScrollTrigger.create({
          trigger: desktopStageRef.current,
          start: "top 80%",
          end: "bottom 72%",
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            syncDesktopProgress(self.progress, false)
          },
        })
      }

      if (mobileStageRef.current) {
        ScrollTrigger.create({
          trigger: mobileStageRef.current,
          start: "top 82%",
          end: "bottom 76%",
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            syncMobileProgress(self.progress, false)
          },
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [syncDesktopProgress, syncMobileProgress])

  // Highlighted timeline segment dasharray/dashoffset around focused milestone
  const highlightSegment = useMemo(() => {
    if (focusedIdx === null) return null

    const getSegment = (metrics: PathMetrics, idx: number) => {
      const center = metrics.stopLengths[idx] ?? 0
      const prev = idx > 0 ? metrics.stopLengths[idx - 1] : 0
      const next =
        idx < metrics.stopLengths.length - 1 ? metrics.stopLengths[idx + 1] : metrics.totalLength
      const start = Math.max(0, center - (center - prev) * 0.55)
      const end = Math.min(metrics.totalLength, center + (next - center) * 0.55)
      const segLen = Math.max(40, end - start)
      return {
        dashArray: `${segLen} ${metrics.totalLength}`,
        dashOffset: -start,
      }
    }

    return {
      desktop: getSegment(metricsSnapshot.desktop, focusedIdx),
      mobile: getSegment(metricsSnapshot.mobile, focusedIdx),
    }
  }, [focusedIdx, metricsSnapshot])

  return (
    <section
      ref={sectionRef}
      id="experience"
      aria-label="Career journey timeline"
      className="exp-root relative bg-[#050505] text-white py-24 md:py-36 overflow-hidden border-t border-white/[0.08] selection:bg-white selection:text-black"
    >
      <style>{`
        .exp-ms .exp-node-halo { opacity: 0; transform: scale(0.75); }
        .exp-ms .exp-node-core { width: 10px; height: 10px; background: rgba(255,255,255,0.3); box-shadow: none; }
        .exp-ms .exp-stem { opacity: 0.25; }
        .exp-ms .exp-copy { opacity: 0; }
        .exp-ms[data-pos="above"] .exp-copy { transform: translate3d(calc(-50% - 10px), 14px, 0); }
        .exp-ms[data-pos="below"] .exp-copy { transform: translate3d(calc(-50% - 10px), -14px, 0); }

        .exp-ms[data-reached="true"] .exp-node-halo { opacity: 1; transform: scale(1); background: rgba(255,255,255,0.14); }
        .exp-ms[data-reached="true"] .exp-node-core { width: 12px; height: 12px; background: #EAEAEA; box-shadow: 0 0 12px rgba(255,255,255,0.85), 0 0 0 4px rgba(255,255,255,0.09); }
        .exp-ms[data-reached="true"] .exp-stem { opacity: 0.8; }
        .exp-ms[data-reached="true"] .exp-copy { opacity: 1; transform: translate3d(-50%, 0, 0); }

        .exp-ms[data-dimmed="true"] .exp-copy { opacity: 0.36; }
        .exp-ms[data-dimmed="true"] .exp-stem { opacity: 0.3; }

        .exp-ms[data-focused="true"] .exp-node-halo { opacity: 1; transform: scale(1.2); background: rgba(229,193,88,0.26); }
        .exp-ms[data-focused="true"] .exp-node-core { width: 14px; height: 14px; background: #F5E6B8; box-shadow: 0 0 16px rgba(245,230,184,0.95), 0 0 0 4px rgba(229,193,88,0.2); }
        .exp-ms[data-focused="true"] .exp-stem { opacity: 1; }
        .exp-ms[data-focused="true"] .exp-copy { opacity: 1; transform: translate3d(calc(-50% + 4px), 0, 0); }

        .exp-mcard { opacity: 0.28; transform: translate3d(0, 12px, 0); }
        .exp-mcard[data-reached="true"] { opacity: 1; transform: translate3d(0, 0, 0); }
        .exp-mnode .exp-mnode-halo { opacity: 0; }
        .exp-mnode[data-reached="true"] .exp-mnode-halo { opacity: 1; }
      `}</style>

      {/* Subtle Dark World-Map Atmosphere + Radial Vignette */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 75% 55% at 50% 48%, rgba(255,255,255,0.035) 0%, rgba(5,5,5,0) 75%)",
          }}
        />
        <img
          src="/world-map.svg"
          alt=""
          aria-hidden="true"
          className="absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2 w-[1180px] max-w-[130%] h-auto opacity-[0.04] grayscale invert select-none"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, #050505 0%, rgba(5,5,5,0) 16%, rgba(5,5,5,0) 84%, #050505 100%)",
          }}
        />
      </div>

      <div className="max-w-[1360px] mx-auto px-6 md:px-12 lg:px-16 relative z-10">
        {/* 1. Section Introduction */}
        <header className="max-w-3xl mb-16 md:mb-24">
          <div className="flex items-center gap-3 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E5C158] shadow-[0_0_10px_rgba(229,193,88,0.8)]" />
            <span className="text-[11px] font-mono font-semibold tracking-[0.26em] text-white/55 uppercase">
              THE JOURNEY SO FAR
            </span>
          </div>

          <h2
            className={`text-[2.4rem] sm:text-5xl md:text-6xl lg:text-[68px] font-bold tracking-tight leading-[1.02] text-[#F5F5F5] ${archivo.className}`}
          >
            Every step{" "}
            <span
              className={`font-normal italic text-[#EAEAEA] ${instrument.className}`}
              style={{ letterSpacing: "-0.01em" }}
            >
              shaped the next.
            </span>
          </h2>

          <p className="mt-5 text-sm sm:text-base md:text-lg text-neutral-400 leading-relaxed max-w-xl font-normal">
            From foundational science and information technology to building autonomous AI interfaces and shipping production web products.
          </p>
        </header>

        {/* 2A. Desktop & Tablet Winding Bezier Timeline (>= 768px) */}
        <div
          ref={desktopStageRef}
          className="hidden md:block relative w-full md:h-[700px] lg:h-[780px] xl:h-[820px]"
        >
          {/* SVG Serpentine Path (GPU-friendly: crisp vector strokes + lightweight CSS drop-shadow) */}
          <svg
            viewBox="0 0 1200 860"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full overflow-visible pointer-events-none drop-shadow-[0_0_8px_rgba(234,234,234,0.28)]"
            aria-hidden="true"
          >
            {/* Subtle unrevealed track */}
            <path
              d={DESKTOP_PATH_D}
              fill="none"
              stroke="rgba(255,255,255,0.11)"
              strokeWidth="1.5"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />

            {/* Soft outer glow stroke synchronized imperatively without filter raster lag */}
            <path
              ref={desktopHaloRef}
              d={DESKTOP_PATH_D}
              fill="none"
              stroke="rgba(234,234,234,0.14)"
              strokeWidth="7"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              style={{ willChange: "stroke-dashoffset" }}
            />

            {/* Main crisp white curved path */}
            <path
              ref={desktopPathRef}
              d={DESKTOP_PATH_D}
              fill="none"
              stroke="#EAEAEA"
              strokeWidth="2"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              style={{ willChange: "stroke-dashoffset" }}
            />

            {/* Highlighted active segment when hovering or selecting a milestone */}
            {highlightSegment && (
              <path
                d={DESKTOP_PATH_D}
                fill="none"
                stroke="#F5E6B8"
                strokeWidth="3"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                style={{
                  strokeDasharray: highlightSegment.desktop.dashArray,
                  strokeDashoffset: highlightSegment.desktop.dashOffset,
                }}
              />
            )}
          </svg>

          {/* Nodes, Vertical Connector Stems & Editorial Milestone Content */}
          {MILESTONES.map((item, idx) => {
            const isFocused = focusedIdx === idx
            const isDimmed = focusedIdx !== null && focusedIdx !== idx
            const isAbove = item.placement === "above"

            const leftPct = (item.svgX / 1200) * 100
            const topPct = (item.svgY / 860) * 100

            return (
              <div
                key={item.id}
                ref={(el) => {
                  desktopItemRefs.current[idx] = el
                }}
                data-reached={reducedMotion ? "true" : "false"}
                data-focused={isFocused ? "true" : "false"}
                data-dimmed={isDimmed ? "true" : "false"}
                data-pos={item.placement}
                className="exp-ms absolute"
                style={{ left: `${leftPct}%`, top: `${topPct}%` }}
              >
                {/* Luminous Circular Node on exact curve vertex */}
                <button
                  type="button"
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  onFocus={() => setHoveredIdx(idx)}
                  onBlur={() => setHoveredIdx(null)}
                  onClick={() => setSelectedIdx((prev) => (prev === idx ? null : idx))}
                  aria-label={`${item.period} — ${item.role} at ${item.organization}`}
                  aria-pressed={selectedIdx === idx}
                  className="group relative z-30 w-8 h-8 flex items-center justify-center cursor-pointer focus-visible:outline-none"
                  style={{ transform: "translate(-50%, -50%)" }}
                >
                  <span className="exp-node-halo absolute w-6 h-6 rounded-full transition-all duration-300" />
                  <span className="exp-node-core relative rounded-full transition-all duration-300 group-hover:scale-125" />
                </button>

                {/* Thin Vertical Connector Stem extending up or down from node */}
                <span
                  aria-hidden="true"
                  className={`exp-stem pointer-events-none absolute left-0 w-[1px] transition-opacity duration-300 ${
                    isAbove ? "bottom-[14px] h-10 lg:h-12" : "top-[14px] h-10 lg:h-12"
                  }`}
                  style={{
                    transform: "translateX(-50%)",
                    background: isAbove
                      ? isFocused
                        ? "linear-gradient(to top, rgba(245,230,184,0.9), rgba(245,230,184,0.12))"
                        : "linear-gradient(to top, rgba(234,234,234,0.7), rgba(234,234,234,0.08))"
                      : isFocused
                      ? "linear-gradient(to bottom, rgba(245,230,184,0.9), rgba(245,230,184,0.12))"
                      : "linear-gradient(to bottom, rgba(234,234,234,0.7), rgba(234,234,234,0.08))",
                  }}
                />

                {/* Borderless Editorial Experience Content */}
                <div
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  onClick={() => setSelectedIdx((prev) => (prev === idx ? null : idx))}
                  className={`exp-copy absolute left-0 w-[250px] lg:w-[295px] xl:w-[320px] cursor-pointer select-none transition-all duration-500 ease-out will-change-transform ${
                    isAbove
                      ? "bottom-[62px] lg:bottom-[70px] flex flex-col justify-end"
                      : "top-[62px] lg:top-[70px]"
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2 mb-1.5">
                    <span
                      className={`text-xs lg:text-[13px] font-semibold tracking-tight transition-colors duration-300 ${
                        isFocused ? "text-[#F5E6B8]" : "text-white"
                      }`}
                    >
                      {item.period}
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/40">
                      {item.id} · {item.stage}
                    </span>
                  </div>

                  <h3
                    className={`text-base lg:text-[19px] font-semibold tracking-tight leading-snug text-[#EAEAEA] transition-colors duration-300 ${archivo.className}`}
                  >
                    {item.role}
                  </h3>

                  <p className="text-xs font-mono tracking-wide text-white/55 mt-0.5 mb-2">
                    {item.organization} <span className="text-white/30">·</span>{" "}
                    <span className="text-white/40">{item.location}</span>
                  </p>

                  <p className="text-xs lg:text-[13px] text-neutral-400 leading-relaxed mb-3">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-x-2.5 gap-y-1">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`text-[10px] font-mono tracking-wider transition-colors duration-300 ${
                          isFocused ? "text-[#E5C158]/90" : "text-white/45"
                        }`}
                      >
                        #{tag.replace(/\s+/g, "")}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* 2B. Mobile Vertical Curved Timeline (< 768px) */}
        <div ref={mobileStageRef} className="block md:hidden relative pl-[68px] py-2">
          {/* Continuous Vertical Curved SVG Track aligned to measured card positions */}
          <svg
            viewBox={`0 0 64 ${mobileLayout.height}`}
            className="absolute left-0 top-0 w-[64px] h-full overflow-visible pointer-events-none drop-shadow-[0_0_6px_rgba(234,234,234,0.28)]"
            aria-hidden="true"
          >
            {/* Track background */}
            <path
              d={mobileLayout.pathD}
              fill="none"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />

            {/* Progressive glowing path */}
            <path
              ref={mobilePathRef}
              d={mobileLayout.pathD}
              fill="none"
              stroke="#EAEAEA"
              strokeWidth="2"
              strokeLinecap="round"
              style={{ willChange: "stroke-dashoffset" }}
            />

            {/* Highlighted active segment on tap/focus */}
            {highlightSegment && (
              <path
                d={mobileLayout.pathD}
                fill="none"
                stroke="#F5E6B8"
                strokeWidth="3"
                strokeLinecap="round"
                style={{
                  strokeDasharray: highlightSegment.mobile.dashArray,
                  strokeDashoffset: highlightSegment.mobile.dashOffset,
                }}
              />
            )}

            {/* Connector lines and glowing nodes directly in SVG coordinate space */}
            {MILESTONES.map((item, idx) => {
              const cy = mobileLayout.nodeYs[idx] ?? 24 + idx * 180
              const cx = item.mobileX
              const isFocused = focusedIdx === idx

              return (
                <g
                  key={item.id}
                  ref={(el) => {
                    mobileNodeRefs.current[idx] = el
                  }}
                  data-reached={reducedMotion ? "true" : "false"}
                  className="exp-mnode"
                >
                  <line
                    x1={cx + 7}
                    y1={cy}
                    x2={60}
                    y2={cy}
                    stroke={isFocused ? "rgba(245,230,184,0.85)" : "rgba(234,234,234,0.38)"}
                    strokeWidth="1"
                  />
                  <circle
                    className="exp-mnode-halo transition-opacity duration-300"
                    cx={cx}
                    cy={cy}
                    r={isFocused ? 11 : 9}
                    fill={isFocused ? "rgba(229,193,88,0.24)" : "rgba(255,255,255,0.12)"}
                  />
                  <circle
                    cx={cx}
                    cy={cy}
                    r={isFocused ? 5.5 : 4.5}
                    fill={isFocused ? "#F5E6B8" : "#EAEAEA"}
                  />
                </g>
              )
            })}
          </svg>

          {/* Vertical Milestones Stack */}
          <div className="flex flex-col gap-12">
            {MILESTONES.map((item, idx) => {
              const isFocused = focusedIdx === idx

              return (
                <div
                  key={item.id}
                  ref={(el) => {
                    mobileCardRefs.current[idx] = el
                  }}
                  data-reached={reducedMotion ? "true" : "false"}
                  onClick={() => setSelectedIdx((prev) => (prev === idx ? null : idx))}
                  className="exp-mcard relative cursor-pointer transition-all duration-500 ease-out will-change-transform"
                >
                  <div className="flex items-baseline justify-between gap-2 mb-1">
                    <span
                      className={`text-xs font-semibold tracking-tight ${
                        isFocused ? "text-[#F5E6B8]" : "text-white"
                      }`}
                    >
                      {item.period}
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/40">
                      {item.id} · {item.stage}
                    </span>
                  </div>

                  <h3 className={`text-lg font-semibold text-[#EAEAEA] leading-snug ${archivo.className}`}>
                    {item.role}
                  </h3>

                  <p className="text-xs font-mono text-white/55 mt-0.5 mb-2">
                    {item.organization} · <span className="text-white/40">{item.location}</span>
                  </p>

                  <p className="text-xs text-neutral-400 leading-relaxed mb-2.5">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-x-2.5 gap-y-1">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`text-[10px] font-mono tracking-wider ${
                          isFocused ? "text-[#E5C158]/90" : "text-white/45"
                        }`}
                      >
                        #{tag.replace(/\s+/g, "")}
                      </span>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
