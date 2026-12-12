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
import { Archivo } from "next/font/google"
import { Focusable } from "react-aria-components"
import { RoughAnnotate } from "./ui/RoughAnnotate"
import { Input } from "./base/input/input"
import { Textarea } from "./base/textarea/textarea"
import { Button } from "./base/buttons/button"
import { Tooltip, TooltipTrigger } from "./base/tooltip/tooltip"
import { toast } from "./base/toast/toast"

const archivo = Archivo({
  subsets: ['latin'],
  weight: ['800', '900']
})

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
        toast.success("Message sent!", {
          description: "Thank you for reaching out! I'll get back to you soon.",
        })

        // Auto-hide success popup after 3 seconds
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
    <section id="contact" className="py-20 md:py-24 min-h-screen flex items-center relative overflow-hidden bg-[#111111] z-50 border-t border-white/10">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">

          {/* Left Side */}
          <div className="lg:col-span-6 flex flex-col justify-start py-2">
            <div>
              {/* Contact Icon */}
              <div className="relative w-11 h-11 mb-6">
                <div className="relative w-full h-full bg-[#151517] border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] rounded-xl flex items-center justify-center">
                  <PikaIcon icon={EnvelopeIcon} size={20} className="text-[#C8102E]" />
                </div>
              </div>

              <h2 className={`text-[2.2rem] sm:text-[3.5rem] md:text-[4.5rem] lg:text-[5rem] font-medium text-white leading-[1.05] tracking-tighter mb-6 ${archivo.className}`}>
                Let&apos;s build something<br />
                <RoughAnnotate
                  type="underline"
                  color="#C8102E"
                  strokeWidth={3.5}
                  padding={3}
                  delay={250}
                >
                  <span className="italic font-serif font-normal text-[#C8102E]">extraordinary.</span>
                </RoughAnnotate>
              </h2>
              <p className="text-neutral-300 text-base md:text-lg max-w-md font-normal leading-relaxed mb-8">
                Have a project in mind or want to collaborate? Fill out the form, and I&apos;ll get back to you soon.
              </p>

              {/* Map Section */}
              <div className="relative w-full max-w-[420px] mt-6 pointer-events-none select-none">
                {/* SVG map with styling to make it dark and faint */}
                <img src="/world-map.svg" alt="World Map" className="w-full h-auto opacity-[0.22] invert grayscale" />
                
                {/* Location Marker (Bangalore, India) */}
                <div className="absolute flex flex-col items-center" style={{ top: '55.5%', left: '71.5%', transform: 'translate(-50%, -100%)' }}>
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 1 }}
                    className="bg-[#151517] border border-white/12 text-white/90 text-[10px] tracking-wide font-mono px-2.5 py-1 rounded-full mb-1"
                  >
                    Bangalore, IN
                  </motion.div>
                  
                  {/* The marker stem */}
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 32, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
                    className="w-[1px] bg-gradient-to-t from-[#C8102E] via-[#C8102E]/50 to-transparent relative origin-bottom"
                  ></motion.div>
                  
                  {/* The pin dot */}
                  <div className="relative flex items-center justify-center -mt-0.5">
                    <div className="absolute w-5 h-5 bg-[#C8102E]/20 rounded-full" />
                    <div className="relative w-2 h-2 bg-[#C8102E] rounded-full shadow-[0_0_8px_rgba(200,16,46,0.85)]" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="lg:col-span-5 lg:col-start-8 flex justify-center lg:justify-end w-full">
            <div className="w-full max-w-[500px] relative group">
              <div className="dark w-full bg-[#0A0A0A] rounded-3xl p-6 sm:p-8 md:p-10 pb-10 sm:pb-12 relative overflow-hidden z-10 shadow-2xl [mask-image:linear-gradient(to_bottom,black_85%,transparent_100%)]">
                {/* Subtle light in top right */}
                <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/5 blur-3xl rounded-full pointer-events-none"></div>

                {/* Grid Background Lines */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none"></div>

                {/* Highlighted corner grid cells */}
                <div className="absolute right-0 top-0 w-[72px] h-[72px] bg-white/[0.02] border-b border-l border-white/5 pointer-events-none"></div>
                <div className="absolute right-[24px] top-[24px] w-[24px] h-[24px] bg-white/[0.04] pointer-events-none"></div>
                <div className="absolute right-[48px] top-[48px] w-[24px] h-[24px] bg-white/[0.03] pointer-events-none"></div>

                <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                  <Input
                    label="Name"
                    name="name"
                    type="text"
                    isRequired
                    value={formData.name}
                    onChange={(value) => setFormData((prev) => ({ ...prev, name: value }))}
                    placeholder="Enter your name"
                    fieldClassName="!bg-[#1A1A1A] !rounded-xl px-3 py-2 !ring-1 !ring-white/10 focus-within:!ring-white/25"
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
                    fieldClassName="!bg-[#1A1A1A] !rounded-xl px-3 py-2 !ring-1 !ring-white/10 focus-within:!ring-white/25"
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
                    fieldClassName="!bg-[#1A1A1A] !rounded-xl p-3 !ring-1 !ring-white/10 focus-within:!ring-white/25"
                    inputClassName="!ring-0 focus:!ring-0 focus-visible:!ring-0 focus-visible:!ring-offset-0"
                    className="w-full"
                  />

                  <Button
                    type="submit"
                    variant="secondary"
                    disabled={isSubmitting}
                    className="btn-tactile !h-auto w-fit py-2.5 px-8 mt-2 !text-white font-medium !rounded-xl flex items-center justify-center gap-2 hover:scale-[1.02] disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <span>Submit</span>
                    )}
                  </Button>
                </form>

                {/* Social Links */}
                <div className="relative z-10 flex flex-wrap gap-3 mt-8 pt-8 border-t border-white/5">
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
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="btn-tactile w-10 h-10 rounded-xl flex items-center justify-center text-white/75 hover:text-white"
                          aria-label={item.label}
                        >
                          <PikaIcon icon={item.icon} size={18} />
                        </motion.a>
                      </Focusable>
                      <Tooltip className="dark">{item.label}</Tooltip>
                    </TooltipTrigger>
                  ))}
                </div>
              </div>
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
            className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="bg-[#151517] border border-white/10 p-8 rounded-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] max-w-md mx-4 text-center"
            >
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.2, type: "spring", duration: 0.6 }}
                className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4"
              >
                <PikaIcon icon={CheckTickCircleIcon} size={32} className="text-white" />
              </motion.div>

              <motion.h3
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.3 }}
                className="text-2xl font-bold text-white mb-2"
              >
                Message Sent!
              </motion.h3>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.3 }}
                className="text-white/60 leading-relaxed"
              >
                Thank you for reaching out! I'll get back to you as soon as possible.
              </motion.p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}