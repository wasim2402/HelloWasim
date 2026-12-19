"use client"

import { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Image from "next/image"
import { generate, type UIGenerationRun } from "@/lib/transitions/ui-generation.js"

interface ScrollProfileCardProps {
  ready?: boolean
}

export default function ScrollProfileCard({ ready = true }: ScrollProfileCardProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)
  const frontFaceRef = useRef<HTMLDivElement>(null)
  const [mounted, setMounted] = useState(false)
  const hasPlayedRevealRef = useRef(false)

  useEffect(() => {
    setMounted(true)
    gsap.registerPlugin(ScrollTrigger)
  }, [])

  useEffect(() => {
    if (!mounted) return

    const heroPlaceholder = document.getElementById("hero-profile-placeholder")
    const aboutPlaceholder = document.getElementById("about-profile-placeholder")
    const card = containerRef.current
    const inner = innerRef.current

    if (!heroPlaceholder || !aboutPlaceholder || !card || !inner) return

    let activeTimeline: gsap.core.Timeline | null = null

    const updateAnimation = () => {
      if (activeTimeline) {
        activeTimeline.scrollTrigger?.kill()
        activeTimeline.kill()
      }

      const heroRect = heroPlaceholder.getBoundingClientRect()
      const aboutRect = aboutPlaceholder.getBoundingClientRect()
      const scrollY = window.scrollY || window.pageYOffset

      const startX = heroRect.left
      const startY = heroRect.top + scrollY
      const startWidth = heroRect.width
      const startHeight = heroRect.height

      const endX = aboutRect.left
      const endY = aboutRect.top + scrollY
      const endWidth = aboutRect.width
      const endHeight = aboutRect.height

      gsap.set(card, { clearProps: "all" })
      gsap.set(inner, { clearProps: "all" })

      gsap.set(card, {
        position: "absolute",
        top: 0,
        left: 0,
        x: startX,
        y: startY,
        width: startWidth,
        height: startHeight,
        zIndex: 50,
      })

      gsap.set(".profile-face", {
        borderRadius: "16px",
      })

      gsap.set(inner, {
        rotationY: 0,
        transformStyle: "preserve-3d",
      })

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: "#about",
          start: "top 90%",
          end: "center center",
          scrub: 1,
        },
      })
      activeTimeline = tl

      tl.to(
        card,
        {
          x: endX,
          y: endY,
          width: endWidth,
          height: endHeight,
          ease: "power2.inOut",
        },
        0
      )

      tl.to(
        ".profile-face",
        {
          borderRadius: "32px",
          ease: "power2.inOut",
        },
        0
      )

      tl.to(
        inner,
        {
          rotationY: 180,
          ease: "power2.inOut",
        },
        0
      )
    }

    const timeout = setTimeout(updateAnimation, 200)
    const settledTimeout = setTimeout(() => {
      updateAnimation()
      ScrollTrigger.refresh()
    }, 700)

    window.addEventListener("resize", updateAnimation)
    window.addEventListener("orientationchange", updateAnimation)
    return () => {
      window.removeEventListener("resize", updateAnimation)
      window.removeEventListener("orientationchange", updateAnimation)
      clearTimeout(timeout)
      clearTimeout(settledTimeout)
      if (activeTimeline) {
        activeTimeline.scrollTrigger?.kill()
        activeTimeline.kill()
      }
    }
  }, [mounted])

  // Trigger transitions-ui-generation image reveal on Hero portrait when Hero is ready
  useEffect(() => {
    if (!mounted || !ready || hasPlayedRevealRef.current) return
    const frontEl = frontFaceRef.current
    const cardEl = containerRef.current
    if (!frontEl || !cardEl) return

    let cancelled = false
    let run: UIGenerationRun | null = null

    const startPortraitReveal = async () => {
      const imgEl = frontEl.querySelector("img")
      if (imgEl && !imgEl.complete) {
        await imgEl.decode().catch(() => {})
      }
      // Give GSAP a tick to finish positioning cardEl on initial hero load
      await new Promise((r) => setTimeout(r, 80))
      if (cancelled || !frontFaceRef.current) return
      if (window.scrollY > window.innerHeight * 0.6) {
        frontFaceRef.current.classList.remove("opacity-0")
        frontFaceRef.current.style.opacity = ""
        hasPlayedRevealRef.current = true
        return
      }

      hasPlayedRevealRef.current = true
      frontFaceRef.current.classList.remove("opacity-0")
      frontFaceRef.current.style.opacity = ""
      run = generate(frontFaceRef.current, {
        variant: "image",
        mode: "skeleton",
        delay: 0,
        duration: 2400,
        parent: cardEl,
      })
    }

    void startPortraitReveal()

    return () => {
      cancelled = true
      run?.cancel()
    }
  }, [mounted, ready])

  if (!mounted) return null

  return (
    <div
      ref={containerRef}
      data-portrait-card
      className="pointer-events-none"
      style={{ perspective: "800px" }}
    >
      <div ref={innerRef} className="w-full h-full relative">
        {/* Front Face (Hero Profile) */}
        <div
          ref={frontFaceRef}
          className="profile-face absolute inset-0 w-full h-full shadow-2xl overflow-hidden rounded-2xl opacity-0"
          style={{
            backfaceVisibility: "hidden",
          }}
        >
          <Image
            src="/profile.jpg"
            alt="Profile Front"
            fill
            sizes="(max-width: 768px) 240px, 320px"
            className="object-cover grayscale contrast-125 brightness-90 rounded-2xl"
            priority
          />
        </div>

        {/* Back Face (About Profile) */}
        <div
          className="profile-face absolute inset-0 w-full h-full shadow-2xl overflow-hidden rounded-2xl"
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          <Image
            src="/profile2.jpg"
            alt="Profile Back"
            fill
            sizes="(max-width: 768px) 280px, 320px"
            className="object-cover object-top"
            priority
          />
        </div>
      </div>
    </div>
  )
}
