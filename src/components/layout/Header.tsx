"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";

export default function Header() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const previousPathname = useRef(pathname);
  const [expanded, setExpanded] = useState(false);
  const [light, setLight] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (previousPathname.current === pathname) return;
    previousPathname.current = pathname;
    const frame = window.requestAnimationFrame(() => {
      setExpanded(false);
      setMenuOpen(false);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [pathname]);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const updateTheme = () => {
      const headerBox = header.getBoundingClientRect();
      const overlapsLight = Array.from(
        document.querySelectorAll<HTMLElement>('[data-theme="light"]'),
      ).some((element) => {
        const box = element.getBoundingClientRect();
        return (
          box.width > 0 &&
          box.height > 0 &&
          box.left < headerBox.right &&
          box.right > headerBox.left &&
          box.top < headerBox.bottom &&
          box.bottom > headerBox.top
        );
      });

      setLight(overlapsLight);
    };

    const observer = new IntersectionObserver(updateTheme, {
      root: null,
      rootMargin: "-16px 0px -16px 0px",
      threshold: [0, 0.01, 0.1, 0.5, 1],
    });

    const themeElements = document.querySelectorAll<HTMLElement>(
      '[data-theme="light"]',
    );
    themeElements.forEach((element) => observer.observe(element));

    updateTheme();
    window.addEventListener("scroll", updateTheme, { passive: true });
    window.addEventListener("resize", updateTheme);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateTheme);
      window.removeEventListener("resize", updateTheme);
    };
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.dispatchEvent(new CustomEvent("pixkad:lenis-stop"));

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.dispatchEvent(new CustomEvent("pixkad:lenis-start"));
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header
        ref={headerRef}
        className="fixed top-4 left-1/2 z-50 -translate-x-1/2"
        onMouseEnter={() => setExpanded(true)}
        onMouseLeave={() => setExpanded(false)}
        onFocus={() => setExpanded(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setExpanded(false);
          }
        }}
      >
        <nav
          aria-label="Primary navigation"
          className={`flex h-[52px] items-center rounded-2xl p-1.5 transition-[width,background-color,color] duration-400 ${
            light
              ? "bg-paper-2 text-ink"
              : "bg-[#181818] text-paper"
          } w-[318px] ${expanded ? "md:w-[620px]" : "md:w-[318px]"}`}
          style={{ transitionDuration: "400ms" }}
        >
          <Link
            href="/"
            className="flex h-10 shrink-0 items-center px-4 text-xl font-semibold tracking-tight"
            aria-label="Pixkad home"
          >
            Pixkad
          </Link>

          <div className="hidden min-w-0 flex-1 items-center justify-center md:flex">
            {site.nav.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                className={`px-2.5 text-sm font-medium transition-opacity duration-300 ${
                  expanded ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
                }`}
                style={{
                  transitionDelay: expanded ? `${100 + index * 70}ms` : "0ms",
                }}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <Link
            href={site.bookingUrl}
            className={`hidden h-10 shrink-0 items-center rounded-xl bg-surface-2 px-4 text-sm font-medium transition-[opacity,width,padding] duration-300 md:flex ${
              expanded ? "pointer-events-none w-0 px-0 opacity-0" : "w-auto opacity-100"
            } ${light ? "bg-[#dfdfdf] text-ink" : "text-paper"}`}
          >
            Book a call
          </Link>

          <Link
            href="/contact"
            className="ml-auto hidden h-10 shrink-0 items-center rounded-xl bg-brand px-4 text-sm font-medium text-paper md:flex"
          >
            Contact
          </Link>

          <button
            type="button"
            className="ml-auto flex h-10 w-10 shrink-0 items-center justify-center rounded-xl md:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </header>

      {menuOpen && (
        <div
          className={`fixed inset-0 z-40 flex flex-col px-6 pt-28 pb-8 md:hidden ${
            light ? "bg-paper-2 text-ink" : "bg-ink text-paper"
          }`}
        >
          <nav aria-label="Mobile navigation" className="flex flex-1 flex-col">
            {site.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="border-b border-line py-5 text-4xl font-medium leading-none"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Link
            href={site.bookingUrl}
            onClick={closeMenu}
            className="mb-3 flex h-14 items-center justify-center rounded-2xl bg-surface-2 text-center"
          >
            Book a call
          </Link>
          <Link
            href="/contact"
            onClick={closeMenu}
            className="flex h-14 items-center justify-center rounded-2xl bg-brand text-paper"
          >
            Contact
          </Link>
        </div>
      )}
    </>
  );
}
