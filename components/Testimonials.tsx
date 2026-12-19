"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { PikaIcon } from "@pikaicons/react"
import { ChevronLeftIcon, ChevronRightIcon } from "@pikaicons/core-free"
import Image from "next/image"
import { SectionLabel, TwoToneLead } from "./ui/SectionHeader"

const allTestimonials = [
  {
    quote:
      "Clean component boundaries and quick iteration. Wasim picks up ambiguous product specs and turns them into shippable UI without extra hand-holding.",
    name: "Engineering Lead",
    role: "Product Team",
    image: "/testimonials/avatar-1.jpg",
  },
  {
    quote:
      "Responsive across mobile breakpoints and careful with keyboard accessibility and state edge cases from the start.",
    name: "Frontend Partner",
    role: "Design Collaboration",
    image: "/testimonials/avatar-2.jpg",
  },
  {
    quote:
      "Dependable on tight release cycles—keeps bundle overhead low while delivering thoughtful motion and smooth interactions.",
    name: "Full-Stack Peer",
    role: "Engineering Sprint",
    image: "/testimonials/avatar-3.jpg",
  },
  {
    quote:
      "Turns rough Figma frames into clean React and Next.js primitives that the rest of the codebase can extend cleanly.",
    name: "UI/UX Designer",
    role: "Product Design",
    image: "/testimonials/avatar-4.jpg",
  },
  {
    quote:
      "Brings strong visual judgment paired with pragmatic TypeScript and API integration skills across the stack.",
    name: "Tech Collaborator",
    role: "Web Architecture",
    image: "/testimonials/avatar-5.jpg",
  },
  {
    quote:
      "Calm under release pressure, documents edge cases clearly, and ships polished interfaces users immediately understand.",
    name: "Project Mentor",
    role: "Engineering Review",
    image: "/testimonials/avatar-6.jpg",
  },
]

export default function Testimonials() {
  const [currentPage, setCurrentPage] = useState(0)
  const [cardsPerPage, setCardsPerPage] = useState(3)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setCardsPerPage(2)
      } else {
        setCardsPerPage(3)
      }
    }

    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  const totalPages = Math.ceil(allTestimonials.length / cardsPerPage)

  const nextPage = () => {
    setCurrentPage((prev) => (prev + 1) % totalPages)
  }

  const prevPage = () => {
    setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages)
  }

  const validCurrentPage = currentPage >= totalPages ? 0 : currentPage

  const displayedTestimonials = allTestimonials.slice(
    validCurrentPage * cardsPerPage,
    (validCurrentPage + 1) * cardsPerPage
  )

  return (
    <section
      id="testimonials"
      className="bg-white dark:bg-[#0B0B0C] text-[#111111] dark:text-[#F4F4F5] py-20 md:py-28 relative md:sticky md:top-0 h-auto md:min-h-screen flex flex-col justify-center border-t border-black/[0.08] dark:border-white/[0.08] z-0 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 md:px-12 w-full">
        {/* Header: + Testimonials (Left 1/4) + Two-Tone Lead & Controls (Right 3/4) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-start mb-12 md:mb-14">
          <div className="md:col-span-3 pt-1">
            <SectionLabel title="Testimonials" subtitle="Kind words" />
          </div>

          <div className="md:col-span-9 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <TwoToneLead
              primary="Kind words from colleagues and collaborators."
              secondary="Notes from shipping fast-moving web and AI products together."
              className="max-w-2xl"
            />

            <div className="flex gap-2.5 shrink-0">
              <button
                type="button"
                onClick={prevPage}
                className="w-10 h-10 rounded-full border border-black/10 dark:border-white/15 bg-[#FAFAFA] dark:bg-[#141416] hover:bg-neutral-100 dark:hover:bg-[#1E1F24] flex items-center justify-center active:scale-[0.97] transition-colors cursor-pointer"
                aria-label="Previous testimonials"
              >
                <PikaIcon icon={ChevronLeftIcon} size={18} className="text-[#111111] dark:text-neutral-200" />
              </button>
              <button
                type="button"
                onClick={nextPage}
                className="w-10 h-10 rounded-full border border-black/10 dark:border-white/15 bg-[#FAFAFA] dark:bg-[#141416] hover:bg-neutral-100 dark:hover:bg-[#1E1F24] flex items-center justify-center active:scale-[0.97] transition-colors cursor-pointer"
                aria-label="Next testimonials"
              >
                <PikaIcon icon={ChevronRightIcon} size={18} className="text-[#111111] dark:text-neutral-200" />
              </button>
            </div>
          </div>
        </div>

        {/* Testimonial Cards aligned to Right 3/4 rail */}
        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-start-4 md:col-span-9 min-h-[220px]">
            {mounted && (
              <AnimatePresence mode="wait">
                <motion.div
                  key={validCurrentPage + "-" + cardsPerPage}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5"
                >
                  {displayedTestimonials.map((testimonial, idx) => (
                    <div
                      key={idx}
                      className="bg-[#FAFAFA] dark:bg-[#141416] border border-black/[0.08] dark:border-white/[0.08] rounded-2xl p-6 flex flex-col justify-between h-full min-h-[210px]"
                    >
                      <p className="text-[#262626] dark:text-neutral-200 text-sm md:text-[15px] leading-relaxed mb-6">
                        {testimonial.quote}
                      </p>

                      <div className="flex items-center gap-3 mt-auto pt-4 border-t border-black/[0.06] dark:border-white/[0.06]">
                        <div className="w-9 h-9 rounded-full overflow-hidden shrink-0 bg-neutral-200 dark:bg-neutral-800 border border-black/10 dark:border-white/10">
                          <Image
                            src={testimonial.image}
                            alt={testimonial.name}
                            width={36}
                            height={36}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <h4 className="text-[#111111] dark:text-neutral-100 text-sm font-medium leading-tight">
                            {testimonial.name}
                          </h4>
                          <p className="text-[#737373] dark:text-neutral-400 text-xs mt-0.5">
                            {testimonial.role}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
