"use client"

import React, { useEffect, useRef, useState } from "react"
import { annotate } from "rough-notation"

interface TapeHighlightProps {
  children: React.ReactNode
  className?: string
  textClassName?: string
  color?: string
  delay?: number
  animationDuration?: number
  iterations?: number
}

/**
 * Upgraded marker highlight powered by RoughNotation.
 * Draws animated crimson brush strokes across one or more wrapped lines when
 * scrolled into view, transitioning text contrast smoothly as the stroke lands.
 */
export function TapeHighlight({
  children,
  className = "",
  textClassName = "text-white font-normal",
  color = "#C8102E",
  delay = 150,
  animationDuration = 850,
  iterations = 3,
}: TapeHighlightProps) {
  const spanRef = useRef<HTMLSpanElement>(null)
  const [highlighted, setHighlighted] = useState(false)

  useEffect(() => {
    const el = spanRef.current
    if (!el) return

    let cancelled = false
    let showTimer: ReturnType<typeof setTimeout> | null = null
    let textTimer: ReturnType<typeof setTimeout> | null = null

    const annotation = annotate(el, {
      type: "highlight",
      color,
      iterations,
      animationDuration,
      multiline: true,
    })

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            observer.disconnect()
            showTimer = setTimeout(() => {
              if (cancelled) return
              const reveal = () => {
                if (cancelled) return
                requestAnimationFrame(() => {
                  if (cancelled) return
                  annotation.show()
                  textTimer = setTimeout(() => {
                    if (!cancelled) setHighlighted(true)
                  }, 120)
                })
              }

              if (typeof document !== "undefined" && document.fonts?.ready) {
                document.fonts.ready.then(reveal)
              } else {
                reveal()
              }
            }, delay)
          }
        }
      },
      { threshold: 0.3 }
    )

    observer.observe(el)

    return () => {
      cancelled = true
      observer.disconnect()
      if (showTimer) clearTimeout(showTimer)
      if (textTimer) clearTimeout(textTimer)
      annotation.remove()
    }
  }, [color, delay, animationDuration, iterations])

  return (
    <span
      ref={spanRef}
      className={`relative z-10 inline mx-1 px-2 sm:px-2.5 py-0.5 align-baseline select-none box-decoration-clone transition-colors duration-300 ${
        highlighted ? textClassName : `${textClassName} !text-[#111111]`
      } ${className}`.trim()}
    >
      {children}
    </span>
  )
}
