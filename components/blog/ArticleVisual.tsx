"use client"

import { motion, useReducedMotion } from "framer-motion"
import type { BlogVisualKind } from "@/lib/blog"

interface ArticleVisualProps {
  kind: BlogVisualKind
  accent?: string
  variant?: "card" | "cover"
  className?: string
  label?: string
}

export function ArticleVisual({
  kind,
  accent = "#55D6D0",
  variant = "card",
  className = "",
  label,
}: ArticleVisualProps) {
  const prefersReducedMotion = useReducedMotion()
  const isCover = variant === "cover"

  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden bg-[#101012] border border-[#292929] select-none ${
        isCover ? "rounded-2xl min-h-[240px] sm:min-h-[300px] md:min-h-[340px]" : "rounded-xl h-32 sm:h-36"
      } ${className}`}
    >
      {/* Subtle coordinate dot matrix background */}
      <div
        className="absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.11) 1px, transparent 1px)",
          backgroundSize: isCover ? "22px 22px" : "18px 18px",
        }}
      />

      {/* Ambient corner accent */}
      <div
        className="absolute -bottom-16 -right-12 w-56 h-56 rounded-full blur-3xl opacity-15 pointer-events-none transition-opacity duration-500 group-hover:opacity-30"
        style={{ backgroundColor: accent }}
      />

      {/* Top technical frame indicator */}
      <div className="relative z-10 flex items-center justify-between px-4 pt-3.5 text-[10px] font-mono uppercase tracking-[0.2em] text-[#A1A1A1]">
        <span className="flex items-center gap-2">
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ backgroundColor: accent }}
          />
          {label ?? kindLabel(kind)}
        </span>
        <span className="text-[#666666]">{isCover ? "FIG. 01" : "SYS"}</span>
      </div>

      {/* Category-specific visual treatment */}
      <div className="relative z-10 w-full h-[calc(100%-30px)] flex items-center justify-center p-2.5 sm:p-3">
        {kind === "agentic" && (
          <AgenticNetworkVisual
            accent={accent}
            animate={!prefersReducedMotion}
            isCover={isCover}
          />
        )}
        {kind === "engineering" && (
          <EngineeringStreamVisual
            accent={accent}
            animate={!prefersReducedMotion}
            isCover={isCover}
          />
        )}
        {kind === "experiments" && (
          <ExperimentsChartVisual
            accent={accent}
            animate={!prefersReducedMotion}
            isCover={isCover}
          />
        )}
        {kind === "design" && (
          <DesignWireframeVisual
            accent={accent}
            animate={!prefersReducedMotion}
            isCover={isCover}
          />
        )}
        {kind === "personal" && (
          <PersonalTimelineVisual
            accent={accent}
            animate={!prefersReducedMotion}
            isCover={isCover}
          />
        )}
        {kind === "ai-architecture" && (
          <AiArchitectureHeroVisual
            accent={accent}
            animate={!prefersReducedMotion}
            isCover={isCover}
          />
        )}
        {kind === "hiring-frontier" && (
          <HiringFrontierHeroVisual
            accent={accent}
            animate={!prefersReducedMotion}
            isCover={isCover}
          />
        )}
      </div>
    </div>
  )
}

function kindLabel(kind: BlogVisualKind): string {
  switch (kind) {
    case "agentic":
      return "AGENT GRAPH"
    case "engineering":
      return "RUNTIME STREAM"
    case "experiments":
      return "CONVERGENCE TRACE"
    case "design":
      return "MOTION + GRID"
    case "personal":
      return "FIELD LOG"
    case "ai-architecture":
      return "AI-NATIVE ARCHITECTURE"
    case "hiring-frontier":
      return "TALENT INTELLIGENCE"
  }
}

function HiringFrontierHeroVisual({
  accent,
  animate,
  isCover,
}: {
  accent: string
  animate: boolean
  isCover: boolean
}) {
  return (
    <svg
      viewBox="0 0 520 190"
      className={`w-full h-full ${isCover ? "max-w-[760px]" : "max-w-[440px]"} transition-transform duration-500 ease-out group-hover:scale-[1.02]`}
      fill="none"
    >
      {/* Multi-signal convergence lines */}
      <path
        d="M126 42 H190 L248 95 M126 95 H248 M126 148 H190 L248 95 M276 95 H364"
        stroke="#2E2E35"
        strokeWidth="1.5"
      />
      <motion.path
        d="M126 42 H190 L248 95 M126 95 H248 M126 148 H190 L248 95 M276 95 H364"
        stroke={accent}
        strokeWidth="1.5"
        strokeDasharray="5 6"
        initial={false}
        animate={animate ? { strokeDashoffset: [22, 0] } : undefined}
        transition={{ repeat: Infinity, duration: 2.8, ease: "linear" }}
      />

      {/* Left Signal Nodes */}
      {[
        { y: 26, title: "SKILLS", sub: "Real architecture" },
        { y: 79, title: "PROJECTS", sub: "Shipped proof" },
        { y: 132, title: "PROBLEM SOLVING", sub: "Structured depth" },
      ].map((sig) => (
        <g key={sig.title}>
          <rect x="14" y={sig.y} width="112" height="32" rx="8" fill="#151518" stroke="#292930" />
          <circle cx="28" cy={sig.y + 16} r="2.5" fill={accent} />
          <text x="38" y={sig.y + 14} fill="#F5F5F5" fontSize="8.5" fontFamily="monospace" fontWeight="600">
            {sig.title}
          </text>
          <text x="38" y={sig.y + 25} fill="#888" fontSize="7.5" fontFamily="monospace">
            {sig.sub}
          </text>
        </g>
      ))}

      {/* Contextual Evaluation Hub */}
      <circle cx="260" cy="95" r="30" fill="#131618" stroke={accent} strokeWidth="1.7" />
      <text x="260" y="92" textAnchor="middle" fill="#F5F5F5" fontSize="8.5" fontFamily="monospace" fontWeight="700">
        CONTEXT
      </text>
      <text x="260" y="105" textAnchor="middle" fill={accent} fontSize="7.5" fontFamily="monospace">
        EVALUATION
      </text>

      {/* Human Oversight Decision Node */}
      <rect x="364" y="65" width="142" height="60" rx="12" fill="#151518" stroke={accent} strokeOpacity="0.55" />
      <text x="435" y="90" textAnchor="middle" fill="#F5F5F5" fontSize="9.5" fontFamily="monospace" fontWeight="700">
        HUMAN REVIEW
      </text>
      <text x="435" y="107" textAnchor="middle" fill="#A1A1AA" fontSize="8" fontFamily="monospace">
        HIGH-SIGNAL DECISION
      </text>
    </svg>
  )
}

function AiArchitectureHeroVisual({
  accent,
  animate,
  isCover,
}: {
  accent: string
  animate: boolean
  isCover: boolean
}) {
  return (
    <svg
      viewBox="0 0 520 190"
      className={`w-full h-full ${isCover ? "max-w-[760px]" : "max-w-[440px]"} transition-transform duration-500 ease-out group-hover:scale-[1.02]`}
      fill="none"
    >
      {/* Connection Rails */}
      <path
        d="M84 95 H156 M236 95 H272 M272 95 V46 H298 M272 95 H298 M272 95 V144 H298 M420 46 H438 V95 M420 95 H438 M420 144 H438 V95"
        stroke="#302D3A"
        strokeWidth="1.5"
      />
      <motion.path
        d="M84 95 H156 M236 95 H272 M272 95 V46 H298 M272 95 H298 M272 95 V144 H298"
        stroke={accent}
        strokeWidth="1.6"
        strokeDasharray="6 6"
        initial={false}
        animate={animate ? { strokeDashoffset: [24, 0] } : undefined}
        transition={{ repeat: Infinity, duration: 2.8, ease: "linear" }}
      />

      {/* User Intent Pill */}
      <rect x="14" y="75" width="70" height="40" rx="10" fill="#17161D" stroke="#322E40" />
      <text x="49" y="99" textAnchor="middle" fill="#E4E4E7" fontSize="9.5" fontFamily="monospace">
        INTENT
      </text>

      {/* Orchestration Hub */}
      <circle cx="196" cy="95" r="38" fill="#171421" stroke={accent} strokeWidth="1.8" />
      {animate && (
        <motion.circle
          cx="196"
          cy="95"
          r="46"
          stroke={accent}
          strokeOpacity="0.35"
          strokeWidth="1.2"
          animate={{ scale: [0.94, 1.07, 0.94], opacity: [0.2, 0.55, 0.2] }}
          transition={{ repeat: Infinity, duration: 3.2, ease: "easeInOut" }}
          style={{ transformOrigin: "196px 95px" }}
        />
      )}
      <text x="196" y="92" textAnchor="middle" fill="#F5F5F5" fontSize="9.5" fontFamily="monospace" fontWeight="700">
        ORCHESTRATOR
      </text>
      <text x="196" y="106" textAnchor="middle" fill="#55D6D0" fontSize="8" fontFamily="monospace">
        NEXT · FASTAPI
      </text>

      {/* LLM / RAG / TOOLS */}
      {[
        { y: 28, title: "LLM", sub: "Reasoning" },
        { y: 77, title: "RAG", sub: "Vector Search" },
        { y: 126, title: "TOOLS", sub: "External APIs" },
      ].map((item, i) => (
        <g key={item.title}>
          <rect
            x="298"
            y={item.y}
            width="122"
            height="36"
            rx="8"
            fill="#16151C"
            stroke={i === 1 ? accent : "#2D2B36"}
          />
          <text x="359" y={item.y + 15} textAnchor="middle" fill="#F5F5F5" fontSize="9" fontFamily="monospace" fontWeight="700">
            {item.title}
          </text>
          <text x="359" y={item.y + 27} textAnchor="middle" fill="#A1A1AA" fontSize="8" fontFamily="monospace">
            {item.sub}
          </text>
        </g>
      ))}

      {/* Persistent Memory Block */}
      <rect x="438" y="66" width="68" height="58" rx="10" fill="#17161D" stroke="#322E40" />
      <text x="472" y="91" textAnchor="middle" fill="#F5F5F5" fontSize="9" fontFamily="monospace" fontWeight="600">
        DATA
      </text>
      <text x="472" y="106" textAnchor="middle" fill="#55D6D0" fontSize="8" fontFamily="monospace">
        PG · VEC
      </text>
    </svg>
  )
}

function AgenticNetworkVisual({
  accent,
  animate,
  isCover,
}: {
  accent: string
  animate: boolean
  isCover: boolean
}) {
  return (
    <svg
      viewBox="0 0 360 150"
      className={`w-full h-full ${isCover ? "max-w-[680px]" : "max-w-[330px]"} transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
      fill="none"
    >
      {/* Connection topology lines */}
      <path
        d="M52 75 L154 75 M186 75 L278 36 M186 75 L290 75 M186 75 L278 114"
        stroke="#2E2E32"
        strokeWidth="1.5"
      />
      <motion.path
        d="M52 75 L154 75 M186 75 L278 36 M186 75 L290 75 M186 75 L278 114"
        stroke={accent}
        strokeWidth="1.5"
        strokeDasharray="6 6"
        initial={false}
        animate={animate ? { strokeDashoffset: [24, 0] } : undefined}
        transition={{ repeat: Infinity, duration: 2.6, ease: "linear" }}
        opacity={0.8}
      />

      {/* Input Intent Node */}
      <rect
        x="16"
        y="59"
        width="46"
        height="32"
        rx="8"
        fill="#151515"
        stroke="#292929"
      />
      <text
        x="39"
        y="78"
        textAnchor="middle"
        fill="#A1A1A1"
        fontSize="8.5"
        fontFamily="monospace"
      >
        INTENT
      </text>

      {/* Orchestrator Hub */}
      <circle cx="170" cy="75" r="24" fill="#18181B" stroke={accent} strokeWidth="1.5" />
      {animate && (
        <motion.circle
          cx="170"
          cy="75"
          r="31"
          stroke={accent}
          strokeOpacity="0.35"
          strokeWidth="1"
          animate={{ scale: [0.92, 1.08, 0.92], opacity: [0.2, 0.6, 0.2] }}
          transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
          style={{ transformOrigin: "170px 75px" }}
        />
      )}
      <text
        x="170"
        y="78"
        textAnchor="middle"
        fill="#F5F5F5"
        fontSize="9"
        fontFamily="monospace"
        fontWeight="600"
      >
        LOOP
      </text>

      {/* Tool Branch Nodes */}
      {[
        { x: 278, y: 24, label: "SCHEMA" },
        { x: 288, y: 63, label: "TOOLS" },
        { x: 278, y: 102, label: "GUARD" },
      ].map((node, i) => (
        <g key={node.label}>
          <rect
            x={node.x}
            y={node.y}
            width="64"
            height="24"
            rx="6"
            fill="#151515"
            stroke={i === 1 ? accent : "#292929"}
            strokeOpacity={i === 1 ? 0.65 : 1}
          />
          <circle
            cx={node.x + 11}
            cy={node.y + 12}
            r="2.5"
            fill={i === 1 ? accent : "#666"}
          />
          <text
            x={node.x + 20}
            y={node.y + 15}
            fill="#E5E5E5"
            fontSize="8"
            fontFamily="monospace"
          >
            {node.label}
          </text>
        </g>
      ))}
    </svg>
  )
}

function EngineeringStreamVisual({
  accent,
  animate,
  isCover,
}: {
  accent: string
  animate: boolean
  isCover: boolean
}) {
  return (
    <div
      className={`w-full ${isCover ? "max-w-[640px]" : "max-w-[330px]"} bg-[#151515] border border-[#292929] rounded-lg p-3 font-mono text-[10px] leading-relaxed transition-transform duration-500 ease-out group-hover:-translate-y-0.5`}
    >
      <div className="flex items-center justify-between border-b border-[#242424] pb-2 mb-2.5">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#333]" />
          <span className="w-2 h-2 rounded-full bg-[#333]" />
          <span className="w-2 h-2 rounded-full bg-[#333]" />
          <span className="ml-2 text-[#888]">stream/route.ts</span>
        </div>
        <span style={{ color: accent }}>200 OK</span>
      </div>

      <div className="space-y-1.5 text-[#A1A1A1]">
        <div className="flex items-center gap-2">
          <span className="text-[#555] select-none">01</span>
          <span>
            <span style={{ color: accent }}>const</span> stream ={" "}
            <span className="text-[#F5F5F5]">ReadableStream</span>()
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[#555] select-none">02</span>
          <span>
            <span style={{ color: accent }}>await</span> edgeFlush(chunk, req.signal)
          </span>
        </div>
      </div>

      {/* Streaming throughput bars */}
      <div className="mt-3 pt-2.5 border-t border-[#222] grid grid-cols-4 gap-2 items-end">
        {[46, 78, 62, 92].map((w, i) => (
          <div key={i} className="space-y-1">
            <div className="h-1.5 w-full rounded-full bg-[#222] overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ backgroundColor: i === 3 ? accent : "#52525B", width: `${w}%` }}
                initial={false}
                animate={animate ? { opacity: [0.65, 1, 0.65] } : undefined}
                transition={{
                  repeat: Infinity,
                  duration: 2.2,
                  delay: i * 0.25,
                }}
              />
            </div>
            <div className="text-[8px] text-[#666]">T+{i + 1}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

function ExperimentsChartVisual({
  accent,
  animate,
  isCover,
}: {
  accent: string
  animate: boolean
  isCover: boolean
}) {
  return (
    <svg
      viewBox="0 0 360 150"
      className={`w-full h-full ${isCover ? "max-w-[680px]" : "max-w-[330px]"} transition-transform duration-500 ease-out group-hover:scale-[1.02]`}
      fill="none"
    >
      {/* Grid guidelines */}
      {[30, 65, 100, 130].map((y) => (
        <line
          key={y}
          x1="28"
          y1={y}
          x2="338"
          y2={y}
          stroke="#232327"
          strokeDasharray={y === 130 ? undefined : "3 4"}
          strokeWidth="1"
        />
      ))}

      {/* Baseline Mean (muted) */}
      <path
        d="M32 108 C88 104, 132 82, 186 78 C240 74, 286 58, 334 52"
        stroke="#4B4B52"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />

      {/* Active Hybrid Convergence Curve */}
      <motion.path
        d="M32 118 C78 112, 114 48, 174 42 C226 37, 272 28, 334 24"
        stroke={accent}
        strokeWidth="2.2"
        strokeLinecap="round"
        initial={animate ? { pathLength: 0.7 } : false}
        whileInView={animate ? { pathLength: 1 } : undefined}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: "easeOut" }}
      />

      {/* Plotted data points */}
      {[
        { cx: 32, cy: 118 },
        { cx: 118, cy: 62 },
        { cx: 186, cy: 41 },
        { cx: 266, cy: 30 },
        { cx: 334, cy: 24 },
      ].map((pt, idx) => (
        <g key={idx}>
          <circle cx={pt.cx} cy={pt.cy} r="4.5" fill="#101012" stroke={accent} strokeWidth="2" />
        </g>
      ))}

      <rect x="252" y="8" width="84" height="18" rx="4" fill="#18181B" stroke="#292929" />
      <text x="294" y="20" textAnchor="middle" fill={accent} fontSize="8.5" fontFamily="monospace">
        -38% VARIANCE
      </text>
    </svg>
  )
}

function DesignWireframeVisual({
  accent,
  animate,
  isCover,
}: {
  accent: string
  animate: boolean
  isCover: boolean
}) {
  return (
    <div
      className={`w-full ${isCover ? "max-w-[640px]" : "max-w-[330px]"} grid grid-cols-12 gap-2.5 items-center transition-transform duration-500 ease-out group-hover:-translate-y-0.5`}
    >
      {/* Left Wireframe Skeleton */}
      <div className="col-span-6 bg-[#151515] border border-[#292929] rounded-lg p-2.5 space-y-2">
        <div className="flex items-center justify-between">
          <div className="h-2 w-12 rounded bg-[#2A2A2E]" />
          <div
            className="h-2 w-5 rounded"
            style={{ backgroundColor: accent }}
          />
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          <div className="h-8 rounded bg-[#1D1D21] border border-[#2A2A2E]" />
          <div className="h-8 rounded bg-[#1D1D21] border border-[#2A2A2E]" />
          <div
            className="h-8 rounded border"
            style={{
              backgroundColor: "rgba(181, 232, 83, 0.08)",
              borderColor: "rgba(181, 232, 83, 0.35)",
            }}
          />
        </div>
        <div className="h-2 w-3/4 rounded bg-[#242428]" />
      </div>

      {/* Right Spring Response SVG */}
      <div className="col-span-6 bg-[#151515] border border-[#292929] rounded-lg p-2.5">
        <div className="text-[8px] font-mono uppercase tracking-wider text-[#888] mb-1">
          SPRING K=420 D=34
        </div>
        <svg viewBox="0 0 140 64" className="w-full h-14" fill="none">
          <line x1="0" y1="22" x2="140" y2="22" stroke="#28282D" strokeDasharray="3 3" />
          <motion.path
            d="M4 58 C26 56, 36 12, 54 16 C68 20, 74 23, 94 22 L136 22"
            stroke={accent}
            strokeWidth="2"
            strokeLinecap="round"
            animate={animate ? { opacity: [0.8, 1, 0.8] } : undefined}
            transition={{ repeat: Infinity, duration: 3.2 }}
          />
          <circle cx="94" cy="22" r="3.5" fill={accent} />
        </svg>
      </div>
    </div>
  )
}

function PersonalTimelineVisual({
  accent,
  animate,
  isCover,
}: {
  accent: string
  animate: boolean
  isCover: boolean
}) {
  return (
    <div
      className={`w-full ${isCover ? "max-w-[640px]" : "max-w-[330px]"} space-y-3 transition-transform duration-500 ease-out group-hover:-translate-y-0.5`}
    >
      <div className="flex items-center justify-between text-[9px] font-mono text-[#777]">
        <span>NOTE / 01</span>
        <span style={{ color: accent }}>SHIP &rarr; OBSERVE</span>
      </div>

      {/* Minimal horizontal timeline spine */}
      <div className="relative py-3">
        <div className="h-px w-full bg-[#292929]" />
        <div className="relative -mt-[5px] flex items-center justify-between px-2">
          {[
            { label: "HTTP", active: false },
            { label: "DOM", active: false },
            { label: "STATE", active: true },
            { label: "CRAFT", active: false },
          ].map((stop, idx) => (
            <div key={stop.label} className="flex flex-col items-center gap-2">
              <motion.span
                className="w-2.5 h-2.5 rounded-full border"
                style={{
                  backgroundColor: stop.active ? accent : "#151515",
                  borderColor: stop.active ? accent : "#52525B",
                }}
                animate={
                  animate && stop.active
                    ? { scale: [1, 1.28, 1] }
                    : undefined
                }
                transition={{ repeat: Infinity, duration: 2.8, delay: idx * 0.2 }}
              />
              <span
                className="text-[9px] font-mono tracking-wider"
                style={{ color: stop.active ? "#F5F5F5" : "#71717A" }}
              >
                {stop.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
