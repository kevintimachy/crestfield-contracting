"use client";

import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Clock, Star } from "lucide-react";

const trustBadges = [
    { icon: ShieldCheck, label: "Licensed & Insured" },
    { icon: Clock, label: "15+ Years in Toronto" },
    { icon: Star, label: "500+ Projects Completed" },
];

export default function Hero() {
    const handleClick = (href: string) => {
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <section className="relative min-h-screen bg-ironwood flex items-center overflow-hidden">

            {/* Background texture pattern */}
            <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage: `repeating-linear-gradient(
            45deg,
            #F5EFE3 0px,
            #F5EFE3 1px,
            transparent 1px,
            transparent 60px
          ), repeating-linear-gradient(
            -45deg,
            #F5EFE3 0px,
            #F5EFE3 1px,
            transparent 1px,
            transparent 60px
          )`,
                }}
            />

            {/* Amber accent bar — left edge */}
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-amber" />

            {/* Content */}
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 lg:pt-32 lg:pb-24">
                <div className="max-w-3xl">

                    {/* Eyebrow */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="flex items-center gap-3 mb-6"
                    >
                        <div className="h-px w-8 bg-amber" />
                        <span className="text-amber text-xs tracking-[0.3em] uppercase font-medium">
                            {"Toronto's Trusted Contractor"}
                        </span>
                    </motion.div>

                    {/* Headline */}
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="font-display text-5xl sm:text-6xl lg:text-7xl text-limestone leading-[1.05] font-bold mb-6"
                    >
                        {"Built to Last."}
                        <br />
                        <span className="text-amber">{"Built in Toronto."}</span>
                    </motion.h1>

                    {/* Subtext */}
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-stone-light text-lg sm:text-xl leading-relaxed mb-10 max-w-xl"
                    >
                        {"Crestfield Contracting delivers premium renovations, custom builds, and commercial projects across the GTA. On time, on budget, guaranteed."}
                    </motion.p>

                    {/* CTAs */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="flex flex-col sm:flex-row gap-4 mb-16"
                    >
                        <button
                            onClick={() => handleClick("#contact")}
                            className="group flex items-center justify-center gap-2 bg-amber hover:bg-amber/90 text-ironwood font-semibold px-8 py-4 text-base transition-all duration-200 hover:scale-105 active:scale-95"
                        >
                            {"Get a Free Quote"}
                            <ArrowRight
                                size={18}
                                className="transition-transform duration-200 group-hover:translate-x-1"
                            />
                        </button>

                        <button
                            onClick={() => handleClick("#projects")}
                            className="flex items-center justify-center gap-2 border border-stone text-limestone hover:border-amber hover:text-amber px-8 py-4 text-base transition-all duration-200"
                        >
                            {"View Our Work"}
                        </button>
                    </motion.div>

                    {/* Trust Badges */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.5 }}
                        className="flex flex-col sm:flex-row gap-6 sm:gap-10"
                    >
                        {trustBadges.map((badge) => (
                            <div key={badge.label} className="flex items-center gap-2.5">
                                <badge.icon
                                    size={18}
                                    className="text-amber flex-shrink-0"
                                />
                                <span className="text-stone-light text-sm">
                                    {badge.label}
                                </span>
                            </div>
                        ))}
                    </motion.div>

                </div>



            </div>



        </section>
    );
}