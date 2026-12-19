"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Timeline } from "@/components/Timeline";
import { useTheme } from "@/components/ThemeProvider";
import Link from "next/link";
import { PikaIcon } from "@pikaicons/react";
import { ArrowLeftIcon } from "@pikaicons/core-free";
import Image from "next/image";
import { motion } from "framer-motion";

const BackButton = () => {
    const { getAccentColor } = useTheme();
    return (
        <Link href="/" className="inline-block mb-8">
            <motion.button
                whileHover={{ x: -5 }}
                className={`btn-tactile flex items-center gap-2 px-4 py-2 rounded-xl text-white`}
            >
                <PikaIcon icon={ArrowLeftIcon} size={20} />
                <span>Back to Home</span>
            </motion.button>
        </Link>
    );
};

export default function AboutPage() {
    const data = [
        {
            title: "School",
            content: (
                <div>
                    <p className="text-neutral-200 text-xs md:text-sm font-normal mb-8">
                       I completed my schooling with a Science background, where I studied core subjects including Physics, Chemistry, Mathematics, and Biology (PSMB).
                        <br /><br />
                        This academic foundation helped me develop strong analytical and problem-solving skills.
                        It also built my interest in scientific thinking and practical application of concepts.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="p-4 bg-neutral-900 rounded-lg border border-neutral-800">
                            <h4 className="text-white font-bold mb-1">Secondary Education</h4>
                            <p className="text-neutral-400 text-xs">2018 - 2020</p>
                        </div>
                        <div className="p-4 bg-neutral-900 rounded-lg border border-neutral-800">
                            <h4 className="text-white font-bold mb-1">Higher Secondary</h4>
                            <p className="text-neutral-400 text-xs">2020 - 2022</p>
                        </div>
                    </div>
                </div>
            ),
        },
        {
            title: "College",
            content: (
                <div>
                    <p className="text-neutral-200 text-xs md:text-sm font-normal mb-8">
                        Pursued a Bachelor&apos;s degree in Information Technology at MAKAUT, studying core algorithms,
                        data structures, operating systems, and modern web engineering while shipping production projects.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="p-4 bg-neutral-900 rounded-lg border border-neutral-800">
                            <h4 className="text-white font-bold mb-1">B.Tech - Information Technology</h4>
                            <p className="text-neutral-400 text-xs">2022 - 2026</p>
                        </div>
                    </div>
                </div>
            ),
        },
        {
            title: "After College",
            content: (
                <div>
                    <p className="text-neutral-200 text-xs md:text-sm font-normal mb-8">
                        Working as an AI Frontend Engineer building responsive web applications, agentic interfaces,
                        and scalable systems with React, Next.js, and TypeScript.
                    </p>
                    <div className="mb-8">
                        <div className="flex gap-2 items-center text-neutral-300 text-xs md:text-sm">
                            ✅ Built 10+ Production Ready Apps
                        </div>
                        <div className="flex gap-2 items-center text-neutral-300 text-xs md:text-sm">
                            ✅ Contributed to Open Source
                        </div>
                        <div className="flex gap-2 items-center text-neutral-300 text-xs md:text-sm">
                            ✅ Mentored Juniors
                        </div>
                    </div>
                </div>
            ),
        },
    ];
    return (
        <div className="min-h-screen bg-white dark:bg-[#0B0B0C] text-[#111111] dark:text-white overflow-x-hidden transition-colors duration-300">
                <Navbar />
                <div className="pt-28 md:pt-32 px-4 md:px-10 max-w-6xl mx-auto">
                    <BackButton />
                    <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-center text-center md:text-left mb-12">
                        <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-black/10 dark:border-white/10">
                            <Image
                                src="/profile.jpg"
                                alt="Profile"
                                fill
                                sizes="(max-width: 768px) 128px, 160px"
                                className="object-cover"
                            />
                        </div>
                        <div>
                            <h1 className="text-4xl font-semibold mb-2 text-[#111111] dark:text-white">About Me</h1>
                            <p className="text-[#737373] dark:text-neutral-400 max-w-xl">
                                I am a passionate developer who loves to build things for the web.
                                Here is a glimpse into my journey so far.
                            </p>
                        </div>
                    </div>
                </div>
                <Timeline data={data} />
                <div className="mt-16 text-center pb-10">
                    <Link href="/" className="inline-block">
                        <motion.button
                            whileHover={{ x: -5 }}
                            className={`btn-tactile flex items-center gap-2 px-6 py-3 rounded-xl text-white`}
                        >
                            <PikaIcon icon={ArrowLeftIcon} size={20} />
                            <span>Back to Home</span>
                        </motion.button>
                    </Link>
                </div>
            <Footer />
        </div>
    );
}
