"use client"

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react"

type Theme = "light" | "dark"

interface ThemeContextType {
  theme: Theme
  setTheme: (theme: Theme) => void
  toggleTheme: () => void
  getGradientClasses: () => string
  getAccentColor: () => string
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("dark")

  const applyTheme = useCallback((next: Theme) => {
    const root = document.documentElement
    root.classList.toggle("dark", next === "dark")
    root.style.colorScheme = next
  }, [])

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("wasim-theme-v2")
      const initial: Theme = saved === "light" ? "light" : "dark"
      setThemeState(initial)
      applyTheme(initial)
    } catch {
      applyTheme("dark")
    }
  }, [applyTheme])

  const setTheme = useCallback(
    (next: Theme) => {
      setThemeState(next)
      applyTheme(next)
      try {
        window.localStorage.setItem("wasim-theme-v2", next)
      } catch {
        // ignore storage errors
      }
    },
    [applyTheme]
  )

  const toggleTheme = useCallback(() => {
    setTheme(theme === "light" ? "dark" : "light")
  }, [theme, setTheme])

  const getGradientClasses = () =>
    theme === "dark" ? "bg-[#0B0B0C] text-[#F4F4F5]" : "bg-white text-[#111111]"
  const getAccentColor = () => "from-neutral-700 to-neutral-900"

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme, getGradientClasses, getAccentColor }}>
      <div className={`${getGradientClasses()} min-h-screen transition-colors duration-300`}>{children}</div>
    </ThemeContext.Provider>
  )
}

export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (!context) throw new Error("useTheme must be used within ThemeProvider")
  return context
}
