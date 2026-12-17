"use client"

import { useState, useEffect } from "react"
import { Archivo } from "next/font/google"
import { motion, AnimatePresence } from "framer-motion"
import { PikaIcon } from "@pikaicons/react"
import { ChevronLeftIcon, ChevronRightIcon } from "@pikaicons/core-free"
import Image from "next/image"
import { RoughAnnotate } from "./ui/RoughAnnotate"

const archivo = Archivo({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800']
})

const allTestimonials = [
  {
    quote: "Clean component boundaries and quick iteration. Wasim picks up ambiguous product specs and turns them into shippable UI without extra hand-holding.",
    name: "Engineering Lead",
    role: "Product Team",
    image: "/profile.jpg"
  },
  {
    quote: "Responsive across mobile breakpoints and careful with keyboard accessibility and state edge cases from the start.",
    name: "Frontend Partner",
    role: "Design Collaboration",
    image: "/profile2.jpg"
  },
  {
    quote: "Dependable on tight release cycles—keeps bundle overhead low while delivering thoughtful motion and smooth interactions.",
    name: "Full-Stack Peer",
    role: "Engineering Sprint",
    image: "/profile.jpg"
  },
  {
    quote: "Turns rough Figma frames into clean React and Next.js primitives that the rest of the codebase can extend cleanly.",
    name: "UI/UX Designer",
    role: "Product Design",
    image: "/profile2.jpg"
  },
  {
    quote: "Brings strong visual judgment paired with pragmatic TypeScript and API integration skills across the stack.",
    name: "Tech Collaborator",
    role: "Web Architecture",
    image: "/profile.jpg"
  },
  {
    quote: "Calm under release pressure, documents edge cases clearly, and ships polished interfaces users immediately understand.",
    name: "Project Mentor",
    role: "Engineering Review",
    image: "/profile2.jpg"
  }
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
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const totalPages = Math.ceil(allTestimonials.length / cardsPerPage)

  const nextPage = () => {
    setCurrentPage((prev) => (prev + 1) % totalPages)
  }

  const prevPage = () => {
    setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages)
  }

  // Ensure current page is valid when switching screen sizes
  const validCurrentPage = currentPage >= totalPages ? 0 : currentPage

  const displayedTestimonials = allTestimonials.slice(
    validCurrentPage * cardsPerPage,
    (validCurrentPage + 1) * cardsPerPage
  )

  return (
    <section id="testimonials" className="bg-[#111111] text-white py-20 md:py-32 px-6 md:px-12 lg:px-16 overflow-hidden relative md:sticky md:top-0 h-auto md:min-h-screen flex flex-col justify-center border-t border-white/10 z-0">
      <div className="max-w-[1400px] mx-auto w-full">

        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 md:mb-14 gap-6">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <span className="w-2 h-2 rounded-full bg-[#C8102E]" />
              <span className="text-xs font-medium tracking-[0.06em] text-neutral-400">
                Testimonials
              </span>
            </div>
            <h2 className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight ${archivo.className}`}>
              Kind words from{" "}
              <RoughAnnotate
                type="underline"
                color="#C8102E"
                strokeWidth={3.5}
                padding={4}
                delay={200}
              >
                colleagues
              </RoughAnnotate>
            </h2>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={prevPage}
              className="btn-tactile w-11 h-11 rounded-full flex items-center justify-center active:scale-[0.97] cursor-pointer"
              aria-label="Previous testimonials"
            >
              <PikaIcon icon={ChevronLeftIcon} size={18} className="text-neutral-200" />
            </button>
            <button
              type="button"
              onClick={nextPage}
              className="btn-tactile w-11 h-11 rounded-full flex items-center justify-center active:scale-[0.97] cursor-pointer"
              aria-label="Next testimonials"
            >
              <PikaIcon icon={ChevronRightIcon} size={18} className="text-neutral-200" />
            </button>
          </div>
        </div>

        {/* Testimonial Cards */}
        <div className="relative min-h-[260px]">
          {mounted && (
            <AnimatePresence mode="wait">
              <motion.div
                key={validCurrentPage + '-' + cardsPerPage}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6"
              >
                {displayedTestimonials.map((testimonial, idx) => (
                  <div
                    key={idx}
                    className="bg-[#16171B] border border-white/[0.08] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] rounded-2xl p-6 md:p-8 flex flex-col justify-between h-full min-h-[220px]"
                  >
                    <p className="text-neutral-200 text-base md:text-lg leading-relaxed mb-6 md:mb-8">
                      {testimonial.quote}
                    </p>

                    <div className="flex items-center gap-3.5 mt-auto">
                      <div className="w-10 h-10 rounded-full overflow-hidden shrink-0 bg-neutral-800 border border-white/10">
                        <Image
                          src={testimonial.image}
                          alt={testimonial.name}
                          width={40}
                          height={40}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <h4 className="text-neutral-100 text-sm font-medium">{testimonial.name}</h4>
                        <p className="text-neutral-400 text-xs mt-0.5">{testimonial.role}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          )}
        </div>

      </div>
    </section>
  )
}