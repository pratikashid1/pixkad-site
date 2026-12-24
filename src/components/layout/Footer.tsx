"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";
import RollLink from "@/components/ui/RollLink";
import FooterContact from "@/components/layout/FooterContact";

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
                  <RollLink
                    key={item.title}
                    href="/#work"
                    className="text-sm"
                    style={{ "--roll-color": "#9e9e9e", "--roll-hover": "#f7f7f7" }}
                  >
                    {item.title}
                  </RollLink>
                ))}
              </div>
            </nav>

            <nav aria-label="Services">
              <p className="mb-5 text-sm font-medium text-paper md:text-base">Services</p>
              <div className="flex flex-col items-start gap-3">
                {site.services.slice(0, 5).map((item) => (
                  <RollLink
                    key={item.id}
                    href="/#services"
                    className="text-sm"
                    style={{ "--roll-color": "#9e9e9e", "--roll-hover": "#f7f7f7" }}
                  >
                    {item.title}
                  </RollLink>
                ))}
              </div>
            </nav>

            <nav aria-label="About us" className="col-span-2 md:col-span-1">
              <p className="mb-5 text-sm font-medium text-paper md:text-base">About us</p>
              <div className="flex flex-col items-start gap-3">
                {site.nav.map((item) => (
                  <RollLink
                    key={item.href}
                    href={item.href}
                    className="text-sm"
                    style={{ "--roll-color": "#9e9e9e", "--roll-hover": "#f7f7f7" }}
                  >
                    {item.label}
                  </RollLink>
                ))}
              </div>
            </nav>
          </div>

          <div className="order-first w-full md:order-none">
            <FooterContact />
          </div>
        </div>

        <div className="mt-12 border-t border-line pt-6 text-sm text-mist md:mt-16">
          Copyright © {currentYear} {site.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
