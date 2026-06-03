"use client";
import { motion } from "framer-motion";

export default function BottomSection() {
    return (
        <section className="relative py-24 px-6 bg-[#f7f5f2] dark:bg-black overflow-hidden">
            {/* background glow */}
            <div className="absolute inset-0 opacity-30 bg-[radial-gradient(#00000015_1px,transparent_1px)] bg-position-[20px_20px] dark:bg-[radial-gradient(#ffffff10_1px,transparent_1px)]" />

            <div className="relative max-w-5xl mx-auto text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-4xl sm:text-5xl font-black text-black dark:text-white"
                >
                    Digitize Your Closet
                </motion.h2>

                <p className="mt-6 text-zinc-600 dark:text-zinc-400">
                    Automatically remove backgrounds and categorize your items in seconds.
                </p>

                {/* <div className="mt-10 flex justify-center gap-4">
                    <button className="px-7 py-4 rounded-full bg-black text-white hover:scale-105 duration-300">
                        Get Started
                    </button>

                    <button className="px-7 py-4 rounded-full border border-black/20 dark:border-white/10 hover:scale-105 duration-300">
                        Learn More
                    </button>
                </div> */}
            </div>
        </section>
    );
}