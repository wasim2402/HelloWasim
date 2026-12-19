"use client"

import { SectionLabel, TwoToneLead } from "./ui/SectionHeader"
import { RoughAnnotate } from "./ui/RoughAnnotate"

const services = [
  {
    id: "01",
    title: "AI-Powered Web Experiences",
    description:
      "Building smart, modern web applications leveraging the latest AI technologies to deliver responsive and dynamic user experiences.",
  },
  {
    id: "02",
    title: "Modern Frontend Engineering",
    description:
      "Crafting interactive, fast, and accessible user interfaces using React, Next.js, and TypeScript.",
  },
  {
    id: "03",
    title: "Full-Stack Product Development",
    description:
      "Architecting scalable and resilient end-to-end solutions, from backend APIs to intuitive client applications.",
  },
  {
    id: "04",
    title: "UI/UX & Responsive Interfaces",
    description:
      "Designing user-centric interfaces with clean visual hierarchy across desktop, tablet, and mobile.",
  },
  {
    id: "05",
    title: "API Integrations & Automation",
    description:
      "Connecting third-party services, REST APIs, and automation workflows to eliminate manual overhead.",
  },
]

export default function WhatIDo() {
  return (
    <section
      id="services"
      className="py-20 md:py-28 bg-white dark:bg-[#0B0B0C] text-[#111111] dark:text-[#F4F4F5] relative border-t border-black/[0.08] dark:border-white/[0.08] transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 md:px-12 w-full">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-start">
          {/* Left Column (1/4 rail): + Services */}
          <div className="md:col-span-3 pt-1">
            <SectionLabel title="Services" subtitle="How I can help" />
          </div>

          {/* Right Column (3/4 rail): Two-tone headline + clean numbered service rows */}
          <div className="md:col-span-9 flex flex-col">
            <TwoToneLead
              primary="From brand identity to AI-powered web apps."
              secondary={
                <>
                  I deliver{" "}
                  <RoughAnnotate
                    type="underline"
                    color="#C8102E"
                    strokeWidth={2.5}
                    padding={3}
                    delay={200}
                  >
                    clean, fast
                  </RoughAnnotate>{" "}
                  and resilient solutions that help products grow.
                </>
              }
              className="mb-12 max-w-3xl"
            />

            <div className="flex flex-col w-full">
              {services.map((service) => (
                <div
                  key={service.id}
                  className="flex flex-col py-6 md:py-7 border-t border-black/[0.08] dark:border-white/[0.08] first:border-t-0 first:pt-0"
                >
                  <div className="flex items-baseline gap-5 md:gap-7">
                    <span className="text-[#737373] dark:text-[#8E8E93] text-sm md:text-base font-medium tabular-nums w-8 shrink-0">
                      {service.id}
                    </span>
                    <div className="flex flex-col gap-1.5">
                      <h3 className="text-[#111111] dark:text-[#F4F4F5] text-lg md:text-xl font-medium tracking-tight">
                        {service.title}
                      </h3>
                      <p className="text-[#737373] dark:text-[#8E8E93] text-sm md:text-base leading-relaxed max-w-2xl">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
