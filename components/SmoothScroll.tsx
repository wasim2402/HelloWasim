"use client"

import { useEffect } from "react"
import Lenis from "lenis"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Initialize Lenis with custom parameters for a "slower, smoother" feel
    const lenis = new Lenis({
      lerp: 0.05, // Lower value = slower, heavier momentum (default is 0.1)
      wheelMultiplier: 0.8, // Slightly reduces scroll speed per wheel notch
      smoothWheel: true,
    })

    // Expose lenis globally for programmatic scrolling
    if (typeof window !== "undefined") {
      ;(window as any).lenis = lenis
    }

    // Synchronize GSAP ScrollTrigger with Lenis scroll
    lenis.on("scroll", ScrollTrigger.update)

    // Add Lenis's requestAnimationFrame to GSAP's ticker
    // This ensures both run on the same clock and prevents jitter
    const onTick = (time: number) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(onTick)

    // Disable GSAP's lag smoothing to prevent conflicts with Lenis
    gsap.ticker.lagSmoothing(0)

    let userInteracted = false
    const markUserInteracted = () => {
      userInteracted = true
    }
    window.addEventListener("wheel", markUserInteracted, { passive: true, once: true })
    window.addEventListener("touchstart", markUserInteracted, { passive: true, once: true })
    window.addEventListener("keydown", markUserInteracted, { passive: true, once: true })

    // Reset to top (#hero) immediately when arriving on "/" without a hash
    const hasHash = typeof window !== "undefined" && Boolean(window.location.hash)
    if (typeof window !== "undefined" && !hasHash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior })
      lenis.scrollTo(0, { immediate: true, force: true })
    }

    // Force ScrollTrigger to recalculate positions after layout is fully rendered
    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh()
      if (!hasHash && !userInteracted) {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior })
        lenis.scrollTo(0, { immediate: true, force: true })
      }
    }, 500)

    // Scroll to hash target on initial load if provided
    let hashTimer: number | undefined
    if (hasHash) {
      hashTimer = window.setTimeout(() => {
        const target = document.querySelector(window.location.hash)
        if (target) {
          lenis.scrollTo(target as HTMLElement, { offset: 0, duration: 1.2 })
        }
      }, 600)
    }

    // Refresh ScrollTrigger if the body height changes (e.g. images load)
    const resizeObserver = new ResizeObserver(() => {
      ScrollTrigger.refresh()
    })
    resizeObserver.observe(document.body)

    return () => {
      window.clearTimeout(refreshTimer)
      if (hashTimer !== undefined) window.clearTimeout(hashTimer)
      window.removeEventListener("wheel", markUserInteracted)
      window.removeEventListener("touchstart", markUserInteracted)
      window.removeEventListener("keydown", markUserInteracted)
      if (typeof window !== "undefined") {
        delete (window as any).lenis
      }
      resizeObserver.disconnect()
      lenis.destroy()
      gsap.ticker.remove(onTick)
    }
  }, [])

  return <>{children}</>
}
