"use client"

import { motion } from "framer-motion"
import { Archivo } from "next/font/google"
import Image from "next/image"
import Link from "next/link"

const archivo = Archivo({
  subsets: ['latin'],
  weight: ['600', '800']
})

const StarGraphic = () => (
  <svg width="80" height="80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-16 h-16 md:w-24 md:h-24">
    <defs>
      <radialGradient id="star3D" cx="35%" cy="35%" r="65%">
        <stop offset="0%" stopColor="#C8102E" /> {/* Crimson Red highlight */}
        <stop offset="40%" stopColor="#25080c" /> {/* Dark crimson/black base */}
        <stop offset="100%" stopColor="#0a0506" /> {/* Deep shadow */}
      </radialGradient>
    </defs>
    <path d="M50 0C50 27.6142 27.6142 50 0 50C27.6142 50 50 72.3858 50 100C50 72.3858 72.3858 50 100 50C72.3858 50 50 27.6142 50 0Z" fill="url(#star3D)" />
  </svg>
)

const LightningGraphic = () => (
  <svg width="60" height="80" viewBox="0 0 24 36" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-10 h-16 md:w-12 md:h-20">
    <path d="M12 0L0 20H10L8 36L24 14H14L16 0H12Z" fill="#111" />
  </svg>
)

export default function Hero() {
  return (
    <section id="hero" className="min-h-[100svh] bg-[#F7F7F7] flex flex-col items-center justify-center relative overflow-hidden text-black pt-24 pb-32 md:pt-32 md:pb-20 selection:bg-black selection:text-[#F7F7F7]">

      <div className="w-full relative flex flex-col items-center justify-center h-full z-10 mt-0 px-4">

        {/* Giant Typography Background */}
        <div className={`relative w-full flex flex-col items-center justify-center pointer-events-none z-10 font-extrabold text-black tracking-tighter ${archivo.className}`} style={{ fontSize: 'clamp(2.65rem, 12.6vw, 184px)', lineHeight: '0.9' }}>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="whitespace-nowrap uppercase translate-x-[4%] relative inline-block"
          >
            {/* Decorative Star - Top Left of 'S' */}
            <motion.div
              className="absolute -top-[25%] -left-[12%] md:-top-[20%] md:-left-[8%] lg:-top-[25%] lg:-left-[10%] drop-shadow-2xl -z-10"
              initial={{ opacity: 0, scale: 0, rotate: -45 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
            >
              <StarGraphic />
            </motion.div>
            Software
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            className="whitespace-nowrap uppercase -translate-x-[4%] relative inline-block"
          >
            Engineer
            {/* Decorative Lightning Bolt - Bottom Right of 'R' */}
            <motion.div
              className="absolute -bottom-[25%] -right-[12%] md:-bottom-[12%] md:-right-[10%] lg:-bottom-[7%] lg:-right-[10%] drop-shadow-xl -z-10"
              initial={{ opacity: 0, scale: 0, rotate: 15 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              <LightningGraphic />
            </motion.div>
          </motion.div>
        </div>

        {/* Center Profile Image Card Placeholder */}
        <div
          id="hero-profile-placeholder"
          className="relative mx-auto mt-6 md:mt-0 md:absolute md:left-1/2 md:top-[113%] md:-translate-x-1/2 md:-translate-y-1/2 z-30 w-[136px] h-[160px] md:w-[180px] md:h-[200px] lg:w-[220px] lg:h-[240px] rounded-2xl pointer-events-none opacity-0"
        />

      </div>

      {/* Bottom Corner Elements */}
      <div className="absolute bottom-5 left-5 sm:left-8 md:bottom-0 md:left-32 lg:bottom-2 lg:left-36 z-30">
        <motion.p
          className={`tracking-tighter text-black ${archivo.className}`}
          style={{ fontSize: 'clamp(1.75rem, 5vw, 68px)', lineHeight: '1', fontWeight: 600 }}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          ©2026
        </motion.p>
      </div>

      <div className="absolute bottom-5 right-5 sm:right-8 md:bottom-8 md:right-10 lg:right-12 z-30 flex flex-col items-end gap-2">


        {/* Buttons */}
        <motion.div
          className="flex flex-col gap-2 w-32 md:w-40"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <Link
            href="/blogs"
            className="btn-tactile px-4 py-2 md:py-2.5 text-white rounded-xl font-semibold text-[10px] md:text-xs hover:scale-105 w-full text-center whitespace-nowrap"
          >
            Read Blogs
          </Link>
          <a
            href="/Wasim_ResumeLatest.pdf"
            download
            className="btn-tactile px-4 py-2 md:py-2.5 text-white rounded-xl font-semibold text-[10px] md:text-xs hover:scale-105 w-full text-center whitespace-nowrap"
          >
            Download Resume
          </a>
        </motion.div>

      </div>

    </section>
  )
}
