"use client"

import Link from "next/link"
import { PikaIcon } from "@pikaicons/react"
import { ArrowRightIcon } from "@pikaicons/core-free"
import { SectionLabel, TwoToneLead } from "./ui/SectionHeader"

export default function About() {
  return (
    <section
      id="about"
      className="py-20 md:py-28 bg-white dark:bg-[#0B0B0C] relative overflow-hidden text-[#111111] dark:text-[#F4F4F5] border-t border-black/[0.08] dark:border-white/[0.08] transition-colors duration-300 selection:bg-[#111111] selection:text-white dark:selection:bg-white dark:selection:text-[#111111]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 md:px-12 w-full">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-start">
          {/* Left Column (1/4 rail): + About me */}
          <div className="md:col-span-3 pt-1">
            <SectionLabel
              title="About me"
              subtitle={
                <>
                  The person
                  <br className="hidden md:block" /> behind the work
                </>
              }
            />
          </div>

          {/* Middle Column: Two-tone editorial lead + supporting bio */}
          <div className="md:col-span-6 flex flex-col">
            <TwoToneLead
              primary="I'm a Founding Engineer at Napplied based in Bangalore, IN."
              secondary="I build AI-powered web experiences combining modern frontend architecture, intuitive interfaces, and scalable systems."
              className="mb-8"
            />

            <p className="text-[#737373] dark:text-[#8E8E93] text-base sm:text-lg leading-relaxed max-w-xl mb-8">
              I enjoy bringing together design, frontend engineering, and Agentic AI — exploring how autonomous systems can reason, use tools, and create products people genuinely want to use.
            </p>

            <Link
              href="/blogs"
              className="group inline-flex items-center gap-2 text-[#111111] dark:text-[#F4F4F5] font-medium text-base md:text-lg hover:opacity-70 transition-opacity w-fit"
            >
              <span>Read engineering notes</span>
              <PikaIcon
                icon={ArrowRightIcon}
                size={16}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
          </div>

          {/* Right Column: Target landing slot for the 3D ScrollProfileCard */}
          <div className="md:col-span-3 flex justify-center md:justify-end pt-2">
            <div
              id="about-profile-placeholder"
              className="w-full max-w-[240px] sm:max-w-[260px] md:max-w-[250px] aspect-[2/3] rounded-[2rem] opacity-0 pointer-events-none"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
