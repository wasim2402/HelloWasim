"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { PikaIcon } from "@pikaicons/react"
import {
  MultipleCrossCancelIcon,
  ThreeDotsMenuHorizontalIcon,
} from "@pikaicons/core-free"
import Image from "next/image"
import { usePathname } from "next/navigation"

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()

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
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-4 sm:top-6 md:top-8 left-1/2 z-[100]"
    >
      <motion.div 
        layout
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="bg-[#111111] border border-white/10 rounded-2xl p-2 flex flex-col w-[calc(100vw-2rem)] max-w-[296px] md:max-w-[320px] md:w-[320px] overflow-hidden"
      >
        {/* Top Row: Logo & Button */}
        <div className="flex items-center justify-between pl-4">
          <motion.a
            href="#hero"
            layout
            onClick={(e) => handleScroll(e, "#hero")}
            whileHover={{ scale: 1.05 }}
            className="flex items-center cursor-pointer"
          >
            <div className="h-5 md:h-6 flex items-center justify-start">
               <Image src="/logo-as.png" alt="AS Logo" width={80} height={24} className="object-contain h-full w-auto" priority />
            </div>
          </motion.a>

          <motion.button 
            layout
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
            className="btn-tactile-light w-[44px] h-[36px] md:w-[48px] md:h-[40px] rounded-xl flex items-center justify-center text-[#111111] cursor-pointer"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMobileMenuOpen ? (
              <PikaIcon icon={MultipleCrossCancelIcon} size={18} />
            ) : (
              <PikaIcon icon={ThreeDotsMenuHorizontalIcon} size={20} />
            )}
          </motion.button>
        </div>

        {/* Expanded Nav Links */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="flex flex-col gap-2 mt-4 mb-2 px-3"
            >
              {navItems.map((item, index) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleScroll(e, item.href)}
                  initial={{ x: -30, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -20, opacity: 0 }}
                  transition={{ delay: index * 0.05 + 0.1, duration: 0.3, ease: "easeOut" }}
                  className="btn-tactile-light text-[#111111] px-4 py-1.5 rounded-xl text-sm font-semibold hover:scale-105 w-fit cursor-pointer select-none block"
                >
                  {item.name}
                </motion.a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.nav>
  )
}
