"use client"

import { useState, useEffect } from "react"
import Navbar from "@/components/Navbar"
import Hero from "@/components/Hero"
import About from "@/components/About"
import WhatIDo from "@/components/WhatIDo"
import Skills from "@/components/Skills"
import Projects from "@/components/Projects"
import GitHubContributions from "@/components/GitHubContributions"
import Testimonials from "@/components/Testimonials"
import Contact from "@/components/Contact"
import Footer from "@/components/Footer"
import Experience from "@/components/Experience"

import ScrollProfileCard from "@/components/ScrollProfileCard"
import LoadingScreen from "@/components/LoadingScreen"
import SmoothScroll from "@/components/SmoothScroll"

export default function Home() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Prevent horizontal scroll without breaking position: sticky
    document.body.style.overflowX = "clip"
    document.documentElement.style.overflowX = "clip"

    // Ensure arriving at "/" without a hash starts at the top Hero section
    if (!window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior })
    }
  }, [])

  useEffect(() => {
    if (!loading && !window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior })
      const lenis = (window as any).lenis
      if (lenis && typeof lenis.scrollTo === "function") {
        lenis.scrollTo(0, { immediate: true, force: true })
      }
    }
  }, [loading])

  return (
    <>
      {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
      <SmoothScroll>
        <div className="min-h-screen transition-all duration-500 relative z-10">

          <Navbar />
          <ScrollProfileCard ready={!loading} />

          <main>
            <Hero ready={!loading} />
            <About />
            <Experience />
            <WhatIDo />
            <Skills />
            <GitHubContributions />
            <Projects />
            <Testimonials />
            <Contact />
          </main>

          <Footer />
        </div>
      </SmoothScroll>
    </>
  )
}
