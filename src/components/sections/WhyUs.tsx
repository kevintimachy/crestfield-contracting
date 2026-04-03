"use client";

import { motion } from "framer-motion";
import { whyUsItems } from "@/data/whyUs";

export default function WhyUs() {
    return (
        <section id="why-us" className="bg-sand py-24 lg:py-32">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mb-16"
                >
                    <div className="flex items-center gap-3 mb-4">
                        <div className="h-px w-8 bg-amber" />
                        <span className="text-amber text-xs tracking-[0.3em] uppercase font-medium">
                            {"Why Crestfield"}
                        </span>
                    </div>
                    <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
                        <h2 className="font-display text-4xl sm:text-5xl text-ironwood font-bold max-w-lg leading-tight">
                            {"The Standard "}
                            <span className="text-stone">{"Others Aim For."}</span>
                        </h2>
                        <p className="text-stone text-base max-w-sm leading-relaxed">
                            {"We built our reputation one project at a time. Here's what sets Crestfield apart from every other contractor in the GTA."}
                        </p>
                    </div>
                </motion.div>

                {/* Items Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-stone-light/30">
                    {whyUsItems.map((item, i) => (
                        <motion.div
                            key={item.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            className="bg-sand hover:bg-limestone transition-colors duration-300 p-10 group"
                        >
                            <div className="flex items-start gap-6">

                                {/* Stat + Icon */}
                                <div className="flex flex-col items-center gap-2 flex-shrink-0">
                                    <span className="font-display text-4xl font-bold text-amber leading-none">
                                        {item.stat}
                                    </span>
                                    <div className="w-10 h-10 border border-stone-light/50 group-hover:border-amber flex items-center justify-center transition-colors duration-300">
                                        <item.icon
                                            size={18}
                                            className="text-stone group-hover:text-amber transition-colors duration-300"
                                        />
                                    </div>
                                </div>

                                {/* Divider */}
                                <div className="w-px self-stretch bg-stone-light/40 group-hover:bg-amber/30 transition-colors duration-300" />

                                {/* Text */}
                                <div className="flex flex-col gap-2">
                                    <h3 className="font-display text-xl text-ironwood font-bold">
                                        {item.title}
                                    </h3>
                                    <p className="text-stone text-sm leading-relaxed">
                                        {item.description}
                                    </p>
                                </div>

                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom Banner */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="mt-px bg-ironwood p-10 flex flex-col lg:flex-row items-center justify-between gap-6"
                >
                    <div>
                        <p className="font-display text-2xl text-limestone font-bold mb-1">
                            {"Ready to start your project?"}
                        </p>
                        <p className="text-stone-light text-sm">
                            {"Free consultations. No pressure. Just honest advice from people who know the trade."}
                        </p>
                    </div>
                    <button
                        onClick={() => {
                            const el = document.querySelector("#contact");
                            if (el) el.scrollIntoView({ behavior: "smooth" });
                        }}
                        className="flex-shrink-0 bg-amber hover:bg-amber/90 text-ironwood font-semibold px-8 py-4 text-sm transition-all duration-200 hover:scale-105 active:scale-95 whitespace-nowrap"
                    >
                        {"Get a Free Quote"}
                    </button>
                </motion.div>

            </div>
        </section>
    );
}