"use client"

import type React from "react"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { PikaIcon } from "@pikaicons/react"
import {
  CheckTickCircleIcon,
  EnvelopeIcon,
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
  XComIcon,
} from "@pikaicons/core-free"
import { Focusable } from "react-aria-components"
import { Input } from "./base/input/input"
import { Textarea } from "./base/textarea/textarea"
import { Button } from "./base/buttons/button"
import { Tooltip, TooltipTrigger } from "./base/tooltip/tooltip"
import { toast } from "./base/toast/toast"
import { SectionLabel, TwoToneLead } from "./ui/SectionHeader"

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY,
          name: formData.name,
          email: formData.email,
          subject: `New Project Inquiry — ${formData.name}`,
          from_name: formData.name,
          replyto: formData.email,
          message: formData.message,
        }),
      })

      const result = await response.json()

      if (result.success) {
        setShowSuccess(true)
        setFormData({ name: "", email: "", message: "" })
        toast.success("Message sent", {
          description: "Thank you for reaching out. I'll get back to you soon.",
        })

        setTimeout(() => {
          setShowSuccess(false)
        }, 3000)
      } else {
        toast.error("Submission failed", {
          description: result.message || "Something went wrong. Please try again.",
        })
      }
    } catch (error) {
      console.error(error)
      toast.error("Network error", {
        description: "Please check your connection and try again later.",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section
      id="contact"
      className="py-20 md:py-28 relative overflow-hidden bg-white dark:bg-[#0B0B0C] text-[#111111] dark:text-[#F4F4F5] z-50 border-t border-black/[0.08] dark:border-white/[0.08] transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 md:px-12 w-full">
        {/* Top Row: + Contact (Left 1/4) + Two-Tone Lead (Right 3/4) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-start mb-12 md:mb-14">
          <div className="md:col-span-3 pt-1">
            <SectionLabel title="Contact" subtitle="Start a conversation" />
          </div>

          <div className="md:col-span-9">
            <TwoToneLead
              primary="Let's start creating together."
              secondary="Have a project in mind or want to collaborate? Fill out the form below and I'll get back to you soon."
              className="max-w-3xl"
            />
          </div>
        </div>

        {/* Main Content Grid aligned under Right 3/4 */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-start">
          {/* Map + Direct Socials in Left sub-column */}
          <div className="md:col-start-4 md:col-span-4 flex flex-col justify-between gap-8">
            <div className="relative w-full max-w-[340px] pointer-events-none select-none">
              <img
                src="/world-map.svg"
                alt="World Map"
                className="w-full h-auto opacity-[0.22] grayscale dark:invert dark:opacity-[0.2]"
              />

              {/* Location Marker (Bangalore, India) */}
              <div
                className="absolute flex flex-col items-center"
                style={{ top: "55.5%", left: "71.5%", transform: "translate(-50%, -100%)" }}
              >
                <div className="bg-white dark:bg-[#16171B] border border-black/10 dark:border-white/15 text-[#111111] dark:text-white/90 text-[11px] font-medium px-2.5 py-1 rounded-full mb-1 shadow-xs">
                  Bangalore, IN
                </div>

                <div className="w-[1px] h-7 bg-gradient-to-t from-[#C8102E] via-[#C8102E]/50 to-transparent" />

                <div className="relative flex items-center justify-center -mt-0.5">
                  <div className="absolute w-4 h-4 bg-[#C8102E]/20 rounded-full" />
                  <div className="relative w-2 h-2 bg-[#C8102E] rounded-full ring-2 ring-[#C8102E]/30" />
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {[
                { icon: GithubIcon, href: "https://github.com/wasim2402", label: "GitHub" },
                { icon: LinkedinIcon, href: "https://www.linkedin.com/in/wasim-aktar-aa7a5a256/", label: "LinkedIn" },
                { icon: XComIcon, href: "https://x.com/wasimaktar_?t=AMbuiTqL7k2GGtzBXp6zMA&s=08", label: "X / Twitter" },
                { icon: InstagramIcon, href: "https://www.instagram.com/_wasim.aktar/?igsh=YTM3b2IwaDF2YzJm", label: "Instagram" },
                { icon: EnvelopeIcon, href: "#contact", label: "Email" },
              ].map((item, i) => (
                <TooltipTrigger key={i} delay={150}>
                  <Focusable>
                    <motion.a
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      whileTap={{ scale: 0.97 }}
                      className="w-10 h-10 rounded-xl border border-black/10 dark:border-white/10 bg-[#FAFAFA] dark:bg-[#141416] hover:bg-neutral-100 dark:hover:bg-[#1D1E23] flex items-center justify-center text-[#525252] dark:text-neutral-300 hover:text-[#111111] dark:hover:text-white transition-colors"
                      aria-label={item.label}
                    >
                      <PikaIcon icon={item.icon} size={17} />
                    </motion.a>
                  </Focusable>
                  <Tooltip>{item.label}</Tooltip>
                </TooltipTrigger>
              ))}
            </div>
          </div>

          {/* Right Form Card with subtle grid & bottom fade */}
          <div className="md:col-span-5 w-full">
            <div className="w-full bg-[#FAFAFA] dark:bg-[#111114] border border-black/[0.08] dark:border-white/[0.08] rounded-3xl p-6 sm:p-8 pb-10 relative overflow-hidden [mask-image:linear-gradient(to_bottom,black_88%,transparent_100%)]">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff0c_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0c_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_70%_55%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

              <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
                <Input
                  label="Name"
                  name="name"
                  type="text"
                  isRequired
                  value={formData.name}
                  onChange={(value) => setFormData((prev) => ({ ...prev, name: value }))}
                  placeholder="Enter your name"
                  fieldClassName="!bg-white dark:!bg-[#18191E] !rounded-xl px-3 py-2 !ring-1 !ring-black/10 dark:!ring-white/10 focus-within:!ring-black/30 dark:focus-within:!ring-white/25"
                  inputClassName="!ring-0 focus:!ring-0 focus-visible:!ring-0 focus-visible:!ring-offset-0"
                  className="w-full"
                />

                <Input
                  label="Email"
                  name="email"
                  type="email"
                  isRequired
                  value={formData.email}
                  onChange={(value) => setFormData((prev) => ({ ...prev, email: value }))}
                  placeholder="Enter your email"
                  fieldClassName="!bg-white dark:!bg-[#18191E] !rounded-xl px-3 py-2 !ring-1 !ring-black/10 dark:!ring-white/10 focus-within:!ring-black/30 dark:focus-within:!ring-white/25"
                  inputClassName="!ring-0 focus:!ring-0 focus-visible:!ring-0 focus-visible:!ring-offset-0"
                  className="w-full"
                />

                <Textarea
                  label="Your Project"
                  name="message"
                  isRequired
                  rows={4}
                  autoResize
                  maxRows={7}
                  maxLength={600}
                  showCount
                  value={formData.message}
                  onChange={(value) => setFormData((prev) => ({ ...prev, message: value }))}
                  placeholder="Tell me about your project"
                  fieldClassName="!bg-white dark:!bg-[#18191E] !rounded-xl p-3 !ring-1 !ring-black/10 dark:!ring-white/10 focus-within:!ring-black/30 dark:focus-within:!ring-white/25"
                  inputClassName="!ring-0 focus:!ring-0 focus-visible:!ring-0 focus-visible:!ring-offset-0"
                  className="w-full"
                />

                <Button
                  type="submit"
                  variant="secondary"
                  disabled={isSubmitting}
                  className="!h-auto w-fit py-2.5 px-7 mt-1 bg-[#111111] hover:bg-[#262626] text-white dark:bg-white dark:hover:bg-neutral-200 dark:text-[#111111] font-medium !rounded-xl border border-transparent flex items-center justify-center gap-2 active:scale-[0.98] disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-current/30 border-t-current rounded-full animate-spin" />
                      <span>Submitting</span>
                    </>
                  ) : (
                    <span>Send message</span>
                  )}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Success Popup */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0, y: 8 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0, y: 8 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="bg-white dark:bg-[#16171B] border border-black/10 dark:border-white/10 p-8 rounded-2xl shadow-lg max-w-md mx-4 text-center"
            >
              <div className="w-12 h-12 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <PikaIcon icon={CheckTickCircleIcon} size={24} className="text-[#111111] dark:text-neutral-100" />
              </div>

              <h3 className="text-xl font-medium text-[#111111] dark:text-neutral-100 mb-2">
                Message sent
              </h3>

              <p className="text-[#737373] dark:text-neutral-400 text-sm leading-relaxed">
                Thank you for reaching out. I&apos;ll get back to you as soon as possible.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
