"use client";

import type { MouseEvent } from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { company } from "@/data/company";
import { navLinks } from "@/data/nav";
import { services } from "@/data/services";

type FooterProps = {
  currentYear?: number;
};


const contactItems = [
  { icon: Phone, value: company.phone, href: company.phoneHref },
  { icon: Mail, value: company.email, href: company.emailHref },
  { icon: MapPin, value: company.address },
  { icon: Clock, value: company.hours },
];

export default function Footer({ currentYear = new Date().getFullYear() }: FooterProps) {
  const handleScroll = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith("#")) {
      return;
    }

    event.preventDefault();

    if (href === "#") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="border-t border-timber bg-ironwood">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 py-16 sm:px-6 lg:grid-cols-4 lg:px-8 lg:py-20">
        <div className="lg:col-span-1">
          <a
            href="#"
            onClick={(event) => handleScroll(event, "#")}
            className="mb-6 flex items-center gap-3"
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

          <p className="mb-6 text-sm leading-relaxed text-stone">{company.tagline}</p>

          <div className="flex flex-col gap-3">
            {company.social.map((socialLink) => (
              <a
                key={socialLink.label}
                href={socialLink.href}
                className="group flex items-center gap-3"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center border border-timber transition-colors duration-200 group-hover:border-amber">
                  <socialLink.icon
                    size={14}
                    className="text-stone transition-colors duration-200 group-hover:text-amber"
                  />
                </div>
                <span className="text-sm text-stone transition-colors duration-200 group-hover:text-amber">
                  {socialLink.label}
                </span>
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="mb-6 text-xs font-medium tracking-[0.2em] text-limestone uppercase">
            Quick Links
          </h4>
          <ul className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={(event) => handleScroll(event, link.href)}
                  className="group flex items-center gap-2 text-sm text-stone transition-colors duration-200 hover:text-amber"
                >
                  <span className="h-px w-0 bg-amber transition-all duration-200 group-hover:w-4" />
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-6 text-xs font-medium tracking-[0.2em] text-limestone uppercase">
            Services
          </h4>
          <ul className="flex flex-col gap-3">
            {services.map((service) => (
              <li key={service.title}>
                <a
                  href="#services"
                  onClick={(event) => handleScroll(event, "#services")}
                  className="group flex items-center gap-2 text-sm text-stone transition-colors duration-200 hover:text-amber"
                >
                  <span className="h-px w-0 bg-amber transition-all duration-200 group-hover:w-4" />
                  {service.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-6 text-xs font-medium tracking-[0.2em] text-limestone uppercase">
            Contact
          </h4>
          <div className="flex flex-col gap-4">
            {contactItems.map((item) => {
              const content = (
                <>
                  <item.icon size={14} className="mt-0.5 shrink-0 text-amber" />
                  <span className="text-sm leading-snug text-stone transition-colors duration-200 group-hover:text-limestone">
                    {item.value}
                  </span>
                </>
              );

              return item.href ? (
                <a key={item.value} href={item.href} className="group flex items-start gap-3">
                  {content}
                </a>
              ) : (
                <div key={item.value} className="group flex items-start gap-3">
                  {content}
                </div>
              );
            })}
          </div>

          <a
            href="#contact"
            onClick={(event) => handleScroll(event, "#contact")}
            className="mt-8 inline-block bg-amber px-6 py-3 text-xs font-semibold text-ironwood transition-all duration-200 hover:scale-105 hover:bg-amber/90 active:scale-95"
          >
            Get a Free Quote
          </a>
        </div>
      </div>

      <div className="border-t border-timber">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <p className="text-xs text-stone">
            {`© ${currentYear} ${company.nameFull}. All rights reserved.`}
          </p>
          <div className="flex items-center gap-6">
            {["Privacy Policy", "Terms of Service"].map((item) => (
              <a
                key={item}
                href="#"
                onClick={(event) => handleScroll(event, "#")}
                className="text-xs text-stone transition-colors duration-200 hover:text-amber"
              >
                {item}
              </a>
            ))}
          </div>
          <p className="text-xs text-stone/40">{company.addressFull}</p>
        </div>
      </div>
    </footer>
  );
}
