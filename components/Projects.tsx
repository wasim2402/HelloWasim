"use client"

import React, { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { PikaIcon } from "@pikaicons/react"
import { ExternalLinkSquareIcon, GithubIcon } from "@pikaicons/core-free"

gsap.registerPlugin(ScrollTrigger)

interface EditorialProject {
  id: string
  total: string
  title: string
  category: string
  expertise: string
  statusLabel: string
  description: string
  showcase: string[]
  technologies: string[]
  liveUrl?: string
  githubUrl?: string
  previewKind: "autoform" | "agrisense" | "hellowasim" | "image"
  imageSrc?: string
  domainLabel: string
}

const SELECTED_PROJECTS: EditorialProject[] = [
  {
    id: "01",
    total: "03",
    title: "AutoFormAgent",
    category: "AI / SaaS / Automation",
    expertise: "AI Workflow Architecture",
    statusLabel: "LIVE PLATFORM",
    description: "An AI-powered form generation and automation platform.",
    showcase: [
      "AI form generation.",
      "REST API integrations.",
      "CRM and data enrichment.",
      "Google Sheets, Excel and Airtable integrations.",
    ],
    technologies: [
      "AI Form Generation",
      "REST APIs",
      "CRM Enrichment",
      "Google Sheets",
      "Excel",
      "Airtable",
    ],
    liveUrl: "https://autoformagent.com",
    previewKind: "autoform",
    domainLabel: "autoformagent.com",
  },
  {
    id: "02",
    total: "03",
    title: "AgriSense",
    category: "Research / IoT / Optimization",
    expertise: "Hybrid Metaheuristics",
    statusLabel: "OPEN RESEARCH",
    description: "Hybrid DE–PSO Algorithms for IoT and smart agriculture.",
    showcase: [
      "Hybrid optimization algorithms.",
      "IoT and agricultural applications.",
      "Algorithm performance and convergence.",
      "Research and experimentation.",
    ],
    technologies: [
      "Differential Evolution (DE)",
      "Particle Swarm Optimization (PSO)",
      "IoT Sensing",
      "Smart Agriculture",
    ],
    githubUrl: "https://github.com/wasim2402/AgriSense",
    previewKind: "agrisense",
    domainLabel: "github.com/wasim2402/AgriSense",
  },
  {
    id: "03",
    total: "03",
    title: "HelloWasim",
    category: "Personal / Web / AI",
    expertise: "Full-Stack Web & AI",
    statusLabel: "2026 · LIVE",
    description: "A personal developer portfolio built using Next.js.",
    showcase: [
      "Next.js and TypeScript.",
      "OpenAI-powered Ask AI assistant.",
      "Real-time interactions.",
      "Nodemailer integration.",
      "Modern animations and responsive design.",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "OpenAI Assistant",
      "Nodemailer",
      "GSAP",
      "Tailwind CSS",
    ],
    liveUrl: "https://hello-wasim.vercel.app",
    previewKind: "hellowasim",
    domainLabel: "hello-wasim.vercel.app",
  },
]

const REMAINING_PROJECTS: EditorialProject[] = [
  {
    id: "04",
    total: "09",
    title: "ShopX Clothing Brand",
    category: "Full-Stack / E-Commerce",
    expertise: "MERN Stack Storefront",
    statusLabel: "2024 · LIVE",
    description:
      "Full-stack MERN storefront with dynamic catalog filtering, authentication, cart management, and responsive checkout.",
    showcase: [
      "Dynamic product catalog & filtering.",
      "User authentication & session handling.",
      "Cart management & checkout flow.",
    ],
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    liveUrl: "https://shopx-forntend.vercel.app/",
    githubUrl: "https://github.com/wasim2402/ShopX-MERN-Stack",
    previewKind: "image",
    imageSrc: "/shopx-project.png",
    domainLabel: "shopx-forntend.vercel.app",
  },
  {
    id: "05",
    total: "09",
    title: "Real Time Chat App",
    category: "Real-Time / Web Platform",
    expertise: "Messaging Architecture",
    statusLabel: "2024 · LIVE",
    description:
      "Instant messaging web application powered by real-time sockets, live room presence, and responsive message threads.",
    showcase: [
      "Real-time socket messaging.",
      "Live room presence & thread updates.",
      "Responsive mobile-ready chat interface.",
    ],
    technologies: ["React", "Socket.IO", "Node.js", "Tailwind CSS"],
    liveUrl: "https://chat-app-weld-gamma-64.vercel.app/",
    githubUrl: "https://github.com/wasim2402/Chat-App",
    previewKind: "image",
    imageSrc: "/chat-app-project.png",
    domainLabel: "chat-app-weld-gamma-64.vercel.app",
  },
  {
    id: "06",
    total: "09",
    title: "Tic Tac Toe",
    category: "Interactive / Browser Game",
    expertise: "Client-Side Game Logic",
    statusLabel: "2023 · LIVE",
    description:
      "Interactive two-player browser game featuring win-state detection, turn tracking, and crisp minimalist feedback.",
    showcase: [
      "Turn-based two-player state tracking.",
      "Deterministic win & draw detection.",
      "Clean interactive board controls.",
    ],
    technologies: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://wasim2402.github.io/Tic-Tac-Toe/",
    githubUrl: "https://github.com/wasim2402/Tic-Tac-Toe",
    previewKind: "image",
    imageSrc: "/tic-tac-toe-project.jpg",
    domainLabel: "wasim2402.github.io/Tic-Tac-Toe",
  },
  {
    id: "07",
    total: "09",
    title: "Portfolio Website (v1)",
    category: "Personal / Web Showcase",
    expertise: "Frontend Layout & Motion",
    statusLabel: "2023 · LIVE",
    description:
      "Personal web showcase highlighting early interactive frontend layouts, motion transitions, and responsive craft.",
    showcase: [
      "Interactive frontend layout composition.",
      "Smooth page scroll & hover transitions.",
      "Responsive breakpoint styling.",
    ],
    technologies: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://wasim2402.github.io/My_Portfolio/",
    githubUrl: "https://github.com/wasim2402/My_Portfolio",
    previewKind: "image",
    imageSrc: "/portfolio-project.png",
    domainLabel: "wasim2402.github.io/My_Portfolio",
  },
  {
    id: "08",
    total: "09",
    title: "Amazon Clone",
    category: "UI / Storefront Replica",
    expertise: "Semantic Grid Layout",
    statusLabel: "2023 · ARCHIVE",
    description:
      "Multi-section e-commerce UI replica engineered with semantic HTML, structured CSS grids, and storefront navigation.",
    showcase: [
      "Structured multi-column product grids.",
      "Storefront navigation & search bar chrome.",
      "Semantic HTML & modular CSS layout.",
    ],
    technologies: ["HTML", "CSS"],
    githubUrl: "https://github.com/wasim2402/HTML-and-CSS-projects/tree/main/AMAZON%20CLONE",
    previewKind: "image",
    imageSrc: "/amazon-project.png",
    domainLabel: "github.com/wasim2402/HTML-and-CSS-projects",
  },
  {
    id: "09",
    total: "09",
    title: "Simple Calculator",
    category: "Utility / Web App",
    expertise: "DOM Expression Engine",
    statusLabel: "2023 · LIVE",
    description:
      "Responsive arithmetic web calculator built with clean key layouts, keyboard support, and instant expression evaluation.",
    showcase: [
      "Responsive tactile key grid layout.",
      "Keyboard & click expression input.",
      "Instant arithmetic evaluation.",
    ],
    technologies: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://wasim2402.github.io/Simple-Calculator/",
    githubUrl: "https://github.com/wasim2402/Simple-Calculator",
    previewKind: "image",
    imageSrc: "/calculator-project.jpg",
    domainLabel: "wasim2402.github.io/Simple-Calculator",
  },
]

function ProjectPreview({ project }: { project: EditorialProject }) {
  return (
    <div className="relative w-full overflow-hidden rounded-[4px] border border-white/15 bg-[#181818]">
      {/* Minimal Browser / Window Header Chrome */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 bg-[#1B1B1B]">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="w-2 h-2 rounded-full bg-white/25" />
          <span className="w-2 h-2 rounded-full bg-white/15" />
          <span className="w-2 h-2 rounded-full bg-white/10" />
        </div>
        <span className="font-mono text-[10px] tracking-[0.14em] text-white/45 truncate max-w-[70%]">
          {project.domainLabel}
        </span>
        <span className="font-bebas text-xs tracking-widest text-white/35">
          {project.id}
        </span>
      </div>

      {/* Preview Body with gentle hover scale */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#141414]">
        <div className="w-full h-full transition-transform duration-700 ease-out group-hover/preview:scale-[1.025]">
          {project.previewKind === "autoform" && (
            <div className="w-full h-full p-4 sm:p-5 lg:p-7 flex flex-col justify-between bg-[#141414] text-[#EAEAEA]">
              {/* Top Prompt Bar */}
              <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <span className="block font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.22em] text-white/40 mb-1">
                    PROMPT → SCHEMA ENGINE
                  </span>
                  <p className="font-manrope text-xs sm:text-sm font-medium text-white/90 truncate">
                    &ldquo;Generate onboarding form with CRM enrichment &amp; sheet sync&rdquo;
                  </p>
                </div>
                <span className="shrink-0 px-2.5 py-1 border border-white/20 rounded-[3px] font-mono text-[9px] uppercase tracking-widest text-white/75">
                  AI ACTIVE
                </span>
              </div>

              {/* Two-pane Workspace Mockup */}
              <div className="grid grid-cols-12 gap-4 my-auto py-3">
                {/* Generated Form Structure */}
                <div className="col-span-7 border border-white/10 rounded-[3px] p-3.5 sm:p-4 bg-[#191919] flex flex-col gap-2.5">
                  <div className="flex items-center justify-between text-[9px] font-mono uppercase tracking-[0.18em] text-white/40">
                    <span>GENERATED FORM</span>
                    <span>REST WEBHOOK</span>
                  </div>
                  <div className="space-y-2">
                    <div className="h-6 sm:h-7 rounded-[2px] border border-white/12 bg-white/[0.03] px-2.5 flex items-center justify-between">
                      <span className="text-[10px] font-manrope text-white/75">Full Name</span>
                      <span className="text-[9px] font-mono text-white/35">TEXT</span>
                    </div>
                    <div className="h-6 sm:h-7 rounded-[2px] border border-white/12 bg-white/[0.03] px-2.5 flex items-center justify-between">
                      <span className="text-[10px] font-manrope text-white/75">Work Email</span>
                      <span className="text-[9px] font-mono text-white/35">ENRICH</span>
                    </div>
                    <div className="h-6 sm:h-7 rounded-[2px] border border-white/25 bg-white/[0.07] px-2.5 flex items-center justify-between">
                      <span className="text-[10px] font-manrope text-white">Company Domain</span>
                      <span className="text-[9px] font-mono text-white/60">CRM LOOKUP</span>
                    </div>
                  </div>
                </div>

                {/* Integrations Pipeline */}
                <div className="col-span-5 border border-white/10 rounded-[3px] p-3.5 sm:p-4 bg-[#171717] flex flex-col justify-between">
                  <span className="text-[9px] font-mono uppercase tracking-[0.18em] text-white/40">
                    DESTINATIONS
                  </span>
                  <div className="flex flex-col gap-1.5 my-2">
                    {["REST API Endpoint", "CRM Enrichment", "Google Sheets", "Excel · Airtable"].map(
                      (dest, i) => (
                        <div
                          key={dest}
                          className="flex items-center justify-between border-b border-white/[0.06] pb-1 last:border-b-0 last:pb-0"
                        >
                          <span className="text-[10px] font-manrope text-white/80 truncate">
                            {dest}
                          </span>
                          <span className="font-mono text-[9px] text-white/40">
                            0{i + 1}
                          </span>
                        </div>
                      )
                    )}
                  </div>
                  <div className="h-[1px] w-full bg-white/15" />
                </div>
              </div>

              {/* Footer Line */}
              <div className="flex items-center justify-between text-[9px] sm:text-[10px] font-mono tracking-[0.16em] text-white/40 uppercase border-t border-white/10 pt-3">
                <span>AUTOMATION PIPELINE</span>
                <span>AUTOFORMAGENT.COM</span>
              </div>
            </div>
          )}

          {project.previewKind === "agrisense" && (
            <div className="w-full h-full p-4 sm:p-5 lg:p-7 flex flex-col justify-between bg-[#141414] text-[#EAEAEA]">
              {/* Top Research Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
                <div>
                  <span className="block font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.22em] text-white/40">
                    OPTIMIZATION CONVERGENCE STUDY
                  </span>
                  <p className="font-manrope text-xs sm:text-sm font-semibold text-white mt-0.5">
                    Hybrid DE–PSO Algorithm · Smart Agriculture IoT
                  </p>
                </div>
                <span className="font-mono text-[9px] uppercase tracking-[0.18em] border border-white/15 px-2 py-0.5 rounded-[2px] text-white/65">
                  DE × PSO
                </span>
              </div>

              {/* Monochrome Convergence Plot + IoT Parameters */}
              <div className="grid grid-cols-12 gap-4 my-auto py-2 items-center">
                <div className="col-span-8 border border-white/10 rounded-[3px] p-3 bg-[#181818]">
                  <div className="flex items-center justify-between text-[9px] font-mono text-white/40 uppercase tracking-wider mb-1.5">
                    <span>FITNESS CONVERGENCE</span>
                    <span>ITERATION →</span>
                  </div>
                  <svg viewBox="0 0 300 120" className="w-full h-auto overflow-visible" aria-hidden="true">
                    {/* Minimal grid axes */}
                    <line x1="12" y1="10" x2="12" y2="106" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
                    <line x1="12" y1="106" x2="288" y2="106" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
                    <line x1="12" y1="58" x2="288" y2="58" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 4" />
                    {/* Baseline PSO curve (dashed muted) */}
                    <path
                      d="M 16 20 C 65 24, 110 46, 175 56 C 225 63, 260 66, 286 67"
                      fill="none"
                      stroke="rgba(255,255,255,0.32)"
                      strokeWidth="1.25"
                      strokeDasharray="4 4"
                    />
                    {/* Baseline DE curve (subtle grey) */}
                    <path
                      d="M 16 24 C 55 34, 105 56, 175 72 C 220 80, 255 82, 286 83"
                      fill="none"
                      stroke="rgba(255,255,255,0.52)"
                      strokeWidth="1.4"
                    />
                    {/* Hybrid DE-PSO curve (crisp bright white) */}
                    <path
                      d="M 16 18 C 48 48, 86 82, 145 94 C 200 101, 245 101, 286 101"
                      fill="none"
                      stroke="#F3F3F3"
                      strokeWidth="2.2"
                    />
                    <circle cx="145" cy="94" r="3" fill="#F3F3F3" />
                  </svg>
                  <div className="flex items-center gap-4 text-[9px] font-mono text-white/55 mt-1">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-3 h-[2px] bg-white inline-block" /> HYBRID DE–PSO
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-white/40">
                      <span className="w-3 h-[1px] bg-white/50 inline-block" /> DE
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-white/30">
                      <span className="w-3 h-[1px] border-b border-dashed border-white/40 inline-block" /> PSO
                    </span>
                  </div>
                </div>

                {/* Agricultural IoT Modules */}
                <div className="col-span-4 flex flex-col gap-2">
                  {["IoT Sensor Nodes", "Soil & Climate", "Resource Allocation"].map((mod, i) => (
                    <div
                      key={mod}
                      className="border border-white/10 rounded-[3px] px-2.5 py-2 bg-[#181818]"
                    >
                      <span className="block font-mono text-[8px] text-white/35 tracking-widest">
                        MOD 0{i + 1}
                      </span>
                      <span className="font-manrope text-[10px] font-medium text-white/85 block truncate">
                        {mod}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between text-[9px] sm:text-[10px] font-mono tracking-[0.16em] text-white/40 uppercase border-t border-white/10 pt-3">
                <span>ALGORITHMIC RESEARCH</span>
                <span>WASIM2402 / AGRISENSE</span>
              </div>
            </div>
          )}

          {project.previewKind === "hellowasim" && (
            <div className="w-full h-full p-4 sm:p-5 lg:p-7 flex flex-col justify-between bg-[#141414] text-[#EAEAEA]">
              {/* Light Editorial Strip + Dark AI Interface Split */}
              <div className="grid grid-cols-12 gap-4 h-full">
                {/* Left: Actual Portfolio Composition Mini-Canvas */}
                <div className="col-span-7 rounded-[3px] bg-[#ECECEC] text-[#111111] p-4 sm:p-5 flex flex-col justify-between relative overflow-hidden">
                  <div className="flex items-center justify-between text-[8px] font-mono uppercase tracking-[0.2em] text-black/50">
                    <span>WASIM.DEV</span>
                    <span>NEXT.JS + TS</span>
                  </div>

                  <div className="my-auto relative z-10">
                    <p className="font-bebas text-2xl sm:text-4xl md:text-[42px] leading-[0.86] tracking-tight text-[#111111]">
                      SOFTWARE
                      <br />
                      ENGINEER
                    </p>
                  </div>

                  <div className="flex items-end justify-between relative z-10">
                    <span className="font-mono text-[9px] font-semibold tracking-wider text-black/70">
                      ©2026
                    </span>
                    <div className="relative w-12 h-14 sm:w-14 sm:h-16 rounded-[3px] overflow-hidden border border-black/15">
                      <Image
                        src="/profile.jpg"
                        alt="Wasim Aktar portfolio portrait"
                        fill
                        sizes="120px"
                        className="object-cover grayscale contrast-125"
                      />
                    </div>
                  </div>
                </div>

                {/* Right: Ask AI + Real-Time + Nodemailer Stack */}
                <div className="col-span-5 flex flex-col justify-between border border-white/10 rounded-[3px] p-3.5 sm:p-4 bg-[#181818]">
                  <div>
                    <span className="block font-mono text-[8px] uppercase tracking-[0.2em] text-white/40 mb-1.5">
                      OPENAI ASSISTANT
                    </span>
                    <div className="border border-white/12 rounded-[3px] p-2 bg-white/[0.03] mb-2">
                      <p className="font-manrope text-[10px] text-white/85 leading-snug">
                        Ask AI about stack, architecture &amp; projects
                      </p>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    {[
                      "Real-time interactions",
                      "Nodemailer dispatch",
                      "GSAP + Motion",
                    ].map((cap) => (
                      <div
                        key={cap}
                        className="flex items-center justify-between border-b border-white/[0.06] pb-1 last:border-b-0 last:pb-0"
                      >
                        <span className="font-manrope text-[10px] text-white/75 truncate">
                          {cap}
                        </span>
                        <span className="w-1.5 h-1.5 rounded-full bg-white/55 shrink-0" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {project.previewKind === "image" && project.imageSrc && (
            <div className="relative w-full h-full bg-[#141414]">
              <Image
                src={project.imageSrc}
                alt={`${project.title} preview`}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function ProjectDetails({
  project,
  compact = false,
}: {
  project: EditorialProject
  compact?: boolean
}) {
  return (
    <div className="flex flex-col justify-between">
      {/* Top Metadata Labels */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/12 mb-5">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/75">
          {project.category}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
          {project.statusLabel}
        </span>
      </div>

      {/* Title & Bold Description */}
      <h3
        className={`font-manrope font-semibold tracking-tight text-white leading-[1.08] mb-4 ${
          compact ? "text-2xl sm:text-3xl" : "text-3xl sm:text-4xl lg:text-[42px]"
        }`}
      >
        {project.title}
      </h3>

      <p className="font-manrope text-base sm:text-lg font-medium text-white/85 leading-relaxed mb-6">
        {project.description}
      </p>

      {/* Key Showcase Highlights */}
      <div className="mb-6">
        <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-white/40 mb-2.5">
          SCOPE &amp; HIGHLIGHTS
        </span>
        <ul className="space-y-1.5 border-l border-white/15 pl-4">
          {project.showcase.map((point) => (
            <li
              key={point}
              className="font-manrope text-sm text-white/65 leading-relaxed"
            >
              {point.replace(/\.$/, "")}
            </li>
          ))}
        </ul>
      </div>

      {/* Technology Tags */}
      <div className="mb-7">
        <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-white/40 mb-2.5">
          STACK &amp; FOCUS
        </span>
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="font-mono text-[11px] tracking-wide text-white/75 border border-white/15 px-2.5 py-1 rounded-[3px] bg-white/[0.02]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* External Links */}
      <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-white/12">
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group/link inline-flex items-center gap-2.5 font-manrope text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-white border border-white/25 hover:border-white hover:bg-white hover:text-[#222222] px-5 py-3 rounded-[4px] transition-colors duration-300"
          >
            <span>Visit Website</span>
            <PikaIcon
              icon={ExternalLinkSquareIcon}
              size={15}
              className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
            />
          </a>
        )}

        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group/link inline-flex items-center gap-2.5 font-manrope text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-white border border-white/25 hover:border-white hover:bg-white hover:text-[#222222] px-5 py-3 rounded-[4px] transition-colors duration-300"
          >
            <PikaIcon icon={GithubIcon} size={15} />
            <span>View on GitHub</span>
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-300 group-hover/link:translate-x-1"
            >
              →
            </span>
          </a>
        )}
      </div>
    </div>
  )
}

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null)
  const rightCardRefs = useRef<(HTMLElement | null)[]>([])
  const [showAll, setShowAll] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)

  const visibleProjects = showAll
    ? [...SELECTED_PROJECTS, ...REMAINING_PROJECTS]
    : SELECTED_PROJECTS

  const safeActiveIndex = Math.min(activeIndex, visibleProjects.length - 1)
  const activeProject = visibleProjects[safeActiveIndex]

  const handleToggleViewMore = () => {
    setShowAll((prev) => {
      if (prev) setActiveIndex((idx) => Math.min(idx, SELECTED_PROJECTS.length - 1))
      return !prev
    })
    setTimeout(() => {
      ScrollTrigger.refresh()
    }, 120)
  }

  const scrollToProject = (index: number) => {
    const targetCard = rightCardRefs.current[index]
    if (!targetCard) return
    if ((window as any).lenis) {
      ;(window as any).lenis.scrollTo(targetCard, { offset: -96, duration: 1.0 })
    } else {
      targetCard.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  // Sync active left-side project details with the topmost right stacked card on scroll
  useEffect(() => {
    let rafId: number | null = null

    const evaluateActiveCard = () => {
      rafId = null
      const triggerY = window.innerHeight * 0.52
      let nextIdx = 0

      for (let i = visibleProjects.length - 1; i >= 0; i--) {
        const el = rightCardRefs.current[i]
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= triggerY) {
          nextIdx = i
          break
        }
      }

      setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx))
    }

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(evaluateActiveCard)
      }
    }

    evaluateActiveCard()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      if (rafId !== null) cancelAnimationFrame(rafId)
    }
  }, [visibleProjects.length])

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReduced) return

    const ctx = gsap.context(() => {
      // Progressive hairline rule reveals
      gsap.utils.toArray<HTMLElement>("[data-swiss-rule]").forEach((rule) => {
        gsap.fromTo(
          rule,
          { scaleX: 0, transformOrigin: "left center" },
          {
            scaleX: 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: rule,
              start: "top 88%",
              once: true,
            },
          }
        )
      })

      // Right stack compression: gently scale down & dim covered visual sheet as the next one stacks over it
      const stackCards = gsap.utils.toArray<HTMLElement>("[data-stack-card]")
      stackCards.forEach((card, i) => {
        const nextCard = stackCards[i + 1]
        if (!nextCard) return

        gsap.fromTo(
          card,
          { scale: 1, opacity: 1 },
          {
            scale: 0.96,
            opacity: 0.45,
            ease: "none",
            scrollTrigger: {
              trigger: nextCard,
              start: "top 80%",
              end: "top 18%",
              scrub: true,
              invalidateOnRefresh: true,
            },
          }
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [showAll])

  return (
    <section
      ref={sectionRef}
      id="projects"
      aria-label="Selected Works"
      className="bg-[#222222] text-[#F2F2F2] py-20 md:py-28 relative overflow-x-clip border-t border-white/10 font-manrope selection:bg-white selection:text-[#222222]"
    >
      <style>{`
        @media (min-width: 768px) {
          .project-stack-card {
            position: sticky;
            top: var(--stack-top, 88px);
          }
        }
      `}</style>
      <div className="max-w-[1440px] w-full mx-auto px-5 sm:px-8 md:px-10 lg:px-14">
        {/* Top Swiss Editorial Metadata Row */}
        <div
          data-swiss-rule
          className="h-[1px] w-full bg-white/15 mb-5"
        />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-4 gap-x-6 pb-6 text-[10px] sm:text-[11px] tracking-[0.2em] uppercase">
          <div>
            <span className="block text-white/40 mb-1">PROJECT NO.</span>
            <span className="font-semibold text-white/85">
              {showAll ? "01 — 09" : "01 — 03"}
            </span>
          </div>
          <div>
            <span className="block text-white/40 mb-1">EXPERTISE</span>
            <span className="font-semibold text-white/85">WEB · AI · RESEARCH</span>
          </div>
          <div>
            <span className="block text-white/40 mb-1">CATEGORY</span>
            <span className="font-semibold text-white/85">SELECTED ARCHIVE</span>
          </div>
          <div>
            <span className="block text-white/40 mb-1">YEAR</span>
            <span className="font-semibold text-white/85">2024 — PRESENT</span>
          </div>
        </div>

        <div
          data-swiss-rule
          className="h-[1px] w-full bg-white/15 mb-12 md:mb-16"
        />

        {/* Section Introduction */}
        <header className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="font-manrope text-xs sm:text-sm font-bold tracking-[0.28em] uppercase text-white/90">
              SELECTED WORKS
            </h2>
          </div>
          <p className="font-manrope text-sm sm:text-base md:text-lg text-white/60 max-w-md leading-relaxed">
            A collection of ideas, experiments and things I&apos;ve brought to life.
          </p>
        </header>

        {/* Desktop / Tablet Split Layout: Sticky Left Project Copy + Right Stacked Visuals */}
        <div className="hidden md:grid md:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* LEFT COLUMN: Sticky Project Information (updates dynamically per active stacked visual) */}
          <div className="md:col-span-5 md:sticky md:top-28 md:self-start pt-2">
            {/* Project Index Tabs */}
            <div className="flex flex-wrap items-center gap-2 mb-6">
              {visibleProjects.map((proj, idx) => {
                const isActive = idx === safeActiveIndex
                return (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => scrollToProject(idx)}
                    aria-label={`Jump to project ${proj.id}: ${proj.title}`}
                    aria-current={isActive ? "step" : undefined}
                    className={`font-mono text-[11px] px-2.5 py-1 rounded-[4px] border transition-[background-color,border-color,color] duration-150 cursor-pointer ${
                      isActive
                        ? "border-white bg-white text-[#222222] font-semibold"
                        : "border-white/15 text-white/50 hover:text-white hover:border-white/35"
                    }`}
                  >
                    {proj.id}
                  </button>
                )
              })}
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProjectDetails project={activeProject} />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* RIGHT COLUMN: Stacked Visual Sheets (each card stacks on top of the previous) */}
          <div className="md:col-span-7 flex flex-col">
            {visibleProjects.map((project, index) => {
              const totalCountLabel = showAll ? "09" : project.total
              const isLast = index === visibleProjects.length - 1
              const stackTopPx = 92 + Math.min(index * 10, 40)

              return (
                <article
                  key={project.id}
                  ref={(el) => {
                    rightCardRefs.current[index] = el
                  }}
                  data-stack-card
                  style={
                    {
                      "--stack-top": `${stackTopPx}px`,
                      zIndex: 10 + index,
                    } as React.CSSProperties
                  }
                  className={`project-stack-card relative origin-top will-change-transform rounded-lg border border-white/15 shadow-[0_-20px_50px_rgba(0,0,0,0.45)] p-5 lg:p-7 ${
                    index % 2 === 0 ? "bg-[#1C1C1C]" : "bg-[#242424]"
                  } ${isLast ? "mb-0" : "mb-[26vh]"}`}
                >
                  {/* Oversized Condensed Bebas Neue Index */}
                  <div className="flex items-baseline justify-between gap-4 mb-4 select-none">
                    <div className="flex items-baseline gap-3">
                      <span
                        className="font-bebas leading-[0.82] tracking-tight text-[#F3F3F3]"
                        style={{ fontSize: "clamp(3.75rem, 6.8vw, 6.25rem)" }}
                      >
                        {project.id}
                      </span>
                      <span
                        aria-hidden="true"
                        className="inline-block w-[1.5px] h-9 lg:h-12 bg-white/30 rotate-[20deg] -translate-y-1.5"
                      />
                      <span
                        className="font-bebas leading-[0.82] tracking-tight text-white/30"
                        style={{ fontSize: "clamp(1.75rem, 3vw, 3rem)" }}
                      >
                        {totalCountLabel}
                      </span>
                    </div>

                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45 truncate">
                      {project.title}
                    </span>
                  </div>

                  {/* Large Application Preview Frame */}
                  <div className="group/preview">
                    <ProjectPreview project={project} />
                  </div>
                </article>
              )
            })}
          </div>
        </div>

        {/* Mobile Vertical Layout (< 768px): Each project visual + details together cleanly */}
        <div className="flex md:hidden flex-col gap-12">
          {visibleProjects.map((project) => {
            const totalCountLabel = showAll ? "09" : project.total
            return (
              <article
                key={`mobile-${project.id}`}
                className="flex flex-col gap-6 pt-8 border-t border-white/15"
              >
                <div className="flex items-baseline gap-3 select-none">
                  <span
                    className="font-bebas leading-[0.82] tracking-tight text-[#F3F3F3]"
                    style={{ fontSize: "clamp(4rem, 16vw, 5.25rem)" }}
                  >
                    {project.id}
                  </span>
                  <span
                    aria-hidden="true"
                    className="inline-block w-[1.5px] h-10 bg-white/30 rotate-[20deg] -translate-y-1.5"
                  />
                  <span
                    className="font-bebas leading-[0.82] tracking-tight text-white/30"
                    style={{ fontSize: "clamp(2rem, 8vw, 2.75rem)" }}
                  >
                    {totalCountLabel}
                  </span>
                </div>

                <div className="group/preview">
                  <ProjectPreview project={project} />
                </div>

                <ProjectDetails project={project} compact />
              </article>
            )
          })}
        </div>

        {/* View More / Show Less Toggle (sits cleanly above the stack after the last card) */}
        <div className="relative z-30 bg-[#222222] border-t border-white/15 mt-12 md:mt-16 pt-8 md:pt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/45">
            {showAll
              ? "SHOWING ALL 09 ARCHIVED WORKS"
              : `SHOWING 03 OF 09 WORKS · +0${REMAINING_PROJECTS.length} MORE`}
          </span>

          <button
            type="button"
            onClick={handleToggleViewMore}
            aria-expanded={showAll}
            className="group/more inline-flex items-center gap-3 font-manrope text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-white border border-white/25 hover:border-white hover:bg-white hover:text-[#222222] px-6 py-3.5 rounded-[4px] transition-colors duration-300 cursor-pointer"
          >
            <span>{showAll ? "Show Less" : "View More"}</span>
            <span
              aria-hidden="true"
              className="font-mono text-xs text-white/55 group-hover/more:text-[#222222]/70 transition-colors"
            >
              {showAll ? "↑" : `+0${REMAINING_PROJECTS.length}`}
            </span>
          </button>
        </div>
      </div>
    </section>
  )
}
