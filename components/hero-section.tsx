"use client";

import { motion } from "framer-motion";
import { Play, Star } from "lucide-react";
import Image from "next/image";
import { useSkipEntranceMotion } from "@/hooks/use-skip-entrance-motion";

export default function HeroSection() {
    const skipMotion = useSkipEntranceMotion();
    return (
        <section className="relative mt-20 overflow-hidden bg-[#f7f5f2] dark:bg-black min-h-screen flex items-center justify-center px-6 py-20">
            {/* BACKGROUND GRID */}
            <div className="absolute inset-0 opacity-70 bg-[radial-gradient(#00000015_1px,transparent_1px)] bg-size-[20px_20px] dark:bg-[radial-gradient(#ffffff10_1px,transparent_1px)]" />

            {/* GLOW */}
            <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/20 blur-3xl rounded-full" />
            <div className="absolute bottom-10 right-10 w-72 h-72 bg-blue-500/20 blur-3xl rounded-full" />

            <div className="relative z-10 max-w-7xl w-full">
                {/* HERO */}
                <div className="grid lg:grid-cols-2 gap-14 items-center">
                    {/* LEFT */}
                    <motion.div
                        initial={skipMotion ? false : { opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: skipMotion ? 0 : 0.7 }}
                    >
                        <h1 className="text-5xl sm:text-6xl lg:text-7xl leading-tight font-black tracking-tight text-black dark:text-white">
                            Your AI Stylist
                            <br />
                            That Creates
                            <br />

                            <span className="italic text-zinc-500">
                                Viral Outfits
                            </span>{" "}
                            in Seconds.
                        </h1>

                        <p className="mt-8 text-lg text-zinc-600 dark:text-zinc-400 max-w-xl leading-relaxed">
                            Upload your clothes, generate premium outfit
                            combinations, and create fashion content ready for
                            TikTok & Instagram instantly.
                        </p>

                        {/* BUTTONS */}
                        <div className="mt-10 flex flex-wrap items-center gap-4">

                            <button className="px-7 py-4 rounded-full bg-black text-white font-medium hover:scale-105 duration-300 hover:cursor-pointer shadow-xl">
                                Try Free
                            </button>

                            <button className="px-7 py-4 rounded-full border border-black/20 dark:border-white/10 bg-white/80 dark:bg-white/5 backdrop-blur-xl flex items-center gap-2 font-medium hover:scale-105 duration-300 hover:cursor-pointer">
                                <Play size={18} />
                                Watch Demo
                            </button>
                        </div>

                        {/* USERS */}
                        <div className="mt-12 flex items-center gap-5">

                            <div className="flex -space-x-4">
                                <Image
                                    src="https://i.pravatar.cc/100?img=1"
                                    alt="user"
                                    width={50}
                                    height={50}
                                    className="rounded-full border-4 border-white"
                                />

                                <Image
                                    src="https://i.pravatar.cc/100?img=2"
                                    alt="user"
                                    width={50}
                                    height={50}
                                    className="rounded-full border-4 border-white"
                                />

                                <Image
                                    src="https://i.pravatar.cc/100?img=3"
                                    alt="user"
                                    width={50}
                                    height={50}
                                    className="rounded-full border-4 border-white"
                                />
                            </div>

                            <div>
                                <div className="flex items-center gap-1 text-yellow-500">
                                    <Star size={16} fill="currentColor" />
                                    <Star size={16} fill="currentColor" />
                                    <Star size={16} fill="currentColor" />
                                    <Star size={16} fill="currentColor" />
                                    <Star size={16} fill="currentColor" />
                                </div>

                                <p className="text-sm text-zinc-500 mt-1">
                                    Used by 50,000+ fashion creators
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    {/* RIGHT IMAGE */}
                    <motion.div
                        initial={skipMotion ? false : { opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: skipMotion ? 0 : 1 }}
                        className="relative"
                    >

                        {/* MAIN CARD */}
                        {/* <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-linear-to-br from-[#0d1117] to-[#111827] p-4 shadow-2xl"> */}
                        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-linear-to-br from-[#0d1117] to-[#111827] shadow-2xl">

                            <Image
                                src="/image_hero-section.jpg"
                                alt="Fashion AI"
                                width={800}
                                height={900}
                                draggable={false}
                                priority
                                className="rounded-[1.5rem] object-cover select-none pointer-events-none"
                            />

                            {/* FLOATING CARD 1 */}
                            <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-xl rounded-2xl px-4 py-3 shadow-xl">
                                <p className="text-sm font-semibold text-black">
                                    AI Suggestion
                                </p>

                                <p className="text-xs text-zinc-500">
                                    Old Money Aesthetic
                                </p>
                            </div>

                            {/* FLOATING CARD 2 */}
                            <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-xl rounded-2xl px-4 py-3 shadow-xl">
                                <p className="text-sm font-semibold text-black">
                                    Perfect Match
                                </p>

                                <p className="text-xs text-zinc-500">
                                    Confidence: 98%
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}