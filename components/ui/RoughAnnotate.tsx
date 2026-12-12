"use client"

import React, { useEffect, useRef } from "react"
import { annotate } from "rough-notation"
import type {
  BracketType,
  RoughAnnotation,
  RoughAnnotationType,
  RoughPadding,
} from "rough-notation/lib/model"

export interface RoughAnnotateProps {
  children: React.ReactNode
  type?: RoughAnnotationType
  color?: string
  strokeWidth?: number
  padding?: RoughPadding
  iterations?: number
  animationDuration?: number
  animate?: boolean
  multiline?: boolean
  brackets?: BracketType | BracketType[]
  rtl?: boolean
  delay?: number
  trigger?: "inView" | "hover" | "always"
  /** External gate (e.g. wait for loading screen shutter) before animating */
  ready?: boolean
  once?: boolean
  className?: string
  as?: "span" | "div"
}

/**
 * Scroll- and hover-aware React 19 wrapper around rough-notation.
 * Safely cleans up SVGs across StrictMode double-mounts and waits for web fonts
 * so hand-drawn strokes align cleanly to text and buttons.
 */
export function RoughAnnotate({
  children,
  type = "underline",
  color = "#C8102E",
  strokeWidth = 2,
  padding,
  iterations = 2,
  animationDuration = 800,
  animate = true,
  multiline = false,
  brackets,
  rtl = false,
  delay = 0,
  trigger = "inView",
  ready = true,
  once = true,
  className = "",
  as = "span",
}: RoughAnnotateProps) {
  const targetRef = useRef<HTMLElement>(null)
  const annotationRef = useRef<RoughAnnotation | null>(null)
  const hasShownRef = useRef(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const el = targetRef.current
    if (!el) return

    let cancelled = false
    hasShownRef.current = false

    const config = {
      type,
      color,
      strokeWidth,
      iterations,
      animationDuration,
      animate,
      multiline,
      rtl,
      ...(padding !== undefined ? { padding } : {}),
      ...(brackets !== undefined ? { brackets } : {}),
    }

    const annotation = annotate(el, config)
    annotationRef.current = annotation

    const triggerShow = () => {
      if (cancelled || !ready) return
      if (once && hasShownRef.current) return

      if (timerRef.current) clearTimeout(timerRef.current)
      timerRef.current = setTimeout(() => {
        if (cancelled) return
        const runShow = () => {
          if (cancelled) return
          requestAnimationFrame(() => {
            if (cancelled) return
            annotation.show()
            hasShownRef.current = true
          })
        }

        if (typeof document !== "undefined" && document.fonts?.ready) {
          document.fonts.ready.then(runShow)
        } else {
          runShow()
        }
      }, delay)
    }

    if (!ready) {
      return () => {
        cancelled = true
        if (timerRef.current) clearTimeout(timerRef.current)
        annotation.remove()
        annotationRef.current = null
      }
    }

    if (trigger === "always") {
      triggerShow()
      return () => {
        cancelled = true
        if (timerRef.current) clearTimeout(timerRef.current)
        annotation.remove()
        annotationRef.current = null
      }
    }

    if (trigger === "hover") {
      const onEnter = () => {
        if (timerRef.current) clearTimeout(timerRef.current)
        annotation.show()
      }
      const onLeave = () => {
        if (timerRef.current) clearTimeout(timerRef.current)
        annotation.hide()
      }
      el.addEventListener("mouseenter", onEnter)
      el.addEventListener("mouseleave", onLeave)
      return () => {
        cancelled = true
        if (timerRef.current) clearTimeout(timerRef.current)
        el.removeEventListener("mouseenter", onEnter)
        el.removeEventListener("mouseleave", onLeave)
        annotation.remove()
        annotationRef.current = null
      }
    }

    // Default: "inView"
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            triggerShow()
            if (once) {
              observer.disconnect()
            }
          } else if (!once) {
            if (timerRef.current) clearTimeout(timerRef.current)
            annotation.hide()
            hasShownRef.current = false
          }
        }
      },
      { threshold: 0.25 }
    )

    observer.observe(el)

    return () => {
      cancelled = true
      observer.disconnect()
      if (timerRef.current) clearTimeout(timerRef.current)
      annotation.remove()
      annotationRef.current = null
    }
  }, [
    type,
    color,
    strokeWidth,
    padding,
    iterations,
    animationDuration,
    animate,
    multiline,
    brackets,
    rtl,
    delay,
    trigger,
    ready,
    once,
  ])

  const defaultDisplay = multiline
    ? type === "highlight"
      ? "relative z-10 inline"
      : "inline"
    : type === "highlight"
    ? "relative z-10 inline-block"
    : "relative inline-block"

  if (as === "div") {
    return (
      <div
        ref={targetRef as React.RefObject<HTMLDivElement>}
        className={`${defaultDisplay} ${className}`.trim()}
      >
        {children}
      </div>
    )
  }

  return (
    <span
      ref={targetRef as React.RefObject<HTMLSpanElement>}
      className={`${defaultDisplay} ${className}`.trim()}
    >
      {children}
    </span>
  )
}
