"use client"

import Link from "next/link"
import { Archivo } from "next/font/google"
import { motion } from "framer-motion"
import { RoughAnnotate } from "@/components/ui/RoughAnnotate"
import { Chip } from "@/components/base/badges/chip"
import { PikaIcon } from "@pikaicons/react"
import { ArrowRightIcon } from "@pikaicons/core-free"

const archivo = Archivo({
  subsets: ['latin'],
  weight: ['400', '600', '800']
})

const blogs = [
  {
    id: 1,
    title: "The Future of Agentic AI in Web Development",
    date: "August 24, 2026",
    excerpt: "Exploring how autonomous AI agents are reshaping the way we build, deploy, and maintain frontend architectures...",
    readTime: "5 min read",
    tag: "AI & Engineering"
  },
  {
    id: 2,
    title: "Building Micro-Animations with Framer Motion",
    date: "July 12, 2026",
    excerpt: "A deep dive into creating seamless, physics-based micro-interactions that elevate the user experience without sacrificing performance.",
    readTime: "8 min read",
    tag: "Design Systems"
  },
  {
    id: 3,
    title: "Why I Chose Next.js for Large Scale Enterprise Apps",
    date: "June 03, 2026",
    excerpt: "An architectural overview of scaling Next.js, managing server components, and optimizing the critical rendering path.",
    readTime: "6 min read",
    tag: "Architecture"
  }
]

export default function BlogsPage() {
  return (
    <div className="dark min-h-screen bg-[#050505] text-white pt-28 md:pt-32 pb-20 px-5 sm:px-6 md:px-12 lg:px-16 selection:bg-[#C8102E] selection:text-white">
      <div className="max-w-[1000px] mx-auto">
        <div className="mb-12 md:mb-16">
          <Link href="/" className="btn-tactile inline-flex items-center gap-2 text-white/85 hover:text-white px-4 py-2 rounded-xl mb-8 text-xs uppercase tracking-widest font-semibold">
            ← Back to Home
          </Link>
          <h1 className={`text-4xl sm:text-5xl md:text-7xl lg:text-[90px] font-bold tracking-tighter leading-none ${archivo.className}`}>
            WRITINGS & <br/>{" "}
            <RoughAnnotate
              type="circle"
              color="#C8102E"
              strokeWidth={3.5}
              padding={8}
              delay={300}
            >
              THOUGHTS.
            </RoughAnnotate>
          </h1>
        </div>

        <div className="flex flex-col gap-8 md:gap-12">
          {blogs.map((blog, idx) => (
            <motion.article 
              key={blog.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="group cursor-pointer border-b border-white/10 pb-8 hover:border-white/30 transition-colors"
            >
              <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4 mb-4">
                <Chip
                  variant="caption"
                  className="w-fit !bg-[#C8102E]/12 !text-[#C8102E] border border-[#C8102E]/30 font-mono text-xs uppercase tracking-widest px-2.5 py-1"
                >
                  {blog.tag}
                </Chip>
                <span className="text-white/40 font-mono text-xs md:text-sm">{blog.date} • {blog.readTime}</span>
              </div>
              <h2 className={`text-2xl md:text-4xl font-semibold mb-4 group-hover:text-[#FF4D6D] transition-colors ${archivo.className}`}>
                {blog.title}
              </h2>
              <p className="text-white/60 text-base md:text-lg max-w-2xl leading-relaxed">
                {blog.excerpt}
              </p>
              <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-white group-hover:text-[#C8102E] transition-colors">
                Read Article 
                <PikaIcon
                  icon={ArrowRightIcon}
                  size={16}
                  className="transform group-hover:translate-x-1 transition-transform"
                />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  )
}
