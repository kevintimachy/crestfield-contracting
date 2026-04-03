"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { MapPin, Clock } from "lucide-react";
import { projects } from "@/data/projects";

const featured = projects.slice(0, 3);

export default function Projects() {
    return (
        <section id="projects" className="bg-limestone py-24 lg:py-32">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mb-12"
                >
                    <div className="flex items-center gap-3 mb-4">
                        <div className="h-px w-8 bg-amber" />
                        <span className="text-amber text-xs tracking-[0.3em] uppercase font-medium">
                            {"Our Work"}
                        </span>
                    </div>
                    <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
                        <h2 className="font-display text-4xl sm:text-5xl text-ironwood font-bold max-w-lg leading-tight">
                            {"Projects We're "}
                            <span className="text-stone">{"Proud Of."}</span>
                        </h2>
                        <p className="text-stone text-base max-w-sm leading-relaxed">
                            {"A handful of recent projects from across Toronto and the GTA."}
                        </p>
                    </div>
                </motion.div>

                {/* Featured Project — large */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="relative w-full h-[520px] overflow-hidden group mb-px"
                >
                    <Image
                        src={featured[0].image}
                        alt={featured[0].title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="100vw"
                    />

                    {/* Gradient overlay — dark at bottom, clear at top */}
                    <div className="absolute inset-0 bg-gradient-to-t from-ironwood/95 via-ironwood/40 to-transparent" />

                    {/* Content overlay */}
                    <div className="absolute inset-0 flex flex-col justify-end p-8 lg:p-12">

                        {/* Category pill */}
                        <div className="mb-4">
                            <span className="bg-amber text-ironwood text-xs font-semibold tracking-widest uppercase px-3 py-1.5">
                                {featured[0].category}
                            </span>
                        </div>

                        {/* Title */}
                        <h3 className="font-display text-3xl lg:text-4xl text-white font-bold mb-3 drop-shadow-sm">
                            {featured[0].title}
                        </h3>

                        {/* Description */}
                        <p className="text-white/80 text-sm max-w-lg leading-relaxed mb-5">
                            {featured[0].description}
                        </p>

                        {/* Meta + Tags row */}
                        <div className="flex flex-wrap items-center gap-4">
                            <div className="flex items-center gap-1.5 text-xs text-white/70">
                                <MapPin size={12} className="text-amber" />
                                {featured[0].location}
                            </div>
                            <div className="flex items-center gap-1.5 text-xs text-white/70">
                                <Clock size={12} className="text-amber" />
                                {featured[0].duration}
                            </div>
                            <div className="hidden sm:flex gap-2">
                                {featured[0].tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="text-xs text-white/60 border border-white/20 px-2.5 py-1"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Amber left accent */}
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-amber" />
                </motion.div>

                {/* Two smaller projects */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-px">
                    {featured.slice(1).map((project, i) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            className="relative h-[360px] overflow-hidden group"
                        >
                            <Image
                                src={project.image}
                                alt={project.title}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                                sizes="50vw"
                            />

                            {/* Gradient overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-ironwood/95 via-ironwood/40 to-transparent" />

                            {/* Content */}
                            <div className="absolute inset-0 flex flex-col justify-end p-6 lg:p-8">

                                {/* Category pill */}
                                <div className="mb-3">
                                    <span className="bg-amber text-ironwood text-xs font-semibold tracking-widest uppercase px-3 py-1.5">
                                        {project.category}
                                    </span>
                                </div>

                                {/* Title */}
                                <h3 className="font-display text-2xl text-white font-bold mb-2 drop-shadow-sm">
                                    {project.title}
                                </h3>

                                {/* Description */}
                                <p className="text-white/80 text-xs leading-relaxed mb-4 line-clamp-2">
                                    {project.description}
                                </p>

                                {/* Meta */}
                                <div className="flex items-center gap-4 text-xs text-white/70">
                                    <div className="flex items-center gap-1.5">
                                        <MapPin size={11} className="text-amber" />
                                        {project.location}
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <Clock size={11} className="text-amber" />
                                        {project.duration}
                                    </div>
                                </div>
                            </div>

                            {/* Amber left accent */}
                            <div className="absolute left-0 top-0 bottom-0 w-1 bg-amber" />
                        </motion.div>
                    ))}
                </div>

                {/* Bottom CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-stone-light/30 pt-10"
                >
                    <p className="text-stone text-sm">
                        {"Every project is backed by our on-time and on-budget guarantee."}
                    </p>
                    <button
                        onClick={() => {
                            const el = document.querySelector("#contact");
                            if (el) el.scrollIntoView({ behavior: "smooth" });
                        }}
                        className="group flex items-center gap-2 bg-ironwood hover:bg-timber text-limestone text-sm font-semibold px-8 py-4 transition-all duration-200 hover:scale-105 active:scale-95"
                    >
                        {"Start Your Project"}
                    </button>
                </motion.div>

            </div>
        </section>
    );
}