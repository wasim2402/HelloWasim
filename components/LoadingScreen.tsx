"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"

const GREETINGS = [
    "환영합니다", // Korean
    "स्वागत है",   // Hindi
    "স্বাগতম",      // Bengali
    "Welcome",    // English
    "ಸ್ವಾಗತ",      // Kannada
]

interface LoadingScreenProps {
    onComplete?: () => void
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
    const [index, setIndex] = useState(0)
    const [isShutterUp, setIsShutterUp] = useState(false)

    useEffect(() => {
        if (index < GREETINGS.length - 1) {
            const timer = setTimeout(() => {
                setIndex((prev) => prev + 1)
            }, 420)
            return () => clearTimeout(timer)
        } else {
            // Once the last language finishes showing, trigger the shutter-up reveal
            const timer = setTimeout(() => {
                setIsShutterUp(true)
            }, 520)
            return () => clearTimeout(timer)
        }
    }, [index])

    return (
        <motion.div
            initial={{ y: 0 }}
            animate={{ y: isShutterUp ? "-100%" : 0 }}
            transition={{
                duration: 0.75,
                ease: [0.22, 1, 0.36, 1],
            }}
            onAnimationComplete={() => {
                if (isShutterUp) {
                    onComplete?.()
                }
            }}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-white dark:bg-[#0B0B0C] overflow-hidden"
        >
            <motion.p
                className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-[#111111] dark:text-[#F4F4F5] text-center px-4"
                animate={{
                    opacity: isShutterUp ? 0 : 1,
                    y: isShutterUp ? -20 : 0,
                }}
                transition={{
                    duration: 0.3,
                    ease: [0.22, 1, 0.36, 1],
                }}
            >
                {GREETINGS[index]}
            </motion.p>
        </motion.div>
    )
}
