"use client"

import { useState } from "react"
import { motion, useReducedMotion } from "framer-motion"
import type { BlogDiagramKind } from "@/lib/blog"

interface ArticleDiagramProps {
  diagram: BlogDiagramKind
  caption?: string
  accent?: string
}

export function ArticleDiagram({
  diagram,
  caption,
  accent = "#55D6D0",
}: ArticleDiagramProps) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <figure className="my-10 rounded-2xl bg-[#101013] border border-[#292929] p-5 sm:p-6">
      {diagram === "ai-stack" && (
        <AiStackDiagram accent={accent} animate={!prefersReducedMotion} />
      )}
      {diagram === "rag-pipeline" && (
        <RagPipelineDiagram accent={accent} animate={!prefersReducedMotion} />
      )}
      {diagram === "agentic-hiring" && (
        <AgenticHiringDiagram accent={accent} />
      )}
      {diagram === "hiring-friction" && (
        <HiringFrictionDiagram accent={accent} />
      )}
      {diagram === "intelligent-hiring-pipeline" && (
        <IntelligentHiringPipelineDiagram accent={accent} />
      )}

      {caption && (
        <figcaption className="mt-4 pt-3 border-t border-[#222226] text-xs font-mono text-[#A1A1A1] flex items-center justify-between gap-4 flex-wrap">
          <span>{caption}</span>
          <span
            className="text-[10px] uppercase tracking-[0.18em]"
            style={{ color: accent }}
          >
            Architecture Diagram
          </span>
        </figcaption>
      )}
    </figure>
  )
}

function AiStackDiagram({
  accent,
  animate,
}: {
  accent: string
  animate: boolean
}) {
  const layers = [
    {
      id: "frontend",
      label: "User Interaction -> Frontend Layer",
      stack: "React / Next.js",
      role: "Provides the interface through which users interact with the AI system.",
    },
    {
      id: "backend",
      label: "API Layer",
      stack: "FastAPI / REST",
      role: "Handles authentication, business logic, API requests, and orchestration.",
    },
    {
      id: "orchestration",
      label: "AI Orchestration Core",
      stack: "LLM · RAG · Tools",
      role: "Coordinates natural language reasoning, contextual retrieval, and external API calls.",
    },
    {
      id: "storage",
      label: "Data & Storage",
      stack: "PostgreSQL / Vector DB",
      role: "Stores application data, conversation history, embeddings, and persistent state.",
    },
  ]

  const [selectedLayer, setSelectedLayer] = useState(layers[2].id)
  const active = layers.find((l) => l.id === selectedLayer) ?? layers[2]

  return (
    <div className="space-y-4">
      <svg
        viewBox="0 0 680 355"
        className="w-full h-auto"
        fill="none"
        role="img"
        aria-label="Full-stack AI application architecture diagram"
      >
        {/* Subtle ambient glow */}
        <defs>
          <radialGradient id="stackGlow" cx="50%" cy="55%" r="50%">
            <stop offset="0%" stopColor={accent} stopOpacity="0.22" />
            <stop offset="100%" stopColor={accent} stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect x="0" y="0" width="680" height="355" fill="url(#stackGlow)" rx="12" />

        {/* Vertical connectors */}
        <path
          d="M340 48 V70 M340 116 V138 M340 184 V205 M340 205 H155 V222 M340 205 V222 M340 205 H525 V222 M155 276 V294 H525 V276 M340 294 V308"
          stroke="#35353D"
          strokeWidth="1.5"
        />
        {animate && (
          <motion.path
            d="M340 48 V70 M340 116 V138 M340 184 V205 M340 205 H155 V222 M340 205 V222 M340 205 H525 V222 M340 294 V308"
            stroke={accent}
            strokeWidth="1.5"
            strokeDasharray="6 6"
            animate={{ strokeDashoffset: [24, 0] }}
            transition={{ repeat: Infinity, duration: 2.8, ease: "linear" }}
          />
        )}

        {/* Top User Pill */}
        <rect x="235" y="14" width="210" height="34" rx="17" fill="#18181D" stroke="#2F2F38" />
        <text x="340" y="35" textAnchor="middle" fill="#D4D4D8" fontSize="11" fontFamily="monospace">
          USER INTERACTION
        </text>

        {/* Frontend Layer */}
        <g onClick={() => setSelectedLayer("frontend")} className="cursor-pointer">
          <rect
            x="170"
            y="70"
            width="340"
            height="46"
            rx="10"
            fill="#151519"
            stroke={selectedLayer === "frontend" ? accent : "#2D2D36"}
            strokeWidth={selectedLayer === "frontend" ? 1.8 : 1.2}
          />
          <text x="340" y="90" textAnchor="middle" fill="#F5F5F5" fontSize="12" fontWeight="600">
            FRONTEND LAYER
          </text>
          <text x="340" y="106" textAnchor="middle" fill="#A1A1A1" fontSize="10" fontFamily="monospace">
            React / Next.js
          </text>
        </g>

        {/* API Layer */}
        <g onClick={() => setSelectedLayer("backend")} className="cursor-pointer">
          <rect
            x="170"
            y="138"
            width="340"
            height="46"
            rx="10"
            fill="#151519"
            stroke={selectedLayer === "backend" ? accent : "#2D2D36"}
            strokeWidth={selectedLayer === "backend" ? 1.8 : 1.2}
          />
          <text x="340" y="158" textAnchor="middle" fill="#F5F5F5" fontSize="12" fontWeight="600">
            API LAYER · AI ORCHESTRATION
          </text>
          <text x="340" y="174" textAnchor="middle" fill="#A1A1A1" fontSize="10" fontFamily="monospace">
            FastAPI / REST
          </text>
        </g>

        {/* 3 Orchestration Branches */}
        {[
          { x: 75, title: "LLM", sub: "Reasoning" },
          { x: 260, title: "RAG", sub: "Retrieval" },
          { x: 445, title: "TOOLS", sub: "APIs" },
        ].map((box) => (
          <g
            key={box.title}
            onClick={() => setSelectedLayer("orchestration")}
            className="cursor-pointer"
          >
            <rect
              x={box.x}
              y="222"
              width="160"
              height="54"
              rx="10"
              fill="#151519"
              stroke={selectedLayer === "orchestration" ? accent : "#2D2D36"}
              strokeWidth={selectedLayer === "orchestration" ? 1.8 : 1.2}
            />
            <text
              x={box.x + 80}
              y="246"
              textAnchor="middle"
              fill="#F5F5F5"
              fontSize="12"
              fontWeight="700"
            >
              {box.title}
            </text>
            <text
              x={box.x + 80}
              y="263"
              textAnchor="middle"
              fill="#55D6D0"
              fontSize="10"
              fontFamily="monospace"
            >
              {box.sub}
            </text>
          </g>
        ))}

        {/* Data & Storage */}
        <g onClick={() => setSelectedLayer("storage")} className="cursor-pointer">
          <rect
            x="140"
            y="308"
            width="400"
            height="38"
            rx="10"
            fill="#151519"
            stroke={selectedLayer === "storage" ? accent : "#2D2D36"}
            strokeWidth={selectedLayer === "storage" ? 1.8 : 1.2}
          />
          <text x="340" y="331" textAnchor="middle" fill="#F5F5F5" fontSize="11.5" fontFamily="monospace">
            DATA &amp; STORAGE · PostgreSQL / Vector DB
          </text>
        </g>
      </svg>

      <div className="rounded-xl bg-[#0A0A0D] border border-[#24242A] px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="space-y-0.5">
          <div className="text-xs font-mono font-semibold" style={{ color: accent }}>
            {active.label} ({active.stack})
          </div>
          <p className="text-xs sm:text-sm text-[#D4D4D8]">{active.role}</p>
        </div>
        <span className="text-[10px] font-mono uppercase tracking-wider text-[#777] shrink-0">
          Click any layer to inspect
        </span>
      </div>
    </div>
  )
}

function RagPipelineDiagram({
  accent,
  animate,
}: {
  accent: string
  animate: boolean
}) {
  const steps = [
    { step: "01", title: "User Question", sub: "Natural language query" },
    { step: "02", title: "Embedding Model", sub: "Dense vector encoding" },
    { step: "03", title: "Vector Search", sub: "Semantic similarity" },
    { step: "04", title: "Relevant Docs", sub: "Top-k private records" },
    { step: "05", title: "LLM + Context", sub: "Grounded prompt assembly" },
    { step: "06", title: "Contextual Answer", sub: "Verified response" },
  ]

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {steps.map((item, idx) => (
          <motion.div
            key={item.step}
            className="relative rounded-xl bg-[#15151A] border border-[#292932] p-3.5 flex items-start gap-3"
            animate={
              animate && idx === 2
                ? { borderColor: ["#292932", accent, "#292932"] }
                : undefined
            }
            transition={{ repeat: Infinity, duration: 3.4 }}
          >
            <span
              className="w-7 h-7 rounded-lg flex items-center justify-center text-[11px] font-mono font-semibold shrink-0 border"
              style={{
                backgroundColor: "rgba(85, 214, 208, 0.12)",
                borderColor: "rgba(85, 214, 208, 0.4)",
                color: accent,
              }}
            >
              {item.step}
            </span>
            <div>
              <div className="text-sm font-semibold text-[#F5F5F5]">{item.title}</div>
              <div className="text-xs text-[#A1A1A1] mt-0.5">{item.sub}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

function AgenticHiringDiagram({ accent }: { accent: string }) {
  const stages = [
    { id: "1", label: "Parse Intent", detail: "Extract role, React >= 3y, system design" },
    { id: "2", label: "Query Store", detail: "Search candidate database + vector profiles" },
    { id: "3", label: "Score Criteria", detail: "Compare portfolios & experience signals" },
    { id: "4", label: "Shortlist", detail: "Rank top candidates transparently" },
    { id: "5", label: "Human Gate", detail: "Ask confirmation before external action" },
    { id: "6", label: "Schedule", detail: "Invoke calendar API for interviews" },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {stages.map((stage) => {
        const isGate = stage.id === "5"
        return (
          <div
            key={stage.id}
            className="rounded-xl p-3.5 border space-y-1"
            style={{
              backgroundColor: isGate ? "rgba(85, 214, 208, 0.1)" : "#151519",
              borderColor: isGate ? accent : "#292930",
            }}
          >
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span style={{ color: isGate ? accent : "#A1A1A1" }}>
                STEP 0{stage.id}
              </span>
              {isGate && (
                <span className="text-[10px] uppercase tracking-wider text-[#55D6D0]">
                  Confirmation Gate
                </span>
              )}
            </div>
            <div className="text-sm font-semibold text-[#F5F5F5]">{stage.label}</div>
            <p className="text-xs text-[#A1A1A1] leading-relaxed">{stage.detail}</p>
          </div>
        )
      })}
    </div>
  )
}

function HiringFrictionDiagram({ accent }: { accent: string }) {
  const funnel = [
    {
      stage: "01. Applications",
      friction: "High volume, noisy formats",
      consequence: "Teams default to rigid filters and automated keyword drops.",
    },
    {
      stage: "02. Initial Screening",
      friction: "Keyword mismatch",
      consequence: "Qualified candidates using different terminology get filtered out early.",
    },
    {
      stage: "03. Shortlisting",
      friction: "Resume-only signals",
      consequence: "Production engineering depth looks identical to surface-level bullets.",
    },
    {
      stage: "04. Interviews",
      friction: "Unstructured criteria",
      consequence: "Different interviewers prioritize inconsistent signals across sessions.",
    },
    {
      stage: "05. Final Selection",
      friction: "Disconnected tools",
      consequence: "Fragmented feedback slows offers and leaves candidates waiting.",
    },
  ]

  const [selected, setSelected] = useState(1)

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
        {funnel.map((item, idx) => {
          const isActive = idx === selected
          return (
            <button
              key={item.stage}
              type="button"
              onClick={() => setSelected(idx)}
              className="text-left rounded-xl p-3 border transition-colors cursor-pointer"
              style={{
                backgroundColor: isActive ? "#181C1E" : "#141417",
                borderColor: isActive ? accent : "#292930",
              }}
            >
              <div
                className="text-[11px] font-mono font-semibold"
                style={{ color: isActive ? accent : "#A1A1A1" }}
              >
                {item.stage}
              </div>
              <div className="text-xs text-[#D4D4D8] mt-1">{item.friction}</div>
            </button>
          )
        })}
      </div>

      <div className="rounded-xl bg-[#0A0A0D] border border-[#24242A] px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="space-y-0.5">
          <div className="text-xs font-mono font-semibold" style={{ color: accent }}>
            {funnel[selected].stage} · {funnel[selected].friction}
          </div>
          <p className="text-xs sm:text-sm text-[#D4D4D8]">
            {funnel[selected].consequence}
          </p>
        </div>
        <span className="text-[10px] font-mono uppercase tracking-wider text-[#777] shrink-0">
          Click stage to inspect
        </span>
      </div>
    </div>
  )
}

function IntelligentHiringPipelineDiagram({ accent }: { accent: string }) {
  const nodes = [
    { num: "01", title: "Recruiter Input", sub: "Role requirements in plain language", gate: false },
    { num: "02", title: "AI Orchestration", sub: "Parse criteria & plan tool calls", gate: false },
    { num: "03", title: "Candidate Discovery", sub: "Semantic search + profile retrieval", gate: false },
    { num: "04", title: "Contextual Evaluation", sub: "Match skills, projects & depth", gate: false },
    { num: "05", title: "Human Review", sub: "Mandatory approval boundary", gate: true },
    { num: "06", title: "Interview Scheduling", sub: "Calendar API coordination", gate: false },
    { num: "07", title: "Interview Insights", sub: "Structured notes & evidence", gate: false },
    { num: "08", title: "Hiring Decision", sub: "Human judgment leads final offer", gate: true },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
      {nodes.map((node) => (
        <div
          key={node.num}
          className="rounded-xl p-3.5 border space-y-1.5"
          style={{
            backgroundColor: node.gate ? "rgba(85, 214, 208, 0.08)" : "#151519",
            borderColor: node.gate ? accent : "#292930",
          }}
        >
          <div className="flex items-center justify-between text-[10px] font-mono">
            <span style={{ color: node.gate ? accent : "#888" }}>
              {node.num}
            </span>
            {node.gate && (
              <span className="uppercase tracking-wider" style={{ color: accent }}>
                Human Loop
              </span>
            )}
          </div>
          <div className="text-sm font-semibold text-[#F5F5F5]">{node.title}</div>
          <p className="text-xs text-[#A1A1A1] leading-relaxed">{node.sub}</p>
        </div>
      ))}
    </div>
  )
}
