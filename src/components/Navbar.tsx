"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { company } from "@/data/company";
import { navLinks } from "@/data/nav";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const scrollToSection = (href: string) => {
    if (href === "#") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleLinkClick = (href: string) => {
    setIsOpen(false);

    window.setTimeout(() => {
      scrollToSection(href);
    }, 300);
  };

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-ironwood/95 shadow-lg backdrop-blur-sm" : "bg-ironwood"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between lg:h-20">
            <a
              href="#"
              className="group flex items-center gap-3"
              onClick={(event) => {
                event.preventDefault();
                setIsOpen(false);
                scrollToSection("#");
              }}
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center bg-amber">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M2 8L9 2L16 8V16H11V11H7V16H2V8Z"
                    stroke="#1C1712"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="font-display text-lg leading-none font-bold tracking-wide text-limestone">
                  {company.name}
                </span>
                <span className="mt-0.5 text-[10px] leading-none tracking-[0.2em] text-stone uppercase">
                  Contracting
                </span>
              </div>
            </a>

            <nav className="hidden items-center gap-8 lg:flex">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(event) => {
                    event.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className="group relative text-sm tracking-wide text-stone-light transition-colors duration-200 hover:text-amber"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-amber transition-all duration-200 group-hover:w-full" />
                </a>
              ))}
            </nav>

            <div className="hidden items-center gap-4 lg:flex">
              <a
                href={company.phoneHref}
                className="text-sm text-stone-light transition-colors duration-200 hover:text-amber"
              >
                {company.phone}
              </a>
              <a
                href="#contact"
                onClick={(event) => {
                  event.preventDefault();
                  handleLinkClick("#contact");
                }}
                className="bg-amber px-5 py-2.5 text-sm font-semibold text-ironwood transition-all duration-200 hover:scale-105 hover:bg-amber/90 active:scale-95"
              >
                Get a Quote
              </a>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen((open) => !open)}
              className="p-2 text-limestone transition-colors duration-200 hover:text-amber lg:hidden"
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              aria-label={isOpen ? "Close menu" : "Open menu"}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {isOpen ? (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-ironwood/60 backdrop-blur-sm lg:hidden"
              onClick={() => setIsOpen(false)}
            />

            <motion.div
              id="mobile-menu"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 z-50 flex w-[280px] flex-col bg-ironwood lg:hidden"
            >
              <div className="flex h-16 items-center justify-between border-b border-timber px-6">
                <span className="font-display text-lg font-bold text-limestone">Menu</span>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="p-1 text-stone-light transition-colors duration-200 hover:text-amber"
                  aria-label="Close menu"
                >
                  <X size={22} />
                </button>
              </div>

              <nav className="flex flex-1 flex-col gap-1 px-6 py-8">
                {navLinks.map((link, index) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.06 + 0.1 }}
                    onClick={(event) => {
                      event.preventDefault();
                      handleLinkClick(link.href);
                    }}
                    className="border-b border-timber/50 px-4 py-3.5 text-base tracking-wide text-stone-light transition-all duration-200 hover:bg-timber hover:text-amber"
                  >
                    {link.label}
                  </motion.a>
                ))}
              </nav>

              <div className="flex flex-col gap-3 px-6 pb-10">
                <a
                  href={company.phoneHref}
                  className="border border-timber py-3 text-center text-sm text-stone-light transition-colors duration-200 hover:border-amber/50"
                >
                  {company.phone}
                </a>
                <a
                  href="#contact"
                  onClick={(event) => {
                    event.preventDefault();
                    handleLinkClick("#contact");
                  }}
                  className="bg-amber py-3.5 text-center text-sm font-semibold text-ironwood transition-all duration-200 hover:bg-amber/90"
                >
                  Get a Quote
                </a>
              </div>
            </motion.div>
          </>
        ) : null}
      </AnimatePresence>
    </>
  );
}
