"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { TextGenerateEffect } from "./ui/TextGenerateEffect"
import { useTheme } from "./ThemeProvider"
import { Archivo } from "next/font/google"
import { TapeHighlight } from "./ui/TapeHighlight"
import { PikaIcon } from "@pikaicons/react"
import { ExternalLinkSquareIcon } from "@pikaicons/core-free"

const archivo = Archivo({
  subsets: ['latin'],
  weight: ['600']
})

export default function About() {
  const { getAccentColor } = useTheme()

  const aboutText = `I'm a full-stack developer with a passion for building beautiful and functional digital experiences. I specialize in React, Next.js, and modern web technologies, always eager to learn and create something new.`

  return (
    <section id="about" className="min-h-screen bg-[#F7F7F7] relative py-16 md:py-32 flex items-center overflow-hidden text-black selection:bg-black selection:text-[#F7F7F7]">

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 w-full relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 md:min-h-[500px] lg:min-h-[600px]">

          {/* Left Column: 'Hey!' and Bio intro */}
          <div className="md:col-span-4 flex flex-col justify-between h-full pt-2 md:pt-10 pb-2 md:pb-4">
            <div className="flex items-center gap-3 mb-4 md:mb-6">
              <span className="w-2 h-2 rounded-full bg-[#C8102E]"></span>
              <span className="text-xs font-bold tracking-[0.2em] text-slate-900/60 uppercase">About</span>
            </div>
            <h2
              className={`font-semibold text-black tracking-tighter ${archivo.className} w-fit`}
              style={{ fontSize: 'clamp(2.75rem, 6vw, 76px)', lineHeight: '1' }}
            >
              Hey!
            </h2>

            <p className="text-black text-base sm:text-lg md:text-xl leading-relaxed mt-6 md:mt-0 mb-2 md:mb-12 max-w-none md:max-w-[340px]">
              I&apos;m Wasim, a <TapeHighlight delay={300}>Founding Engineer at Napplied</TapeHighlight>, where I build AI-powered digital experiences with a focus on modern frontend architecture, intuitive interfaces, and scalable products.
            </p>
          </div>

          {/* Center Column: Image Placeholder */}
          <div className="md:col-span-4 flex justify-center items-center h-full py-2 md:py-0">
            <div
              id="about-profile-placeholder"
              className="w-full max-w-[240px] sm:max-w-[270px] md:max-w-[300px] lg:max-w-[320px] aspect-[2/3] rounded-[2rem] opacity-0 pointer-events-none"
            />
          </div>

          {/* Right Column: More Bio and Link */}
          <div className="md:col-span-4 flex flex-col justify-end h-full pb-2 md:pb-4 pt-2 md:pt-0">
            <div className="flex flex-col gap-5 md:gap-6 max-w-none md:max-w-[360px]">
              <p className="text-black text-base md:text-lg leading-relaxed">
                I enjoy bringing together design, frontend engineering, and AI to create products that are both intuitive and impactful.
              </p>
              <p className="text-black text-base md:text-lg leading-relaxed">
                Alongside my work, I&apos;m actively exploring <TapeHighlight delay={400}>Agentic AI</TapeHighlight>, learning how <TapeHighlight delay={850}>autonomous AI</TapeHighlight> systems can reason, use tools, and create smarter product experiences.
              </p>

              <Link
                href="/blogs"
                className="btn-tactile mt-4 inline-flex items-center gap-2 text-white font-medium w-fit px-5 py-2.5 rounded-xl hover:scale-[1.02]"
              >
                Read Blogs
                <span className="flex items-center justify-center">
                  <PikaIcon icon={ExternalLinkSquareIcon} size={14} />
                </span>
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}