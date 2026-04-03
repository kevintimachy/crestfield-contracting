"use client";

import { motion } from "framer-motion";
import { services } from "@/data/services";

const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, delay: i * 0.08 },
    }),
};

export default function Services() {
    return (
        <section id="services" className="bg-limestone py-24 lg:py-32">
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
                            {"What We Do"}
                        </span>
                    </div>
                    <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
                        <h2 className="font-display text-4xl sm:text-5xl text-ironwood font-bold max-w-lg leading-tight">
                            {"Every Project. "}
                            <span className="text-stone">{"Every Trade."}</span>
                        </h2>
                        <p className="text-stone text-base max-w-sm leading-relaxed">
                            {"From single-room refreshes to full commercial builds — Crestfield has the crew and the experience to deliver."}
                        </p>
                    </div>
                </motion.div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-sand">
                    {services.map((service, i) => (
                        <motion.div
                            key={service.title}
                            custom={i}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={cardVariants}
                            className="bg-limestone p-8 group hover:bg-sand transition-colors duration-300 cursor-default"
                        >
                            {/* Icon */}
                            <div className="w-12 h-12 bg-sand group-hover:bg-limestone border border-sand group-hover:border-amber transition-all duration-300 flex items-center justify-center mb-6">
                                <service.icon
                                    size={22}
                                    className="text-stone group-hover:text-amber transition-colors duration-300"
                                />
                            </div>

                            {/* Title */}
                            <h3 className="font-display text-xl text-ironwood font-bold mb-3">
                                {service.title}
                            </h3>

                            {/* Description */}
                            <p className="text-stone text-sm leading-relaxed mb-6">
                                {service.description}
                            </p>

                            {/* Features */}
                            <ul className="flex flex-col gap-2">
                                {service.features.map((feature) => (
                                    <li
                                        key={feature}
                                        className="flex items-center gap-2.5 text-sm text-stone-light"
                                    >
                                        <div className="w-1 h-1 bg-amber flex-shrink-0" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            {/* Bottom accent */}
                            <div className="mt-8 h-px w-0 bg-amber group-hover:w-full transition-all duration-500" />
                        </motion.div>
                    ))}
                </div>

                {/* Bottom CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mt-16 text-center"
                >
                    <p className="text-stone text-sm mb-4">
                        {"Not sure which service you need? Let's talk it through."}
                    </p>
                    <button
                        onClick={() => {
                            const el = document.querySelector("#contact");
                            if (el) el.scrollIntoView({ behavior: "smooth" });
                        }}
                        className="inline-flex items-center gap-2 bg-ironwood hover:bg-timber text-limestone text-sm font-semibold px-8 py-4 transition-all duration-200 hover:scale-105 active:scale-95"
                    >
                        {"Book a Free Consultation"}
                    </button>
                </motion.div>

            </div>
        </section>
    );
}