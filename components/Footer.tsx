"use client"

export default function Footer() {
  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      if ((window as any).lenis) {
        ;(window as any).lenis.scrollTo(0, { duration: 1.0 })
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" })
      }
    }
  }

  return (
    <footer className="pt-16 pb-0 border-t border-black/[0.08] dark:border-white/[0.08] relative overflow-hidden flex flex-col bg-white dark:bg-[#0B0B0C] text-[#111111] dark:text-[#F4F4F5] transition-colors duration-300">
      {/* Subtle Bottom-Left Teal Corner Shade (dark mode) & faint wash (light mode) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none z-0 opacity-35 dark:opacity-100"
        style={{
          background: [
            "radial-gradient(ellipse 46% 62% at 2% 100%, rgba(164, 208, 204, 0.35) 0%, rgba(44, 138, 142, 0.18) 32%, rgba(10, 62, 68, 0.08) 56%, transparent 78%)",
          ].join(", "),
        }}
      />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 md:px-12 w-full relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12">
          <div className="md:col-span-3">
            <p className="text-lg md:text-xl font-medium text-[#111111] dark:text-[#F4F4F5]">
              Wasim Aktar
            </p>
            <p className="text-sm text-[#737373] dark:text-[#8E8E93] mt-1">
              Software Engineer
            </p>
          </div>

          <div className="md:col-span-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex flex-wrap gap-6 sm:gap-8 text-sm">
              {["About", "Services", "Skills", "Works", "Journal", "Contact"].map((item) => {
                const href =
                  item === "Journal"
                    ? "/blogs"
                    : item === "Works"
                    ? "#projects"
                    : `#${item.toLowerCase()}`
                return (
                  <a
                    key={item}
                    href={href}
                    className="text-[#525252] hover:text-[#111111] dark:text-neutral-300 dark:hover:text-white font-medium transition-colors duration-150"
                  >
                    {item}
                  </a>
                )
              })}
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="text-sm font-medium text-[#737373] hover:text-[#111111] dark:text-neutral-400 dark:hover:text-white transition-colors w-fit cursor-pointer"
            >
              Back to top ↑
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pb-4 text-xs text-[#737373] dark:text-neutral-500">
          <p>© {new Date().getFullYear()} Wasim Aktar. All rights reserved.</p>
          <p>Bangalore, India</p>
        </div>
      </div>

      {/* Subtle Wordmark Watermark flush to bottom */}
      <div className="w-full flex justify-center -mt-2 sm:-mt-4 pb-0 mb-0 pointer-events-none select-none overflow-hidden relative z-10 leading-none">
        <span
          className="block text-[18vw] font-bold text-black/[0.045] dark:text-white/[0.05] tracking-tighter leading-[0.76]"
          style={{ marginBottom: "-0.06em" }}
        >
          Wasim
        </span>
      </div>
    </footer>
  )
}
