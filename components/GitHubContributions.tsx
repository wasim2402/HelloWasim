"use client"

import React, { useEffect, useState, useMemo, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { PikaIcon } from "@pikaicons/react"
import {
  CalendarIcon,
  ExternalLinkSquareIcon,
  FireIcon,
  GitBranchIcon,
  RefreshIcon,
  TrophyIcon,
} from "@pikaicons/core-free"
import { Focusable } from "react-aria-components"
import { SectionLabel, TwoToneLead } from "./ui/SectionHeader"
import { Skeleton, SkeletonText } from "./base/skeleton/skeleton"
import { Chip } from "./base/badges/chip"
import { Button, ButtonLink } from "./base/buttons/button"
import { Tooltip, TooltipTrigger } from "./base/tooltip/tooltip"
import { toast } from "./base/toast/toast"

interface DayContribution {
  date: string
  count: number
  level: number
}

interface GitHubProfile {
  login: string
  name: string
  avatar_url: string
  public_repos: number
  followers: number
}

interface ApiResponse {
  success: boolean
  profile?: GitHubProfile
  total?: {
    lastYear?: number
    [key: string]: any
  }
  contributions?: DayContribution[]
  error?: string
}

const LEVEL_COLORS = [
  "bg-neutral-200/75 border border-black/[0.04] dark:bg-[#1C1D22] dark:border-white/[0.04]",
  "bg-[#2B4D27]/65 border border-[#3B6B35]/40 dark:bg-[#234020] dark:border-[#34612F]/40",
  "bg-[#3D7237]/80 border border-[#4D8E45]/50 dark:bg-[#356330] dark:border-[#4A8A43]/50",
  "bg-[#52964A]/90 border border-[#62AE59]/60 dark:bg-[#4C8A44] dark:border-[#63AB5A]/60",
  "bg-[#69B160] border border-[#52964A] dark:bg-[#65AA5C] dark:border-[#85C77C]/60",
] as const

export default function GitHubContributions() {
  const [data, setData] = useState<ApiResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [hoveredCell, setHoveredCell] = useState<{
    day: DayContribution
    x: number
    y: number
  } | null>(null)

  const fetchData = useCallback(async (isManual = false) => {
    try {
      if (isManual) {
        setIsRefreshing(true)
      } else {
        setLoading(true)
      }
      setError(null)

      // Always bust browser and intermediary caches with timestamp + cache: "no-store"
      const res = await fetch(`/api/github-contributions?t=${Date.now()}`, {
        cache: "no-store",
        headers: {
          "Cache-Control": "no-cache",
          Pragma: "no-cache",
        },
      })

      if (!res.ok) {
        throw new Error(`Failed to fetch: ${res.statusText}`)
      }

      const json: ApiResponse = await res.json()
      if (json.success && json.contributions) {
        setData(json)
        if (isManual) {
          toast.success("GitHub activity synced", {
            description: "Showing latest commit activity from GitHub.",
          })
        }
      } else {
        const msg = json.error || "Unable to load contribution data."
        setError(msg)
        if (isManual) {
          toast.error("Sync failed", { description: msg })
        }
      }
    } catch (err: any) {
      console.error("Error loading GitHub contributions:", err)
      const msg = err.message || "Failed to load GitHub data."
      setError(msg)
      if (isManual) {
        toast.error("Sync failed", { description: msg })
      }
    } finally {
      setLoading(false)
      setIsRefreshing(false)
    }
  }, [])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  // 1. Group into columns of 7 days (Sunday - Saturday), strictly sorted chronologically
  const weeks = useMemo(() => {
    if (!data?.contributions || data.contributions.length === 0) return []

    // Guarantee strictly chronological order
    const sorted = [...data.contributions].sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
    )

    const result: (DayContribution | null)[][] = []
    let currentWeek: (DayContribution | null)[] = []

    const firstDate = new Date(sorted[0].date + "T00:00:00")
    const firstDayOfWeek = firstDate.getDay() // 0 = Sun, 1 = Mon ...

    // Pad beginning of first week
    for (let i = 0; i < firstDayOfWeek; i++) {
      currentWeek.push(null)
    }

    for (const day of sorted) {
      currentWeek.push(day)
      if (currentWeek.length === 7) {
        result.push(currentWeek)
        currentWeek = []
      }
    }

    if (currentWeek.length > 0) {
      while (currentWeek.length < 7) {
        currentWeek.push(null)
      }
      result.push(currentWeek)
    }

    return result
  }, [data])

  // Build non-overlapping month labels for any contiguous slice of weeks
  const buildMonthLabels = useCallback((weekSlice: (DayContribution | null)[][], minGapCols = 3) => {
    if (weekSlice.length === 0) return []
    const months: { month: string; colIndex: number }[] = []
    let lastMonth = -1

    weekSlice.forEach((week, colIdx) => {
      const firstValidDay = week.find((d) => d !== null)
      if (firstValidDay) {
        const d = new Date(firstValidDay.date + "T00:00:00")
        const monthIdx = d.getMonth()
        if (
          monthIdx !== lastMonth &&
          (months.length === 0 || colIdx - months[months.length - 1].colIndex >= minGapCols)
        ) {
          lastMonth = monthIdx
          months.push({
            month: d.toLocaleString("en-US", { month: "short" }),
            colIndex: colIdx,
          })
        }
      }
    })

    return months
  }, [])

  // 2. Month label positions: full year on tablet/desktop, recent 26 weeks (~6 months) on mobile
  const mobileWeeks = useMemo(() => weeks.slice(-26), [weeks])
  const monthLabels = useMemo(() => buildMonthLabels(weeks, 3), [weeks, buildMonthLabels])
  const mobileMonthLabels = useMemo(
    () => buildMonthLabels(mobileWeeks, 3),
    [mobileWeeks, buildMonthLabels]
  )

  // 3. Derived Statistics
  const stats = useMemo(() => {
    if (!data?.contributions || data.contributions.length === 0) {
      return {
        total: 0,
        activeWeeks: 0,
        bestDay: "—",
        currentStreak: 0,
        year: 2026,
      }
    }

    const total =
      data.total?.lastYear ??
      data.contributions.reduce((acc, d) => acc + d.count, 0)

    let maxCount = 0
    let bestDayDate = ""
    data.contributions.forEach((d) => {
      if (d.count > maxCount) {
        maxCount = d.count
        bestDayDate = d.date
      }
    })

    let bestDayStr = "—"
    if (maxCount > 0 && bestDayDate) {
      const d = new Date(bestDayDate + "T00:00:00")
      const dayNum = d.getDate()
      const monthShort = d.toLocaleString("en-US", { month: "short" })
      bestDayStr = `${dayNum} ${monthShort} (${maxCount})`
    }

    // Active weeks (weeks with at least one commit)
    let activeWeeksCount = 0
    weeks.forEach((w) => {
      if (w.some((day) => day !== null && day.count > 0)) {
        activeWeeksCount++
      }
    })

    // Current Streak
    let currentStreak = 0
    const sorted = [...data.contributions].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    )

    for (const day of sorted) {
      if (day.count > 0) {
        currentStreak++
      } else {
        if (currentStreak === 0) continue
        break
      }
    }

    // Determine representative year
    const lastDay = data.contributions[data.contributions.length - 1]
    const year = lastDay
      ? new Date(lastDay.date + "T00:00:00").getFullYear()
      : 2026

    return {
      total,
      activeWeeks: activeWeeksCount,
      bestDay: bestDayStr,
      currentStreak,
      year,
    }
  }, [data, weeks])

  // Get color for contribution level (Level 0 to 4 in #D8F999)
  const getCellColor = (level: number) => {
    return LEVEL_COLORS[level] ?? LEVEL_COLORS[0]
  }

  const formatTooltipDate = (dateStr: string) => {
    const d = new Date(dateStr + "T00:00:00")
    return d.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  const renderHeatmapGrid = (
    displayWeeks: (DayContribution | null)[][],
    labels: { month: string; colIndex: number }[],
    gapClass: string
  ) => (
    <div className="w-full pb-2 pt-1 select-none">
      {/* Month Labels Header */}
      <div className="flex gap-1.5 sm:gap-2 mb-1.5">
        <div className="w-6 flex-shrink-0" />
        <div
          className={`flex-1 min-w-0 grid ${gapClass} h-4 relative`}
          style={{
            gridTemplateColumns: `repeat(${displayWeeks.length}, minmax(0, 1fr))`,
          }}
        >
          {labels.map(({ month, colIndex }, idx) => (
            <span
              key={idx}
              className="text-[10px] text-[#737373] dark:text-neutral-400 whitespace-nowrap overflow-visible pointer-events-none"
              style={{
                gridColumnStart: colIndex + 1,
              }}
            >
              {month}
            </span>
          ))}
        </div>
      </div>

      {/* Heatmap Matrix — grid determines height so cells stay exact 1:1 squares */}
      <div className="flex gap-1.5 sm:gap-2 items-stretch">
        <div className="relative w-6 flex-shrink-0">
          <div className="absolute inset-0 grid grid-rows-7 items-center text-[9px] sm:text-[10px] text-[#737373] dark:text-neutral-500 leading-none pointer-events-none">
            <span className="opacity-0">Sun</span>
            <span>Mon</span>
            <span className="opacity-0">Tue</span>
            <span>Wed</span>
            <span className="opacity-0">Thu</span>
            <span>Fri</span>
            <span className="opacity-0">Sat</span>
          </div>
        </div>

        <div
          className={`flex-1 min-w-0 grid ${gapClass}`}
          style={{
            gridTemplateColumns: `repeat(${displayWeeks.length}, minmax(0, 1fr))`,
          }}
        >
          {displayWeeks.map((week, colIdx) => (
            <div key={colIdx} className={`grid grid-rows-7 ${gapClass}`}>
              {week.map((day, rowIdx) => {
                if (!day) {
                  return (
                    <div
                      key={rowIdx}
                      className="w-full aspect-square opacity-0 pointer-events-none"
                    />
                  )
                }

                return (
                  <div
                    key={day.date}
                    onMouseEnter={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect()
                      setHoveredCell({
                        day,
                        x: rect.left + rect.width / 2,
                        y: rect.top,
                      })
                    }}
                    onClick={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect()
                      setHoveredCell((prev) =>
                        prev?.day.date === day.date
                          ? null
                          : {
                              day,
                              x: rect.left + rect.width / 2,
                              y: rect.top,
                            }
                      )
                    }}
                    onMouseLeave={() => setHoveredCell(null)}
                    className={`w-full aspect-square rounded-[2px] cursor-pointer transition-[border-color,opacity] duration-150 hover:border-black/60 dark:hover:border-white/75 ${getCellColor(
                      day.level
                    )}`}
                  />
                )
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  return (
    <section
      id="github-contributions"
      className="py-20 md:py-28 bg-white dark:bg-[#0B0B0C] text-[#111111] dark:text-[#F4F4F5] relative border-t border-black/[0.08] dark:border-white/[0.08] overflow-hidden transition-colors duration-300"
    >
      <div className="max-w-6xl w-full mx-auto px-5 sm:px-8 md:px-12 relative z-10">
        {/* Section Header: + GitHub (Left 1/4) + Two-Tone Lead & Actions (Right 3/4) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-start mb-10 md:mb-12">
          <div className="md:col-span-3 pt-1">
            <SectionLabel title="GitHub" subtitle="Contribution activity" />
          </div>

          <div className="md:col-span-9 flex flex-col gap-6">
            <TwoToneLead
              primary="Live commit history fetched directly from GitHub."
              secondary="Tracking daily engineering output, streaks, and active build cycles."
              className="max-w-3xl"
            />

            <div className="flex flex-wrap items-center gap-3">
              <TooltipTrigger delay={150}>
                <Focusable>
                  <Button
                    variant="secondary"
                    onClick={() => fetchData(true)}
                    disabled={loading || isRefreshing}
                    aria-label="Fetch latest live commits from GitHub"
                    className="!h-auto inline-flex items-center gap-2 px-4 py-2 !rounded-xl bg-[#FAFAFA] hover:bg-neutral-100 border border-black/10 text-[#111111] dark:bg-[#16171B] dark:hover:bg-[#1E2026] dark:border-white/10 dark:text-neutral-200 dark:hover:text-white text-xs font-medium disabled:opacity-50"
                  >
                    <PikaIcon
                      icon={RefreshIcon}
                      size={14}
                      className={`transition-transform duration-500 ${
                        isRefreshing ? "animate-spin text-[#C8102E]" : ""
                      }`}
                    />
                    <span>{isRefreshing ? "Syncing..." : "Sync commits"}</span>
                  </Button>
                </Focusable>
                <Tooltip>Sync latest GitHub commits</Tooltip>
              </TooltipTrigger>

              <ButtonLink
                variant="secondary"
                href="https://github.com/wasim2402"
                target="_blank"
                rel="noopener noreferrer"
                className="!h-auto inline-flex items-center gap-2 px-4 py-2 !rounded-xl bg-[#111111] hover:bg-[#262626] text-white border border-black/10 dark:bg-white dark:hover:bg-neutral-200 dark:text-[#111111] text-xs font-medium w-fit group"
              >
                <span>View GitHub profile</span>
                <PikaIcon
                  icon={ExternalLinkSquareIcon}
                  size={14}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </ButtonLink>
            </div>
          </div>
        </div>

        {/* Main Dashboard Card aligned to the 3/4 content rail on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-start-4 md:col-span-9 bg-[#FAFAFA] dark:bg-[#141416] border border-black/[0.08] dark:border-white/[0.08] rounded-2xl p-5 sm:p-7 md:p-8 relative overflow-hidden">
            {/* Profile Header Row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-black/[0.08] dark:border-white/[0.08]">
              <div className="flex items-center gap-3.5">
                <div className="relative w-11 h-11 rounded-full border border-black/10 dark:border-white/15 overflow-hidden bg-neutral-200 dark:bg-neutral-900 flex-shrink-0">
                  {data?.profile?.avatar_url ? (
                    <Image
                      src={data.profile.avatar_url}
                      alt={data.profile.name || "Wasim Aktar"}
                      fill
                      sizes="44px"
                      className="object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center font-semibold text-[#C8102E] text-sm">
                      WA
                    </div>
                  )}
                </div>

                <div className="flex flex-col">
                  <h3 className="text-base md:text-lg font-medium text-[#111111] dark:text-white tracking-tight leading-tight">
                    {data?.profile?.name || "Wasim Aktar"}
                  </h3>
                  <a
                    href={`https://github.com/${data?.profile?.login || "wasim2402"}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs md:text-sm text-[#737373] dark:text-neutral-400 hover:text-[#C8102E] transition-colors"
                  >
                    github.com/{data?.profile?.login || "wasim2402"}
                  </a>
                </div>
              </div>

              {/* Year / Total Badge */}
              <Chip
                variant="subtle"
                className="self-start sm:self-auto !rounded-full px-3.5 py-1.5 gap-2 border border-black/10 dark:border-white/10 !bg-white dark:!bg-[#1C1D22] text-xs font-medium tabular-nums !text-[#111111] dark:!text-neutral-200"
              >
                <span className="w-2 h-2 rounded-full bg-[#65AA5C]" />
                <span>
                  {stats.year} · {stats.total.toLocaleString()} contributions
                </span>
              </Chip>
            </div>

            {/* Contribution Heatmap Stage */}
            {loading ? (
              <div className="py-6 flex flex-col gap-4">
                <Skeleton shape="text" className="h-4 w-48" />
                <Skeleton shape="rect" className="h-32 w-full" />
                <div className="flex justify-end">
                  <SkeletonText lines={1} className="w-32" />
                </div>
              </div>
            ) : error ? (
              <div className="py-12 text-center flex flex-col items-center justify-center">
                <p className="text-[#737373] dark:text-neutral-400 text-sm mb-4">
                  GitHub activity unavailable right now.
                </p>
                <a
                  href="https://github.com/wasim2402"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#C8102E] hover:underline font-medium"
                >
                  View directly on GitHub ↗
                </a>
              </div>
            ) : (
              <div className="relative" onMouseLeave={() => setHoveredCell(null)}>
                {/* Mobile (< 640px): last 26 weeks (~6 months) so squares stay crisp & readable without horizontal scroll */}
                <div className="block sm:hidden">
                  {renderHeatmapGrid(mobileWeeks, mobileMonthLabels, "gap-[3px]")}
                </div>

                {/* Tablet & Desktop (>= 640px): full 53-week year */}
                <div className="hidden sm:block">
                  {renderHeatmapGrid(weeks, monthLabels, "gap-[2px] md:gap-[2.5px]")}
                </div>

                {/* Floating Tooltip */}
                {hoveredCell && (
                  <div
                    className="fixed z-[10000] pointer-events-none -translate-x-1/2 -translate-y-full pb-2.5"
                    style={{
                      left: `clamp(90px, ${hoveredCell.x}px, calc(100vw - 90px))`,
                      top: hoveredCell.y,
                    }}
                  >
                    <div className="bg-[#111111] border border-black/15 dark:border-white/20 text-white rounded-lg px-3 py-1.5 shadow-lg text-center whitespace-nowrap">
                      <p className="text-xs font-medium">
                        {hoveredCell.day.count === 0
                          ? "No contributions"
                          : `${hoveredCell.day.count} contribution${
                              hoveredCell.day.count === 1 ? "" : "s"
                            }`}
                      </p>
                      <p className="text-[11px] text-neutral-400 mt-0.5">
                        {formatTooltipDate(hoveredCell.day.date)}
                      </p>
                    </div>
                  </div>
                )}

                {/* Legend */}
                <div className="flex items-center justify-between sm:justify-end gap-2 mt-3 text-xs text-[#737373] dark:text-neutral-400">
                  <span className="sm:hidden text-[11px] text-[#737373] dark:text-neutral-500">
                    Last 6 months
                  </span>
                  <div className="flex items-center gap-2">
                    <span>Less</span>
                    <div className="flex gap-1 items-center">
                      {LEVEL_COLORS.map((colorClass, idx) => (
                        <span
                          key={idx}
                          className={`w-2.5 h-2.5 rounded-[2px] ${colorClass}`}
                        />
                      ))}
                    </div>
                    <span>More</span>
                  </div>
                </div>
              </div>
            )}

            {/* Contribution Statistics Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 mt-6 border-t border-black/[0.08] dark:border-white/[0.08]">
              <div className="flex flex-col">
                <span className="text-xs text-[#737373] dark:text-neutral-400 mb-1 flex items-center gap-1.5">
                  <PikaIcon icon={GitBranchIcon} size={13} className="text-[#737373] dark:text-neutral-500" />
                  Total commits
                </span>
                <span className="text-2xl font-medium tabular-nums text-[#111111] dark:text-neutral-100 tracking-tight">
                  {loading ? "—" : stats.total.toLocaleString()}
                </span>
              </div>

              <div className="flex flex-col">
                <span className="text-xs text-[#737373] dark:text-neutral-400 mb-1 flex items-center gap-1.5">
                  <PikaIcon icon={CalendarIcon} size={13} className="text-[#737373] dark:text-neutral-500" />
                  Active weeks
                </span>
                <span className="text-2xl font-medium tabular-nums text-[#111111] dark:text-neutral-100 tracking-tight">
                  {loading ? "—" : stats.activeWeeks}
                </span>
              </div>

              <div className="flex flex-col">
                <span className="text-xs text-[#737373] dark:text-neutral-400 mb-1 flex items-center gap-1.5">
                  <PikaIcon icon={TrophyIcon} size={13} className="text-[#737373] dark:text-neutral-500" />
                  Best day
                </span>
                <span className="text-xl sm:text-2xl font-medium tabular-nums text-[#111111] dark:text-neutral-100 tracking-tight truncate">
                  {loading ? "—" : stats.bestDay}
                </span>
              </div>

              <div className="flex flex-col">
                <span className="text-xs text-[#737373] dark:text-neutral-400 mb-1 flex items-center gap-1.5">
                  <PikaIcon icon={FireIcon} size={13} className="text-[#737373] dark:text-neutral-500" />
                  Current streak
                </span>
                <span className="text-2xl font-medium tabular-nums text-[#111111] dark:text-neutral-100 tracking-tight">
                  {loading ? "—" : `${stats.currentStreak} ${stats.currentStreak === 1 ? "day" : "days"}`}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
