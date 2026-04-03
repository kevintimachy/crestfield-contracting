"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, CheckCircle2, Loader2 } from "lucide-react";
import { serviceOptions } from "@/data/contact";
import { company } from "@/data/company";


type FormState = "idle" | "loading" | "success";

type FormData = {
    name: string;
    email: string;
    phone: string;
    service: string;
    message: string;
};

export default function Contact() {
    const [formState, setFormState] = useState<FormState>("idle");
    const [formData, setFormData] = useState<FormData>({
        name: "",
        email: "",
        phone: "",
        service: "",
        message: "",
    });

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setFormState("loading");
        setTimeout(() => {
            setFormState("success");
        }, 1800);
    };

    return (
        <section id="contact" className="bg-ironwood py-24 lg:py-32">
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
                            {"Get In Touch"}
                        </span>
                    </div>
                    <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
                        <h2 className="font-display text-4xl sm:text-5xl text-limestone font-bold max-w-lg leading-tight">
                            {"Let's Build "}
                            <span className="text-amber">{"Something Great."}</span>
                        </h2>
                        <p className="text-stone-light text-base max-w-sm leading-relaxed">
                            {"Tell us about your project and we'll get back to you within one business day with a free consultation."}
                        </p>
                    </div>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-timber">

                    {/* Contact Details */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="bg-ironwood p-8 lg:p-10 flex flex-col gap-8"
                    >
                        <div>
                            <h3 className="font-display text-xl text-limestone font-bold mb-6">
                                {"Contact Info"}
                            </h3>
                            <div className="flex flex-col gap-6">
                                {[
                                    { icon: Phone, label: "Phone", value: company.phone, href: company.phoneHref },
                                    { icon: Mail, label: "Email", value: company.email, href: company.emailHref },
                                    { icon: MapPin, label: "Location", value: company.address, href: "#" },
                                    { icon: Clock, label: "Hours", value: company.hours, href: "#" },
                                ].map((item) => (
                                    <a key={item.label} href={item.href} className="flex items-start gap-4 group">
                                        <div className="w-9 h-9 border border-timber flex items-center justify-center flex-shrink-0 mt-0.5">
                                            <item.icon size={15} className="text-amber" />
                                        </div>
                                        <div>
                                            <p className="text-stone text-xs tracking-wide uppercase mb-1">
                                                {item.label}
                                            </p>
                                            <p className="text-limestone text-sm group-hover:text-amber transition-colors duration-200">
                                                {item.value}
                                            </p>
                                        </div>
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Divider */}
                        <div className="h-px bg-timber" />

                        {/* Promise */}
                        <div>
                            <p className="text-stone text-xs tracking-[0.2em] uppercase mb-3">
                                {"Our Promise"}
                            </p>
                            {[
                                "Free consultation — no obligation",
                                "Response within one business day",
                                "Detailed written quote provided",
                                "Licensed & insured on every job",
                            ].map((item) => (
                                <div key={item} className="flex items-center gap-2.5 mb-3">
                                    <div className="w-1 h-1 bg-amber flex-shrink-0" />
                                    <p className="text-stone-light text-sm">{item}</p>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Form */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="bg-timber lg:col-span-2 p-8 lg:p-10"
                    >
                        {formState === "success" ? (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.4 }}
                                className="h-full flex flex-col items-center justify-center text-center py-16 gap-6"
                            >
                                <div className="w-16 h-16 bg-amber/10 border border-amber/30 flex items-center justify-center">
                                    <CheckCircle2 size={32} className="text-amber" />
                                </div>
                                <div>
                                    <h3 className="font-display text-2xl text-limestone font-bold mb-2">
                                        {"We've got your request!"}
                                    </h3>
                                    <p className="text-stone-light text-sm max-w-sm leading-relaxed">
                                        {"Thanks for reaching out. A member of the Crestfield team will be in touch within one business day."}
                                    </p>
                                </div>
                                <button
                                    onClick={() => {
                                        setFormState("idle");
                                        setFormData({
                                            name: "",
                                            email: "",
                                            phone: "",
                                            service: "",
                                            message: "",
                                        });
                                    }}
                                    className="text-amber text-sm hover:text-amber/80 transition-colors underline underline-offset-4"
                                >
                                    {"Submit another request"}
                                </button>
                            </motion.div>
                        ) : (
                            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                                <h3 className="font-display text-xl text-limestone font-bold mb-2">
                                    {"Request a Free Quote"}
                                </h3>

                                {/* Name + Email */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <div className="flex flex-col gap-2">
                                        <label className="text-stone text-xs tracking-wide uppercase">
                                            {"Full Name"}
                                        </label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            placeholder="Jane Smith"
                                            className="bg-ironwood border border-stone/30 focus:border-amber text-limestone placeholder:text-stone/50 text-sm px-4 py-3 outline-none transition-colors duration-200"
                                        />
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <label className="text-stone text-xs tracking-wide uppercase">
                                            {"Email Address"}
                                        </label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            placeholder="jane@email.com"
                                            className="bg-ironwood border border-stone/30 focus:border-amber text-limestone placeholder:text-stone/50 text-sm px-4 py-3 outline-none transition-colors duration-200"
                                        />
                                    </div>
                                </div>

                                {/* Phone + Service */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <div className="flex flex-col gap-2">
                                        <label className="text-stone text-xs tracking-wide uppercase">
                                            {"Phone Number"}
                                        </label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            placeholder="(416) 000-0000"
                                            className="bg-ironwood border border-stone/30 focus:border-amber text-limestone placeholder:text-stone/50 text-sm px-4 py-3 outline-none transition-colors duration-200"
                                        />
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <label className="text-stone text-xs tracking-wide uppercase">
                                            {"Service Needed"}
                                        </label>
                                        <select
                                            name="service"
                                            value={formData.service}
                                            onChange={handleChange}
                                            required
                                            className="bg-ironwood border border-stone/30 focus:border-amber text-limestone text-sm px-4 py-3 outline-none transition-colors duration-200 appearance-none cursor-pointer"
                                        >
                                            <option value="" disabled>
                                                {"Select a service..."}
                                            </option>
                                            {serviceOptions.map((opt) => (
                                                <option key={opt.value} value={opt.value}>
                                                    {opt.label}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                {/* Message */}
                                <div className="flex flex-col gap-2">
                                    <label className="text-stone text-xs tracking-wide uppercase">
                                        {"Tell Us About Your Project"}
                                    </label>
                                    <textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        rows={5}
                                        placeholder="Describe your project, timeline, and any specific requirements..."
                                        className="bg-ironwood border border-stone/30 focus:border-amber text-limestone placeholder:text-stone/50 text-sm px-4 py-3 outline-none transition-colors duration-200 resize-none"
                                    />
                                </div>

                                {/* Submit */}
                                <button
                                    type="submit"
                                    disabled={formState === "loading"}
                                    className="flex items-center justify-center gap-2 bg-amber hover:bg-amber/90 disabled:opacity-70 text-ironwood font-semibold px-8 py-4 text-sm transition-all duration-200 hover:scale-105 active:scale-95 disabled:hover:scale-100 mt-2"
                                >
                                    {formState === "loading" ? (
                                        <>
                                            <Loader2 size={16} className="animate-spin" />
                                            {"Sending..."}
                                        </>
                                    ) : (
                                        <span>{"Send My Request"}</span>
                                    )}
                                </button>

                                <p className="text-stone/60 text-xs text-center">
                                    {"By submitting you agree to be contacted by Crestfield Contracting regarding your project."}
                                </p>
                            </form>
                        )}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}