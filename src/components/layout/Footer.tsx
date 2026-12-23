"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import FillButton from "@/components/ui/FillButton";
import { site } from "@/content/site";

export default function Footer() {
  const [currentYear, setCurrentYear] = useState(2026);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setCurrentYear(new Date().getFullYear());
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <footer className="border-t border-line px-6 py-16 md:px-10 md:py-20">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid gap-12 md:grid-cols-[1fr_1fr_1fr_2fr]">
          <nav aria-label="Work">
            <p className="mb-5 text-sm font-medium text-mist">Work</p>
            <div className="flex flex-col items-start gap-3">
              {site.cases.map((item) => (
                <Link key={item.title} href="/#work" className="text-sm hover:text-mist">
                  {item.title}
                </Link>
              ))}
            </div>
          </nav>

          <nav aria-label="Services">
            <p className="mb-5 text-sm font-medium text-mist">Services</p>
            <div className="flex flex-col items-start gap-3">
              {site.services.map((item) => (
                <Link key={item.id} href="/#services" className="text-sm hover:text-mist">
                  {item.title}
                </Link>
              ))}
            </div>
          </nav>

          <nav aria-label="About">
            <p className="mb-5 text-sm font-medium text-mist">About</p>
            <div className="flex flex-col items-start gap-3">
              {site.nav.map((item) => (
                <Link key={item.href} href={item.href} className="text-sm hover:text-mist">
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>

          <div className="md:text-right">
            <a
              href={`mailto:${site.email}`}
              className="text-3xl font-medium tracking-tight break-all md:text-5xl"
            >
              {site.email}
            </a>
            <div className="mt-8 flex flex-wrap gap-2 md:justify-end">
              {site.socials.map((social) => (
                <FillButton
                  key={social.label}
                  href={social.href}
                  className="bg-surface-2 text-paper"
                  fillClassName="bg-brand"
                  sizeClassName="rounded-full px-4 py-2"
                >
                  {social.label}
                </FillButton>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-line pt-6 text-sm text-mist">
          Copyright © {currentYear} Pixkad. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
