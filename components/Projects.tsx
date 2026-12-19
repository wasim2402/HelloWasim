"use client"

import React, { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { PikaIcon } from "@pikaicons/react"
import { ExternalLinkSquareIcon, GithubIcon } from "@pikaicons/core-free"
import { SectionLabel, TwoToneLead } from "./ui/SectionHeader"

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
  wallpaperSrc: string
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
    previewKind: "image",
    imageSrc: "/autoformagent-project.jpg",
    wallpaperSrc: "/wallpapers/fluted-studio.jpg",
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
    wallpaperSrc: "/wallpapers/sunny-meadow.jpg",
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
    wallpaperSrc: "/wallpapers/warm-dusk.jpg",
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
    wallpaperSrc: "/wallpapers/sunny-meadow.jpg",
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
    wallpaperSrc: "/wallpapers/fluted-studio.jpg",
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
    wallpaperSrc: "/wallpapers/warm-dusk.jpg",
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
    wallpaperSrc: "/wallpapers/fluted-studio.jpg",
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
    wallpaperSrc: "/wallpapers/sunny-meadow.jpg",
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
    wallpaperSrc: "/wallpapers/warm-dusk.jpg",
    domainLabel: "wasim2402.github.io/Simple-Calculator",
  },
]

function ProjectPreview({ project }: { project: EditorialProject }) {
  const isFullScreenshot = project.id === "01"
  return (
    <div className="relative w-full overflow-hidden rounded-xl border border-black/15 dark:border-white/15 bg-[#141414] shadow-[0_24px_56px_rgba(0,0,0,0.42)]">
      {/* Preview Body with gentle hover scale */}
      <div
        className={`relative w-full overflow-hidden ${
          isFullScreenshot ? "aspect-[1692/887] bg-white" : "aspect-[16/10] bg-[#141414]"
        }`}
      >
        <div className="w-full h-full transition-transform duration-700 ease-out group-hover/preview:scale-[1.02]">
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
            <div className={`relative w-full h-full ${isFullScreenshot ? "bg-white" : "bg-[#141414]"}`}>
              <Image
                src={project.imageSrc}
                alt={`${project.title} preview`}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className={isFullScreenshot ? "object-contain" : "object-cover object-top"}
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
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-black/[0.08] dark:border-white/12 mb-5">
        <span className="text-xs font-medium tracking-[0.04em] text-[#525252] dark:text-white/75">
          {project.category}
        </span>
        <span className="text-xs text-[#737373] dark:text-white/45">
          {project.statusLabel}
        </span>
      </div>

      {/* Title & Description */}
      <h3
        className={`font-semibold tracking-tight text-[#111111] dark:text-white leading-[1.1] mb-3 ${
          compact ? "text-2xl sm:text-3xl" : "text-2xl sm:text-3xl lg:text-4xl"
        }`}
      >
        {project.title}
      </h3>

      <p className="text-base sm:text-lg font-normal text-[#525252] dark:text-white/80 leading-relaxed mb-6">
        {project.description}
      </p>

      {/* Key Showcase Highlights */}
      <div className="mb-6">
        <span className="block text-xs font-medium text-[#737373] dark:text-white/45 mb-2.5">
          Scope &amp; highlights
        </span>
        <ul className="space-y-1.5 border-l border-black/15 dark:border-white/15 pl-4">
          {project.showcase.map((point) => (
            <li
              key={point}
              className="text-sm text-[#525252] dark:text-white/65 leading-relaxed"
            >
              {point.replace(/\.$/, "")}
            </li>
          ))}
        </ul>
      </div>

      {/* Technology Tags */}
      <div className="mb-7">
        <span className="block text-xs font-medium text-[#737373] dark:text-white/45 mb-2.5">
          Stack &amp; focus
        </span>
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="text-xs text-[#262626] dark:text-white/75 border border-black/10 dark:border-white/15 px-2.5 py-1 rounded-md bg-white dark:bg-white/[0.03]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* External Links */}
      <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-black/[0.08] dark:border-white/12">
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group/link inline-flex items-center gap-2 text-xs sm:text-sm font-medium bg-[#111111] hover:bg-[#262626] text-white dark:bg-white dark:hover:bg-neutral-200 dark:text-[#111111] px-4 py-2.5 rounded-xl transition-colors duration-200"
          >
            <span>Visit website</span>
            <PikaIcon
              icon={ExternalLinkSquareIcon}
              size={14}
              className="transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
            />
          </a>
        )}

        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group/link inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#111111] dark:text-white border border-black/15 dark:border-white/20 hover:border-black/40 dark:hover:border-white/50 px-4 py-2.5 rounded-xl transition-colors duration-200"
          >
            <PikaIcon icon={GithubIcon} size={14} />
            <span>View on GitHub</span>
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-200 group-hover/link:translate-x-0.5"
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
  const mobileSliderRef = useRef<HTMLDivElement>(null)
  const [showAll, setShowAll] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const [mobileActiveIndex, setMobileActiveIndex] = useState(0)

  const visibleProjects = showAll
    ? [...SELECTED_PROJECTS, ...REMAINING_PROJECTS]
    : SELECTED_PROJECTS

  const safeActiveIndex = Math.min(activeIndex, visibleProjects.length - 1)
  const safeMobileIndex = Math.min(mobileActiveIndex, visibleProjects.length - 1)
  const activeProject = visibleProjects[safeActiveIndex]

  const handleToggleViewMore = () => {
    setShowAll((prev) => {
      if (prev) {
        setActiveIndex((idx) => Math.min(idx, SELECTED_PROJECTS.length - 1))
        setMobileActiveIndex((idx) => Math.min(idx, SELECTED_PROJECTS.length - 1))
      }
      return !prev
    })
    setTimeout(() => {
      ScrollTrigger.refresh()
    }, 120)
  }

  const scrollMobileToProject = (index: number) => {
    const slider = mobileSliderRef.current
    if (!slider) return
    const clamped = Math.max(0, Math.min(index, visibleProjects.length - 1))
    const targetLeft = clamped * slider.clientWidth
    slider.scrollTo({ left: targetLeft, behavior: "smooth" })
    setMobileActiveIndex(clamped)
  }

  const handleMobileScroll = () => {
    const slider = mobileSliderRef.current
    if (!slider || slider.clientWidth === 0) return
    const nextIdx = Math.round(slider.scrollLeft / slider.clientWidth)
    const clamped = Math.max(0, Math.min(nextIdx, visibleProjects.length - 1))
    setMobileActiveIndex((prev) => (prev === clamped ? prev : clamped))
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
      className="bg-white dark:bg-[#0B0B0C] text-[#111111] dark:text-[#F4F4F5] py-20 md:py-28 relative overflow-x-clip border-t border-black/[0.08] dark:border-white/[0.08] transition-colors duration-300 selection:bg-[#111111] selection:text-white dark:selection:bg-white dark:selection:text-[#111111]"
    >
      <style>{`
        @media (min-width: 768px) {
          .project-stack-card {
            position: sticky;
            top: var(--stack-top, 88px);
          }
        }
      `}</style>
      <div className="max-w-6xl w-full mx-auto px-5 sm:px-8 md:px-12">
        {/* Section Header: + Works (Left 1/4) + Two-Tone Lead (Right 3/4) */}
        <header className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-start mb-14 md:mb-20">
          <div className="md:col-span-3 pt-1">
            <SectionLabel title="Works" subtitle="Selected projects" />
          </div>

          <div className="md:col-span-9">
            <TwoToneLead
              primary="A showcase of shipped projects and research."
              secondary="Focusing on intuitive design, AI automation, and reliable engineering."
              className="max-w-3xl"
            />
          </div>
        </header>

        {/* Desktop / Tablet Split Layout: Sticky Left Project Copy + Right Stacked Visuals */}
        <div className="hidden md:grid md:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* LEFT COLUMN: Sticky Project Information */}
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
                    className={`text-xs px-2.5 py-1 rounded-md border tabular-nums transition-[background-color,border-color,color] duration-150 cursor-pointer ${
                      isActive
                        ? "border-[#111111] bg-[#111111] text-white dark:border-white dark:bg-white dark:text-[#111111] font-medium"
                        : "border-black/10 text-[#737373] hover:text-[#111111] hover:border-black/25 dark:border-white/15 dark:text-white/50 dark:hover:text-white dark:hover:border-white/35"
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

          {/* RIGHT COLUMN: Stacked Wallpaper Showcase Cards */}
          <div className="md:col-span-7 flex flex-col">
            {visibleProjects.map((project, index) => {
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
                  className={`project-stack-card relative origin-top will-change-transform rounded-2xl overflow-hidden border border-black/[0.08] dark:border-white/12 shadow-[0_16px_44px_rgba(0,0,0,0.12)] dark:shadow-[0_20px_54px_rgba(0,0,0,0.5)] ${
                    isLast ? "mb-0" : "mb-[24vh]"
                  }`}
                >
                  {/* Wallpaper backdrop */}
                  <Image
                    src={project.wallpaperSrc}
                    alt=""
                    aria-hidden="true"
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                    priority={index === 0}
                  />

                  {/* Floating Project pill overlapping preview top-left corner */}
                  <div className="relative z-20 p-6 sm:p-9 lg:p-11">
                    <div className="relative z-30 -ml-2 sm:-ml-3 -mb-3 sm:-mb-4 inline-flex items-center gap-2 rounded-full bg-[#18191D]/95 backdrop-blur-sm border border-white/15 px-3.5 py-1.5 text-xs sm:text-[13px] font-medium text-white shadow-lg w-fit">
                      <span className="w-2 h-2 rounded-full bg-[#84CC16]" />
                      <span className="tabular-nums">Project {project.id}</span>
                    </div>

                    {/* Framed Application Preview */}
                    <div className="group/preview">
                      <ProjectPreview project={project} />
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>

        {/* Mobile Horizontal Carousel (< 768px): Shows first project cleanly, swipe horizontally for others */}
        <div className="block md:hidden">
          <div className="flex items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-1.5 overflow-x-auto projects-slider">
              {visibleProjects.map((proj, idx) => {
                const isActive = idx === safeMobileIndex
                return (
                  <button
                    key={`m-tab-${proj.id}`}
                    type="button"
                    onClick={() => scrollMobileToProject(idx)}
                    aria-label={`View project ${proj.id}: ${proj.title}`}
                    aria-current={isActive ? "step" : undefined}
                    className={`text-xs px-2.5 py-1 rounded-md border tabular-nums shrink-0 transition-[background-color,border-color,color] duration-150 cursor-pointer ${
                      isActive
                        ? "border-[#111111] bg-[#111111] text-white dark:border-white dark:bg-white dark:text-[#111111] font-medium"
                        : "border-black/10 text-[#737373] dark:border-white/15 dark:text-white/50"
                    }`}
                  >
                    {proj.id}
                  </button>
                )
              })}
            </div>

            <span className="text-[11px] font-medium text-[#737373] dark:text-white/45 shrink-0 tabular-nums">
              Swipe →
            </span>
          </div>

          <div
            ref={mobileSliderRef}
            onScroll={handleMobileScroll}
            style={{ touchAction: "pan-x pan-y" }}
            className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-2 overscroll-x-contain projects-slider"
          >
            {visibleProjects.map((project, index) => (
              <article
                key={`mobile-${project.id}`}
                className="w-full min-w-full shrink-0 snap-start flex flex-col gap-6 pt-5 border-t border-black/[0.08] dark:border-white/15"
              >
                <div className="relative rounded-2xl overflow-hidden border border-black/[0.08] dark:border-white/12 shadow-[0_12px_32px_rgba(0,0,0,0.12)]">
                  <Image
                    src={project.wallpaperSrc}
                    alt=""
                    aria-hidden="true"
                    fill
                    sizes="100vw"
                    className="object-cover"
                    priority={index === 0}
                  />
                  <div className="relative z-20 p-5 sm:p-7">
                    <div className="relative z-30 -ml-1.5 -mb-3 inline-flex items-center gap-2 rounded-full bg-[#18191D]/95 backdrop-blur-sm border border-white/15 px-3 py-1 text-xs font-medium text-white shadow-md w-fit">
                      <span className="w-2 h-2 rounded-full bg-[#84CC16]" />
                      <span className="tabular-nums">Project {project.id}</span>
                    </div>

                    <div className="group/preview">
                      <ProjectPreview project={project} />
                    </div>
                  </div>
                </div>

                <ProjectDetails project={project} compact />
              </article>
            ))}
          </div>
        </div>

        {/* View More / Show Less Toggle */}
        <div className="relative z-30 bg-white dark:bg-[#0B0B0C] border-t border-black/[0.08] dark:border-white/[0.08] mt-12 md:mt-16 pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <span className="text-xs font-medium text-[#737373] dark:text-white/50 tabular-nums">
            {showAll
              ? "Showing all 09 works"
              : `Showing 03 of 09 works · +0${REMAINING_PROJECTS.length} more`}
          </span>

          <button
            type="button"
            onClick={handleToggleViewMore}
            aria-expanded={showAll}
            className="group/more inline-flex items-center gap-2.5 text-xs sm:text-sm font-medium text-[#111111] dark:text-white border border-black/15 dark:border-white/20 hover:border-black/40 dark:hover:border-white/50 px-5 py-2.5 rounded-xl transition-colors duration-200 cursor-pointer"
          >
            <span>{showAll ? "Show less" : "View more"}</span>
            <span
              aria-hidden="true"
              className="text-xs text-[#737373] dark:text-white/55 tabular-nums"
            >
              {showAll ? "↑" : `+0${REMAINING_PROJECTS.length}`}
            </span>
          </button>
        </div>
      </div>
    </section>
  )
}
