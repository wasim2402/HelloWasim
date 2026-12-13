"use client"

import { motion } from "framer-motion"
import { useTheme } from "./ThemeProvider"

import { Inter } from "next/font/google"

const inter = Inter({
  subsets: ['latin'],
  weight: ['800']
})

export default function Footer() {
  const { getAccentColor } = useTheme()


  return (
    <footer className="pt-12 border-t border-white/10 relative overflow-hidden flex flex-col bg-[#050505]">
      {/* Atmospheric Bottom-Left Corner Shade */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background: [
            "radial-gradient(ellipse 46% 62% at 2% 100%, rgba(164, 208, 204, 0.68) 0%, rgba(44, 138, 142, 0.46) 28%, rgba(10, 62, 68, 0.28) 54%, rgba(5, 5, 5, 0) 78%)",
            "radial-gradient(ellipse 68% 82% at 0% 100%, rgba(15, 96, 102, 0.52) 0%, rgba(6, 38, 44, 0.34) 42%, rgba(5, 5, 5, 0) 76%)",
          ].join(", "),
        }}
      />

      {/* Square Dots Background */}
      <div 
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='24' height='24' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='2' height='2' fill='%231a1a1a'/%3E%3C/svg%3E")`,
          backgroundSize: '24px 24px'
        }}
      />
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 w-full relative z-10">
        <div className="flex flex-col items-center space-y-8 pb-0">

          {/* Navigation Links */}
          <div className="flex flex-col items-center space-y-4">
            <h2 className="text-white/60 font-mono font-semibold tracking-[0.2em] text-xs uppercase">Quick Links</h2>
            <div className="flex flex-wrap justify-center gap-5 sm:gap-8 text-sm">
              {["About", "Skills", "Projects", "Journal", "Contact"].map((item) => (
                <motion.a
                  key={item}
                  href={item === "Journal" ? "/blogs" : `#${item.toLowerCase()}`}
                  whileHover={{ y: -1 }}
                  className="text-neutral-300 hover:text-white transition-colors duration-200"
                >
                  {item}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Copyright */}
          <div className="text-center text-neutral-400 text-xs font-mono tracking-wider">
            <p>© {new Date().getFullYear()} Wasim Aktar. All rights reserved.</p>
          </div>
        </div>
      </div>

      {/* Watermark Branding */}
      <div className="w-full flex justify-center -mt-2 sm:-mt-4 md:-mt-6 pb-2 md:pb-0 pointer-events-none select-none overflow-hidden relative z-10">
        <span
          className={`text-[18vw] font-bold text-transparent bg-clip-text bg-gradient-to-b from-white/0 to-white/20 tracking-tighter leading-none ${inter.className}`}
          style={{ marginBottom: '-4.5vw' }}
        >
          Wasim
        </span>
      </div>
    </footer>
  )
}