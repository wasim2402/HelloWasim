"use client"

import { PikaIcon } from "@pikaicons/react"
import { ExternalLinkSquareIcon, GithubIcon } from "@pikaicons/core-free"
import Image from "next/image"
import { Archivo } from "next/font/google"
import { TapeHighlight } from "./ui/TapeHighlight"
import { Chip } from "./base/badges/chip"

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["600", "800"],
})

interface ProjectItem {
  id: string
  title: string
  category: string
  year: string
  description: string
  image: string
  link: string
  github: string
}

const projects: ProjectItem[] = [
  {
    id: "01",
    title: "ShopX Clothing Brand",
    category: "FULL-STACK E-COMMERCE",
    year: "2024",
    description:
      "Full-stack MERN storefront with dynamic catalog filtering, authentication, cart management, and responsive checkout.",
    image: "/shopx-project.png",
    link: "https://shopx-forntend.vercel.app/",
    github: "https://github.com/wasim2402/ShopX-MERN-Stack",
  },
  {
    id: "02",
    title: "Real Time Chat App",
    category: "REAL-TIME PLATFORM",
    year: "2024",
    description:
      "Instant messaging web application powered by real-time sockets, live room presence, and responsive message threads.",
    image: "/chat-app-project.png",
    link: "https://chat-app-weld-gamma-64.vercel.app/",
    github: "https://github.com/wasim2402/Chat-App",
  },
  {
    id: "03",
    title: "Tic Tac Toe",
    category: "BROWSER GAME",
    year: "2023",
    description:
      "Interactive two-player browser game featuring win-state detection, turn tracking, and crisp minimalist feedback.",
    image: "/tic-tac-toe-project.jpg",
    link: "https://wasim2402.github.io/Tic-Tac-Toe/",
    github: "https://github.com/wasim2402/Tic-Tac-Toe",
  },
  {
    id: "04",
    title: "Portfolio Website",
    category: "PERSONAL PORTFOLIO",
    year: "2023",
    description:
      "Personal web showcase highlighting early interactive frontend layouts, motion transitions, and responsive craft.",
    image: "/portfolio-project.png",
    link: "https://wasim2402.github.io/My_Portfolio/",
    github: "https://github.com/wasim2402/My_Portfolio",
  },
  {
    id: "05",
    title: "Amazon Clone",
    category: "UI/UX REPLICA",
    year: "2023",
    description:
      "Multi-section e-commerce UI replica engineered with semantic HTML, structured CSS grids, and storefront navigation.",
    image: "/amazon-project.png",
    link: "https://github.com/wasim2402/HTML-and-CSS-projects/tree/main/AMAZON%20CLONE",
    github:
      "https://github.com/wasim2402/HTML-and-CSS-projects/tree/main/AMAZON%20CLONE",
  },
  {
    id: "06",
    title: "Simple Calculator",
    category: "WEB UTILITY",
    year: "2023",
    description:
      "Responsive arithmetic web calculator built with clean key layouts, keyboard support, and instant expression evaluation.",
    image: "/calculator-project.jpg",
    link: "https://wasim2402.github.io/Simple-Calculator/",
    github: "https://github.com/wasim2402/Simple-Calculator",
  },
]

function ProjectBentoCard({
  project,
  className = "",
}: {
  project: ProjectItem
  className?: string
}) {
  return (
    <article
      className={`dark group relative overflow-hidden bg-[#151517] ${className}`.trim()}
    >
      {/* Background Screenshot */}
      <Image
        src={project.image}
        alt={project.title}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 45vw"
        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />

      {/* Base Resting Scrim */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/10 transition-opacity duration-300 group-hover:opacity-0 pointer-events-none" />

      {/* Top Index Badge */}
      <div className="absolute top-4 left-4 z-20 flex items-center gap-2 pointer-events-none">
        <span className="px-2.5 py-1 rounded-lg bg-[#111111]/85 backdrop-blur-md border border-white/15 font-mono text-[10px] font-semibold text-white/90 tracking-widest">
          {project.id}
        </span>
      </div>

      {/* Resting Footer Title (Desktop before hover) */}
      <div className="hidden md:flex absolute inset-x-0 bottom-0 p-5 md:p-6 z-10 items-end justify-between gap-4 transition-all duration-300 group-hover:opacity-0 group-hover:translate-y-2 pointer-events-none">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/75 block mb-1">
            {project.category} · {project.year}
          </span>
          <h3 className="text-xl lg:text-2xl font-semibold text-white tracking-tight leading-tight">
            {project.title}
          </h3>
        </div>
      </div>

      {/* Hover / Mobile Interactive Overlay: Short Description + GitHub & Live View Buttons */}
      <div className="absolute inset-0 z-20 flex flex-col justify-end pt-14 p-5 md:p-6 bg-gradient-to-t from-[#090909]/95 via-[#111111]/88 to-[#111111]/40 md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100 transition-all duration-300">
        <div className="md:translate-y-3 md:group-hover:translate-y-0 md:group-focus-within:translate-y-0 transition-transform duration-300 ease-out flex flex-col gap-2.5">
          <div className="flex items-center justify-between gap-2">
            <Chip
              variant="caption"
              className="w-fit !bg-[#C8102E]/20 !text-[#ff99aa] border border-[#C8102E]/40 font-mono text-[10px] uppercase tracking-wider px-2 py-0.5"
            >
              {project.category}
            </Chip>
            <span className="text-[11px] font-mono text-neutral-400">
              {project.year}
            </span>
          </div>

          <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold text-white tracking-tight leading-snug">
            {project.title}
          </h3>

          <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed line-clamp-3">
            {project.description}
          </p>

          {/* GitHub & Live View Buttons */}
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} source code on GitHub`}
              className="btn-tactile inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-[11px] font-mono font-medium text-white hover:scale-[1.03]"
            >
              <PikaIcon icon={GithubIcon} size={14} />
              <span>GitHub</span>
            </a>

            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title} live preview`}
              className="btn-tactile inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-[11px] font-mono font-medium text-white hover:scale-[1.03]"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#C8102E]" />
              <span>Live View</span>
              <PikaIcon icon={ExternalLinkSquareIcon} size={13} />
            </a>
          </div>
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-20 md:py-32 relative overflow-hidden bg-[#F7F7F7] min-h-screen flex items-center"
    >
      <div className="max-w-[1400px] w-full mx-auto px-6 md:px-12 lg:px-16">
        {/* Section Header */}
        <div className="mb-12 md:mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="w-2 h-2 rounded-full bg-[#C8102E]" />
              <span className="text-xs font-bold tracking-[0.2em] text-black/60 uppercase">
                Projects
              </span>
            </div>
            <h2
              className={`tracking-tighter ${archivo.className} text-black`}
              style={{ fontSize: "clamp(2.4rem, 6vw, 76px)", lineHeight: "1" }}
            >
              <span className="font-light">Featured</span>{" "}
              <TapeHighlight textClassName="text-white font-light" delay={200}>
                Projects
              </TapeHighlight>
            </h2>
          </div>
          <p className="text-black/70 text-lg max-w-sm">
            A curated selection of my recent work and digital experiences.
          </p>
        </div>

        {/* Seamless Gapless Bento Grid Frame */}
        <div className="rounded-2xl overflow-hidden border border-black/20 bg-black/20 flex flex-col gap-[1px]">
          {/* Upper 5-Tile Asymmetric Mosaic Matching Reference */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-[1px]">
            {/* Left Column (~58%): Top Wide Card + Bottom 2 Split Cards */}
            <div className="lg:col-span-7 flex flex-col gap-[1px]">
              {/* Tile 1: Wide Top-Left */}
              <ProjectBentoCard
                project={projects[0]}
                className="h-[300px] sm:h-[320px] md:h-[340px]"
              />

              {/* Bottom-Left Pair (Tiles 3 & 4 side-by-side) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-[1px]">
                <ProjectBentoCard
                  project={projects[2]}
                  className="h-[300px] sm:h-[320px] md:h-[340px]"
                />
                <ProjectBentoCard
                  project={projects[3]}
                  className="h-[300px] sm:h-[320px] md:h-[340px]"
                />
              </div>
            </div>

            {/* Right Column (~42%): Tall Top-Right Card + Bottom-Right Card */}
            <div className="lg:col-span-5 flex flex-col gap-[1px]">
              {/* Tile 2: Tall Top-Right (extends lower than Tile 1) */}
              <ProjectBentoCard
                project={projects[1]}
                className="h-[300px] sm:h-[360px] md:h-[400px]"
              />

              {/* Tile 5: Bottom-Right */}
              <ProjectBentoCard
                project={projects[4]}
                className="h-[300px] sm:h-[300px] md:h-[280px] lg:flex-1"
              />
            </div>
          </div>

          {/* Tile 6: Restored Simple Calculator attached seamlessly with zero gap */}
          <ProjectBentoCard
            project={projects[5]}
            className="h-[290px] sm:h-[280px] md:h-[290px] w-full"
          />
        </div>
      </div>
    </section>
  )
}
