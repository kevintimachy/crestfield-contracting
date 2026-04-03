"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { testimonials } from "@/data/testimonials";

export default function Testimonials() {
    return (
        <section id="testimonials" className="bg-sand py-24 lg:py-32">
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
                            {"Client Stories"}
                        </span>
                    </div>
                    <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
                        <h2 className="font-display text-4xl sm:text-5xl text-ironwood font-bold max-w-lg leading-tight">
                            {"Trusted by "}
                            <span className="text-stone">{"Toronto Homeowners."}</span>
                        </h2>
                        <p className="text-stone text-base max-w-sm leading-relaxed">
                            {"Don't take our word for it — here's what our clients have to say about working with Crestfield."}
                        </p>
                    </div>
                </motion.div>

                {/* Testimonials Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-stone-light/20">
                    {testimonials.map((t, i) => (
                        <motion.div
                            key={t.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            className="bg-sand hover:bg-limestone transition-colors duration-300 p-8 lg:p-10 flex flex-col group"
                        >
                            {/* Quote icon */}
                            <div className="mb-6">
                                <Quote
                                    size={32}
                                    className="text-amber opacity-60"
                                    strokeWidth={1.5}
                                />
                            </div>

                            {/* Stars */}
                            <div className="flex gap-1 mb-6">
                                {Array.from({ length: t.rating }).map((_, i) => (
                                    <Star
                                        key={i}
                                        size={14}
                                        className="text-amber fill-amber"
                                    />
                                ))}
                            </div>

                            {/* Quote */}
                            <blockquote className="font-display text-lg text-ironwood leading-relaxed mb-8 flex-1">
                                {`"${t.quote}"`}
                            </blockquote>

                            {/* Divider */}
                            <div className="h-px w-full bg-stone-light/40 group-hover:bg-amber/30 transition-colors duration-300 mb-6" />

                            {/* Client info */}
                            <div className="flex items-start justify-between gap-4">
                                <div>
                                    <p className="text-ironwood font-semibold text-sm">
                                        {t.name}
                                    </p>
                                    <p className="text-stone text-xs mt-0.5">
                                        {t.location}
                                    </p>
                                </div>
                                <span className="text-xs text-amber border border-amber/30 px-2.5 py-1 whitespace-nowrap flex-shrink-0">
                                    {t.project}
                                </span>
                            </div>

                        </motion.div>
                    ))}
                </div>

                {/* Bottom trust bar */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="mt-px bg-ironwood px-8 lg:px-12 py-8 flex flex-col sm:flex-row items-center justify-between gap-6"
                >
                    <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-12">
                        {[
                            { number: "500+", label: "Projects completed" },
                            { number: "98%", label: "Client satisfaction" },
                            { number: "15+", label: "Years in Toronto" },
                        ].map((stat) => (
                            <div key={stat.label} className="text-center sm:text-left">
                                <p className="font-display text-2xl text-amber font-bold leading-none">
                                    {stat.number}
                                </p>
                                <p className="text-stone-light text-xs mt-1 tracking-wide">
                                    {stat.label}
                                </p>
                            </div>
                        ))}
                    </div>
                    <div className="h-px w-full sm:h-10 sm:w-px bg-stone/20" />
                    <button
                        onClick={() => {
                            const el = document.querySelector("#contact");
                            if (el) el.scrollIntoView({ behavior: "smooth" });
                        }}
                        className="flex-shrink-0 bg-amber hover:bg-amber/90 text-ironwood font-semibold px-8 py-4 text-sm transition-all duration-200 hover:scale-105 active:scale-95"
                    >
                        {"Join Our Happy Clients"}
                    </button>
                </motion.div>

            </div>
        </section>
    );
}