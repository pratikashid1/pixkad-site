"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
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
    <footer className="relative z-10 border-t border-line px-5 py-12 md:px-10 md:py-20">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1.15fr)_minmax(280px,0.85fr)] md:items-start md:gap-16">
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-3">
            <nav aria-label="Cases">
              <p className="mb-5 text-sm font-medium text-paper md:text-base">Cases</p>
              <div className="flex flex-col items-start gap-3">
                {site.cases.slice(0, 5).map((item) => (
                  <Link
                    key={item.title}
                    href="/#work"
                    className="text-sm text-mist transition-colors hover:text-paper"
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            </nav>

            <nav aria-label="Services">
              <p className="mb-5 text-sm font-medium text-paper md:text-base">Services</p>
              <div className="flex flex-col items-start gap-3">
                {site.services.slice(0, 5).map((item) => (
                  <Link
                    key={item.id}
                    href="/#services"
                    className="text-sm text-mist transition-colors hover:text-paper"
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            </nav>

            <nav aria-label="About us" className="col-span-2 md:col-span-1">
              <p className="mb-5 text-sm font-medium text-paper md:text-base">About us</p>
              <div className="flex flex-col items-start gap-3">
                {site.nav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="text-sm text-mist transition-colors hover:text-paper"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </nav>
          </div>

          <div className="order-first md:order-none md:text-right">
            <a
              href={`mailto:${site.email}`}
              className="block text-[clamp(1.55rem,7vw,2.25rem)] font-medium leading-tight tracking-tight break-all md:text-[clamp(2.25rem,4vw,3.75rem)]"
            >
              {site.email}
            </a>

            <div className="mt-7 flex items-center gap-2 md:justify-end">
              {site.socials.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold text-paper transition-colors hover:bg-surface-2"
                >
                  {social.label === "Instagram" && (
                    <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none">
                      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="2" />
                      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
                      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                    </svg>
                  )}
                  {social.label === "LinkedIn" && <span className="text-lg font-bold">in</span>}
                  {social.label === "Behance" && <span className="text-base font-bold">Be</span>}
                  {social.label === "X" && <span className="text-lg font-medium">X</span>}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-line pt-6 text-sm text-mist md:mt-16">
          Copyright © {currentYear} {site.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
