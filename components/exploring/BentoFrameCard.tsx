"use client"

import type React from "react"
import { useRef, useState } from "react"
import { useReducedMotion } from "framer-motion"

interface BentoFrameCardProps {
  children: React.ReactNode
  className?: string
  cardRef?: (el: HTMLDivElement | null) => void
  spotlightColor?: string
  accentBorderColor?: string
  enableTilt?: boolean
}

export function BentoFrameCard({
  children,
  className = "",
  cardRef,
  spotlightColor = "rgba(255, 255, 255, 0.045)",
  accentBorderColor = "rgba(255, 255, 255, 0.14)",
  enableTilt = true,
}: BentoFrameCardProps) {
  const localRef = useRef<HTMLDivElement | null>(null)
  const prefersReducedMotion = useReducedMotion()
  const [pointer, setPointer] = useState({ x: 0, y: 0, rx: 0, ry: 0, active: false })

  const setRefs = (el: HTMLDivElement | null) => {
    localRef.current = el
    cardRef?.(el)
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = localRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const px = x / rect.width - 0.5
    const py = y / rect.height - 0.5

    setPointer({
      x,
      y,
      rx: enableTilt && !prefersReducedMotion ? -py * 2.5 : 0,
      ry: enableTilt && !prefersReducedMotion ? px * 2.5 : 0,
      active: true,
    })
  }

  const handleMouseLeave = () => {
    setPointer((prev) => ({ ...prev, rx: 0, ry: 0, active: false }))
  }

  return (
    <div
      ref={setRefs}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform:
          pointer.active && enableTilt && !prefersReducedMotion
            ? `perspective(900px) rotateX(${pointer.rx.toFixed(2)}deg) rotateY(${pointer.ry.toFixed(2)}deg) translateY(-2px)`
            : "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)",
        borderColor: pointer.active ? accentBorderColor : "rgba(255, 255, 255, 0.07)",
        transition:
          "transform 260ms cubic-bezier(0.22, 1, 0.36, 1), border-color 260ms ease, background-color 260ms ease",
      }}
      className={`group relative overflow-hidden rounded-2xl bg-[#16171B] border flex flex-col will-change-transform ${className}`}
    >
      {/* Subtle 1px inner top edge specular line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent z-10"
      />

      {/* Restrained cursor spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px transition-opacity duration-300 z-10"
        style={{
          opacity: pointer.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${pointer.x}px ${pointer.y}px, ${spotlightColor}, transparent 55%)`,
        }}
      />

      <div className="relative z-20 flex flex-col flex-1 h-full">{children}</div>
    </div>
  )
}
