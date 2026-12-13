"use client"

import { useState } from "react"
import { motion, useReducedMotion } from "framer-motion"
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"
import type { BlogAccentTone, BlogInteractiveType } from "@/lib/blog"
import { Chip } from "@/components/base/badges/chip"
import { Button } from "@/components/base/buttons/button"
import { ButtonGroup, ButtonGroupItem } from "@/components/base/buttons/button-group"
import { Meter } from "@/components/base/meter/meter"
import { ProgressBar } from "@/components/base/progress/progress"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/components/base/segmented-control/segmented-control"

interface InteractiveArticleVisualProps {
  widget: BlogInteractiveType
  caption: string
  tone?: BlogAccentTone
}

export function InteractiveArticleVisual({
  widget,
  caption,
  tone = "teal",
}: InteractiveArticleVisualProps) {
  const accent = tone === "lime" ? "#B5E853" : "#55D6D0"
  const chipColor = tone === "lime" ? "lime" : "cyan"

  return (
    <figure className="my-10 rounded-2xl bg-[#111113] border border-[#292929] p-5 sm:p-6">
      {widget === "agent-loop" && <AgentLoopLab accent={accent} />}
      {widget === "rsc-waterfall" && <RscWaterfallLab accent={accent} />}
      {widget === "motion-curve" && <MotionCurveLab accent={accent} />}
      {widget === "latency-chart" && <LatencyChartLab accent={accent} />}
      {widget === "learning-curve" && <LearningLayerLab accent={accent} />}
      {widget === "startup-tradeoffs" && <StartupTradeoffsLab accent={accent} />}
      {widget === "arch-comparison-chart" && <ArchComparisonChartLab accent={accent} />}
      {widget === "automation-progression-chart" && (
        <AutomationProgressionChartLab accent={accent} />
      )}

      <figcaption className="mt-4 pt-3 border-t border-[#222226] text-xs font-mono text-[#A1A1A1] flex items-center justify-between gap-4 flex-wrap">
        <span>{caption}</span>
        <Chip variant="caption" color={chipColor} className="text-[10px]">
          Board UI Interactive Module
        </Chip>
      </figcaption>
    </figure>
  )
}

function AgentLoopLab({ accent }: { accent: string }) {
  const steps = [
    {
      phase: "01. PLAN",
      summary: "Decompose request against permitted read-only tools",
      payload: `{ "goal": "Verify deployment health", "nextTool": "getDeployStatus", "budgetLeft": 3 }`,
    },
    {
      phase: "02. CALL",
      summary: "Validate JSON arguments with Zod schema before invoking",
      payload: `{ "tool": "getDeployStatus", "args": { "project": "hello-wasim", "env": "production" } }`,
    },
    {
      phase: "03. OBSERVE",
      summary: "Normalize upstream payload & convert errors into recovery hints",
      payload: `{ "ok": true, "commit": "3d31c56", "readyState": "READY", "ttfbMs": 94 }`,
    },
    {
      phase: "04. STOP",
      summary: "Exit loop cleanly with structured response and source trace",
      payload: `{ "phase": "complete", "stepsUsed": 1, "confidence": "verified" }`,
    },
  ]
  const [active, setActive] = useState(0)

  return (
    <div className="space-y-4">
      <ButtonGroup aria-label="Agent loop phase selector" size="small">
        {steps.map((step, idx) => (
          <ButtonGroupItem
            key={step.phase}
            selected={active === idx}
            onClick={() => setActive(idx)}
            className="font-mono text-xs"
          >
            {step.phase}
          </ButtonGroupItem>
        ))}
      </ButtonGroup>

      <div className="rounded-xl bg-[#0A0A0C] border border-[#242428] p-4 space-y-2.5">
        <div className="flex items-center justify-between text-xs">
          <span className="font-mono font-semibold" style={{ color: accent }}>
            {steps[active].phase}
          </span>
          <span className="text-[#888] font-mono">step {active + 1} / 4</span>
        </div>
        <p className="text-sm text-[#D4D4D8]">{steps[active].summary}</p>
        <pre className="text-xs font-mono text-[#A1A1A1] bg-[#141416] border border-[#222] rounded-lg p-3 overflow-x-auto">
          {steps[active].payload}
        </pre>
      </div>
    </div>
  )
}

function RscWaterfallLab({ accent }: { accent: string }) {
  const [mode, setMode] = useState<"blocking" | "streaming">("streaming")

  const rows =
    mode === "streaming"
      ? [
          { name: "Shell + Metadata", pct: 25, time: "85ms" },
          { name: "RSC Article Data", pct: 45, time: "140ms" },
          { name: "Streamed Interactive Chunks", pct: 75, time: "streamed" },
        ]
      : [
          { name: "HTML Shell", pct: 30, time: "110ms" },
          { name: "Client SDK Hydration", pct: 60, time: "340ms" },
          { name: "Full Blocking JSON Wait", pct: 100, time: "2,100ms" },
        ]

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="text-xs font-mono" style={{ color: accent }}>
          TIMELINE: {mode === "streaming" ? "FIRST CONTENT AT 85ms" : "BLOCKED UNTIL 2,550ms"}
        </div>

        <SegmentedControl
          aria-label="Response delivery mode"
          selectedKeys={[mode]}
          onSelectionChange={(keys) => {
            const next = Array.from(keys)[0] as "blocking" | "streaming" | undefined
            if (next) setMode(next)
          }}
        >
          <SegmentedControlItem id="streaming">Streaming RSC</SegmentedControlItem>
          <SegmentedControlItem id="blocking">Blocking Wait</SegmentedControlItem>
        </SegmentedControl>
      </div>

      <div className="space-y-3 bg-[#0A0A0C] border border-[#242428] rounded-xl p-4">
        {rows.map((row) => (
          <ProgressBar
            key={row.name}
            label={row.name}
            value={row.pct}
            valueLabel={row.time}
            size="sm"
          />
        ))}
      </div>
    </div>
  )
}

function MotionCurveLab({ accent }: { accent: string }) {
  const prefersReducedMotion = useReducedMotion()
  const presets = [
    { id: "editorial", label: "Editorial", stiffness: 320, damping: 30, mass: 0.9, note: "Zero overshoot settle — ideal for panels & cards." },
    { id: "snappy", label: "Snappy UI", stiffness: 520, damping: 32, mass: 0.7, note: "Immediate response for nav pills & toggles." },
    { id: "heavy", label: "Weighted", stiffness: 180, damping: 24, mass: 1.4, note: "Slow deliberate inertia for large drawers." },
  ] as const

  const [selectedId, setSelectedId] = useState<(typeof presets)[number]["id"]>("editorial")
  const [pulseCount, setPulseCount] = useState(0)
  const selected = presets.find((p) => p.id === selectedId) ?? presets[0]

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SegmentedControl
          aria-label="Spring preset"
          selectedKeys={[selectedId]}
          onSelectionChange={(keys) => {
            const next = Array.from(keys)[0] as (typeof presets)[number]["id"] | undefined
            if (next) {
              setSelectedId(next)
              setPulseCount((c) => c + 1)
            }
          }}
        >
          {presets.map((preset) => (
            <SegmentedControlItem key={preset.id} id={preset.id}>
              {preset.label}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>

        <Button
          variant="secondary"
          size="small"
          onClick={() => setPulseCount((c) => c + 1)}
        >
          Replay Spring
        </Button>
      </div>

      <div className="rounded-xl bg-[#0A0A0C] border border-[#242428] p-4 space-y-3">
        <div className="flex items-center justify-between text-xs font-mono text-[#888]">
          <span>
            stiffness: {selected.stiffness} · damping: {selected.damping} · mass: {selected.mass}
          </span>
        </div>

        <div className="h-12 rounded-lg bg-[#151518] border border-[#25252A] p-2 flex items-center overflow-hidden">
          <motion.div
            key={`${selected.id}-${pulseCount}`}
            initial={prefersReducedMotion ? false : { x: 0 }}
            animate={{ x: 180 }}
            transition={{
              type: "spring",
              stiffness: selected.stiffness,
              damping: selected.damping,
              mass: selected.mass,
            }}
            className="w-16 h-8 rounded-md flex items-center justify-center text-[10px] font-mono font-bold text-[#050505]"
            style={{ backgroundColor: accent }}
          >
            SPRING
          </motion.div>
        </div>

        <p className="text-xs text-[#A1A1A1]">{selected.note}</p>
      </div>
    </div>
  )
}

function LatencyChartLab({ accent }: { accent: string }) {
  const [concurrency, setConcurrency] = useState<"low" | "burst">("low")
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const points =
    concurrency === "low"
      ? [
          { label: "E10", p50: 112, p95: 148 },
          { label: "E20", p50: 96, p95: 124 },
          { label: "E30", p50: 84, p95: 109 },
          { label: "E40", p50: 78, p95: 98 },
          { label: "E50", p50: 74, p95: 92 },
        ]
      : [
          { label: "E10", p50: 145, p95: 295 },
          { label: "E20", p50: 128, p95: 238 },
          { label: "E30", p50: 118, p95: 196 },
          { label: "E40", p50: 110, p95: 164 },
          { label: "E50", p50: 106, p95: 146 },
        ]

  const currentPoint =
    activeIndex !== null && activeIndex < points.length
      ? points[activeIndex]
      : points[points.length - 1]

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-xs font-mono text-[#A1A1A1]">
            {currentPoint.label} · P95 {currentPoint.p95}ms (P50 {currentPoint.p50}ms)
          </span>
        </div>
        <SegmentedControl
          aria-label="Traffic profile"
          selectedKeys={[concurrency]}
          onSelectionChange={(keys) => {
            const next = Array.from(keys)[0] as "low" | "burst" | undefined
            if (next) setConcurrency(next)
          }}
        >
          <SegmentedControlItem id="low">Steady Load</SegmentedControlItem>
          <SegmentedControlItem id="burst">Burst Spikes</SegmentedControlItem>
        </SegmentedControl>
      </div>

      <div className="h-[220px] w-full rounded-xl bg-background-secondary-default border border-[#242428] p-3">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={points}
            margin={{ top: 8, right: 6, bottom: 0, left: 0 }}
            barCategoryGap="28%"
            barGap={4}
            onMouseMove={(state) => {
              const idx = Number(state?.activeTooltipIndex)
              if (state?.isTooltipActive && Number.isFinite(idx)) setActiveIndex(idx)
            }}
            onMouseLeave={() => setActiveIndex(null)}
          >
            <YAxis
              width={40}
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 11, fill: "var(--color-text-tertiary)" }}
            />
            <XAxis
              dataKey="label"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tick={{ fontSize: 12, fill: "var(--color-text-tertiary)" }}
            />
            <Tooltip content={() => null} cursor={{ fill: "var(--color-chart-track)", opacity: 0.45 }} />
            <Bar dataKey="p50" fill="#52525B" radius={[4, 4, 0, 0]} animationDuration={400} />
            <Bar dataKey="p95" fill={accent} radius={[4, 4, 0, 0]} animationDuration={400} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

function LearningLayerLab({ accent }: { accent: string }) {
  const layers = [
    {
      name: "01. Browser & Layout",
      owns: "Sticky positioning contexts, overflow clipping, compositor frames, focus management",
      symptom: "Skipping this creates broken sticky cards under overflow:hidden and sluggish scroll handlers.",
    },
    {
      name: "02. HTTP & Async",
      owns: "AbortController cancellation, streaming responses, caching headers, error normalization",
      symptom: "Skipping this leaks concurrent AI calls, flashes stale responses, and hides real failure reasons.",
    },
    {
      name: "03. Typed Systems",
      owns: "Clear prop invariants, accessible primitives, minimal state coupling",
      symptom: "Skipping this leaves fragile prop chains that break whenever copy or layout evolves.",
    },
  ]

  const [idx, setIdx] = useState(0)

  return (
    <div className="space-y-3">
      <ButtonGroup aria-label="Stack layer selector" size="small" className="flex-wrap">
        {layers.map((layer, i) => (
          <ButtonGroupItem
            key={layer.name}
            selected={idx === i}
            onClick={() => setIdx(i)}
            className="font-mono text-xs"
          >
            {layer.name}
          </ButtonGroupItem>
        ))}
      </ButtonGroup>

      <div className="rounded-xl bg-[#0A0A0C] border border-[#242428] p-4 space-y-2 text-sm">
        <p className="text-[#F5F5F5]">
          <span className="font-mono text-xs uppercase tracking-wider mr-2" style={{ color: accent }}>
            Governs:
          </span>
          {layers[idx].owns}
        </p>
        <p className="text-[#A1A1A1] text-xs leading-relaxed">
          When ignored: {layers[idx].symptom}
        </p>
      </div>
    </div>
  )
}

function StartupTradeoffsLab({ accent }: { accent: string }) {
  const [focus, setFocus] = useState<"polish" | "defer">("polish")

  const items =
    focus === "polish"
      ? [
          { title: "Core User Onboarding", detail: "Zero confusion on first visit; clear feedback at every step." },
          { title: "Error Recovery & Empty States", detail: "Explicit guidance when data is missing or APIs fail." },
          { title: "Typography & Mobile Reach", detail: "Crisp hierarchy across 390px screens and desktop displays." },
        ]
      : [
          { title: "Premature Micro-Abstraction", detail: "Wait for two or three concrete reuse cases before generalizing." },
          { title: "Secondary Admin Settings", detail: "Keep internal toggles plain until customer feedback stabilizes." },
          { title: "Speculative Custom Engines", detail: "Borrow proven primitives like React Aria and Framer Motion." },
        ]

  return (
    <div className="space-y-4">
      <SegmentedControl
        aria-label="Startup engineering focus"
        selectedKeys={[focus]}
        onSelectionChange={(keys) => {
          const next = Array.from(keys)[0] as "polish" | "defer" | undefined
          if (next) setFocus(next)
        }}
      >
        <SegmentedControlItem id="polish">High Polish Early</SegmentedControlItem>
        <SegmentedControlItem id="defer">Keep Plain &amp; Reversible</SegmentedControlItem>
      </SegmentedControl>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {items.map((item) => (
          <div
            key={item.title}
            className="rounded-xl bg-[#0A0A0C] border border-[#242428] p-3.5 space-y-1.5"
          >
            <h4 className="text-xs font-mono font-semibold" style={{ color: accent }}>
              {item.title}
            </h4>
            <p className="text-xs text-[#A1A1A1] leading-relaxed">{item.detail}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

/**
 * Powered by Board UI `Meter` (variant="dashes") + `SegmentedControl` + `Chip`.
 * Explicitly labeled as an illustrative qualitative comparison.
 */
function ArchComparisonChartLab({ accent }: { accent: string }) {
  const [view, setView] = useState<"ai-native" | "traditional">("ai-native")
  const dimensions = [
    {
      label: "Workflow Adaptability",
      traditional: 24,
      aiNative: 88,
      tradDesc: "Rule-based workflows",
      aiDesc: "Context-aware workflows",
    },
    {
      label: "Interaction Flexibility",
      traditional: 28,
      aiNative: 90,
      tradDesc: "Static UI controls",
      aiDesc: "Natural-language intent",
    },
    {
      label: "Reasoning Dynamism",
      traditional: 20,
      aiNative: 85,
      tradDesc: "Predefined conditions",
      aiDesc: "Dynamic reasoning",
    },
    {
      label: "Information Discovery",
      traditional: 32,
      aiNative: 86,
      tradDesc: "Manual filtering",
      aiDesc: "Intelligent RAG retrieval",
    },
    {
      label: "Execution Path",
      traditional: 26,
      aiNative: 84,
      tradDesc: "Fixed execution paths",
      aiDesc: "Tool-assisted workflows",
    },
  ]

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#A1A1A1]">
            Conceptual Comparison
          </span>
          <Chip variant="caption" color={view === "ai-native" ? "cyan" : "neutral"}>
            Qualitative
          </Chip>
        </div>
        <SegmentedControl
          aria-label="Architecture model selector"
          selectedKeys={[view]}
          onSelectionChange={(keys) => {
            const next = Array.from(keys)[0] as "ai-native" | "traditional" | undefined
            if (next) setView(next)
          }}
        >
          <SegmentedControlItem id="ai-native">AI-Native Focus</SegmentedControlItem>
          <SegmentedControlItem id="traditional">Traditional Focus</SegmentedControlItem>
        </SegmentedControl>
      </div>

      <div className="space-y-4 rounded-xl bg-background-secondary-default border border-[#24242A] p-4">
        {dimensions.map((d) => {
          const val = view === "ai-native" ? d.aiNative : d.traditional
          const sub = view === "ai-native" ? d.aiDesc : d.tradDesc
          return (
            <div key={d.label} className="space-y-1">
              <Meter
                label={d.label}
                value={val}
                valueLabel={sub}
                variant="dashes"
                size="sm"
                tone={view === "ai-native" ? "accent" : "warning"}
                style={{ color: view === "ai-native" ? accent : "#71717A" } as React.CSSProperties}
              />
            </div>
          )
        })}
      </div>
    </div>
  )
}

/**
 * Powered by Board UI's Recharts `BarChart` card pattern (`orders-chart-card.tsx` architecture)
 * + Board UI `Chip` + Board UI `Meter`. Explicitly labeled as conceptual progression.
 */
function AutomationProgressionChartLab({ accent }: { accent: string }) {
  const stages = [
    {
      label: "Rules",
      stage: "Traditional Automation",
      level: 1,
      autonomy: 20,
      guardrails: 22,
      capability: "Executes predefined deterministic rules cleanly when inputs stay predictable.",
    },
    {
      label: "LLM",
      stage: "LLM Applications",
      level: 2,
      autonomy: 38,
      guardrails: 44,
      capability: "Understands and generates natural language, though unaware of private live data.",
    },
    {
      label: "RAG",
      stage: "RAG Applications",
      level: 3,
      autonomy: 58,
      guardrails: 62,
      capability: "Retrieves grounded external knowledge via embeddings before reasoning.",
    },
    {
      label: "Agents",
      stage: "AI Agents",
      level: 4,
      autonomy: 78,
      guardrails: 84,
      capability: "Calls tools, verifies results, and completes multi-step workflows with guardrails.",
    },
    {
      label: "Multi-Agent",
      stage: "Multi-Agent Systems",
      level: 5,
      autonomy: 92,
      guardrails: 96,
      capability: "Coordinates specialized agents under strict permissions, budgets, and observability.",
    },
  ]

  const [activeIndex, setActiveIndex] = useState<number | null>(3)
  const current =
    activeIndex !== null && activeIndex < stages.length
      ? stages[activeIndex]
      : stages[3]

  return (
    <section className="flex flex-col gap-5 rounded-xl bg-background-secondary-default border border-[#24242A] px-4 pt-4 pb-3">
      {/* Header following Board UI OrdersChartCard anatomy */}
      <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex min-w-0 flex-col gap-1">
          <p className="text-xs font-mono uppercase tracking-[0.14em] text-text-secondary">
            Conceptual Progression (Qualitative Model)
          </p>
          <div className="flex items-center gap-2 flex-wrap">
            <p className="text-lg font-semibold text-text-primary tabular-nums">
              {current.stage}
            </p>
            <Chip variant="bold" color="cyan">
              Stage 0{current.level} / 05
            </Chip>
          </div>
          <p className="text-xs text-text-tertiary leading-relaxed">
            {current.capability}
          </p>
        </div>

        <dl className="flex shrink-0 items-center gap-4 text-xs font-mono text-text-secondary">
          <div className="flex items-center gap-1.5">
            <span className="size-2 rounded-full" style={{ backgroundColor: accent }} aria-hidden />
            <dt>Autonomy</dt>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-[#B5E853]" aria-hidden />
            <dt>Guardrails</dt>
          </div>
        </dl>
      </div>

      {/* Board UI Recharts BarChart */}
      <div className="h-[220px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={stages}
            margin={{ top: 4, right: 6, bottom: 0, left: 0 }}
            barCategoryGap="26%"
            barGap={4}
            onMouseMove={(state) => {
              const index = Number(state?.activeTooltipIndex)
              if (state?.isTooltipActive && Number.isFinite(index)) {
                setActiveIndex(index)
              }
            }}
            onClick={(state) => {
              const index = Number(state?.activeTooltipIndex)
              if (Number.isFinite(index)) setActiveIndex(index)
            }}
          >
            <YAxis
              width={36}
              domain={[0, 100]}
              tickCount={3}
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 11, fill: "var(--color-text-tertiary)" }}
            />
            <XAxis
              dataKey="label"
              tickLine={false}
              axisLine={false}
              tickMargin={10}
              tick={{ fontSize: 12, fill: "var(--color-text-tertiary)" }}
            />
            <Tooltip
              content={() => null}
              cursor={{ fill: "var(--color-chart-track)", opacity: 0.45 }}
            />
            <Bar
              dataKey="autonomy"
              fill={accent}
              radius={[4, 4, 0, 0]}
              isAnimationActive
              animationDuration={450}
            />
            <Bar
              dataKey="guardrails"
              fill="#B5E853"
              radius={[4, 4, 0, 0]}
              isAnimationActive
              animationDuration={450}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  )
}
