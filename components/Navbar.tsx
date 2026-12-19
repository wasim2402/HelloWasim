"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { PikaIcon } from "@pikaicons/react"
import {
  MoonIcon,
  MultipleCrossCancelIcon,
  SunIcon,
  ThreeDotsMenuHorizontalIcon,
} from "@pikaicons/core-free"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { useTheme } from "./ThemeProvider"

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()
  const { theme, toggleTheme } = useTheme()

  const navItems = [
    { name: "About", href: pathname === "/" ? "#about" : "/#about" },
    { name: "Experience", href: pathname === "/" ? "#experience" : "/#experience" },
    { name: "Services", href: pathname === "/" ? "#services" : "/#services" },
    { name: "Skills", href: pathname === "/" ? "#skills" : "/#skills" },
    { name: "Projects", href: pathname === "/" ? "#projects" : "/#projects" },
    { name: "Testimonials", href: pathname === "/" ? "#testimonials" : "/#testimonials" },
    { name: "Contact", href: pathname === "/" ? "#contact" : "/#contact" },
  ]

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetHref: string) => {
    e.preventDefault()
    setIsMobileMenuOpen(false)

    const targetId = targetHref.replace(/^\/?#/, "")
    const selector = `#${targetId}`

    if (pathname === "/" || pathname === "") {
      const element = document.querySelector(selector)
      if (element) {
        if (typeof window !== "undefined" && (window as any).lenis) {
          (window as any).lenis.scrollTo(element, { offset: 0, duration: 1.2 })
        } else {
          element.scrollIntoView({ behavior: "smooth" })
        }
      }
    } else {
      window.location.href = `/#${targetId}`
    }
  }

  return (
    <motion.nav
      initial={{ y: -100, x: "-50%" }}
      animate={{ y: 0, x: "-50%" }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-4 sm:top-6 md:top-8 left-1/2 z-[100]"
    >
      <div
        className="bg-[#111111] border border-black/15 dark:border-white/12 rounded-2xl p-2 flex flex-col w-[calc(100vw-2rem)] max-w-[312px] md:max-w-[340px] md:w-[340px] overflow-hidden"
      >
        {/* Top Row: Logo, Theme Toggle & Menu Button */}
        <div className="flex items-center justify-between pl-4">
          <a
            href="#hero"
            onClick={(e) => handleScroll(e, "#hero")}
            className="flex items-center cursor-pointer transition-opacity duration-150 hover:opacity-80"
          >
            <div className="h-5 md:h-6 flex items-center justify-start">
              <Image src="/logo-as.png" alt="WASIM Logo" width={80} height={24} className="object-contain h-full w-auto" priority />
            </div>
          </a>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={toggleTheme}
              className="w-[36px] h-[36px] md:w-[40px] md:h-[40px] flex items-center justify-center text-neutral-300 hover:text-white transition-colors cursor-pointer active:scale-[0.95] overflow-hidden"
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              title={theme === "dark" ? "Light mode" : "Dark mode"}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ opacity: 0, rotate: -45, scale: 0.7 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 45, scale: 0.7 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-center justify-center"
                >
                  <PikaIcon icon={theme === "dark" ? SunIcon : MoonIcon} size={16} />
                </motion.span>
              </AnimatePresence>
            </button>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="btn-tactile-light w-[44px] h-[36px] md:w-[48px] md:h-[40px] rounded-xl flex items-center justify-center text-[#111111] cursor-pointer active:scale-[0.97]"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? (
                <PikaIcon icon={MultipleCrossCancelIcon} size={16} />
              ) : (
                <PikaIcon icon={ThreeDotsMenuHorizontalIcon} size={18} />
              )}
            </button>
          </div>
        </div>

        {/* Expanded Nav Links */}
        <AnimatePresence initial={false}>
          {isMobileMenuOpen && (
            <motion.div
              key="nav-drawer"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="flex flex-wrap gap-1.5 pt-3 pb-1.5 px-1.5">
                {navItems.map((item, index) => (
                  <motion.a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => handleScroll(e, item.href)}
                    initial={{ y: 5, opacity: 0 }}
                    animate={{
                      y: 0,
                      opacity: 1,
                      transition: { delay: index * 0.025, duration: 0.18, ease: [0.22, 1, 0.36, 1] },
                    }}
                    exit={{
                      opacity: 0,
                      transition: { duration: 0.12, ease: "easeOut" },
                    }}
                    className="btn-tactile-light text-[#111111] px-2.5 py-1.5 rounded-xl text-xs md:text-[13px] font-medium whitespace-nowrap w-fit cursor-pointer select-none inline-flex items-center justify-center active:scale-[0.98]"
                  >
                    {item.name}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  )
}
