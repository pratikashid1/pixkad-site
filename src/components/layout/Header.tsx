"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import FillButton from "@/components/ui/FillButton";
import RollLink from "@/components/ui/RollLink";
import { gsap, useGSAP } from "@/lib/gsap";

export default function Header() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const previousPathname = useRef(pathname);
  const menuRef = useRef<HTMLDivElement>(null);
  const [light, setLight] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useGSAP(
    () => {
      if (!menuOpen) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".mobile-menu-backdrop",
          { opacity: 0 },
          { opacity: 1, duration: 0.15, ease: "power3.out" },
        );
        gsap.fromTo(
          ".mobile-menu-panel",
          { opacity: 0, y: -12, scale: 0.98 },
          { opacity: 1, y: 0, scale: 1, duration: 0.2, ease: "power3.out" },
        );
      });

      return () => mm.revert();
    },
    { scope: menuRef, dependencies: [menuOpen] },
  );

  useEffect(() => {
    if (previousPathname.current === pathname) return;
    previousPathname.current = pathname;
    const frame = window.requestAnimationFrame(() => {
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
      >
        <nav
          aria-label="Primary navigation"
          className={`mx-auto flex h-16 w-[calc(100vw-32px)] max-w-[360px] items-center rounded-2xl border p-1.5 shadow-[0_4px_12px_rgba(0,0,0,0.12)] backdrop-blur-xl transition-colors duration-300 max-md:pointer-events-none max-md:border-0 max-md:bg-transparent max-md:shadow-none max-md:backdrop-blur-none md:h-[52px] md:w-[620px] md:max-w-none ${
            light
              ? "border-white/50 bg-paper-2/90 text-ink"
              : "border-line bg-[#181818]/95 text-paper"
          }`}
        >
          <Link
            href="/"
            className={`flex h-10 shrink-0 items-center px-3 max-md:pointer-events-auto max-md:h-11 max-md:w-11 max-md:justify-center max-md:rounded-xl max-md:border max-md:px-0 max-md:backdrop-blur-[12px] ${
              light
                ? "max-md:border-black/10 max-md:bg-[rgba(255,255,255,0.85)]"
                : "max-md:border-white/10 max-md:bg-[rgba(26,26,26,0.85)]"
            }`}
            aria-label="Pixkad home"
          >
            <Image
              src={light ? "/pixkad-logo-inverse.png" : "/pixkad-logo.png"}
              alt="Pixkad"
              width={112}
              height={112}
              className="h-[52px] w-[52px] object-contain max-md:h-10 max-md:w-10 md:h-[55px] md:w-[55px]"
            />
          </Link>

          <div className="hidden min-w-0 flex-1 items-center justify-center md:flex">
            {site.nav.map((item) => (
              <RollLink
                key={item.href}
                href={item.href}
                className="rounded-full px-3 py-2.5 text-sm font-medium"
                style={
                  light
                    ? { "--roll-color": "#242424", "--roll-hover": "#242424" }
                    : { "--roll-color": "#f7f7f7", "--roll-hover": "#ffffff" }
                }
              >
                {item.label}
              </RollLink>
            ))}
          </div>

          <FillButton
            href="/contact"
            className="ml-auto hidden bg-brand text-paper max-md:hidden md:flex"
            fillClassName="bg-violet"
            sizeClassName="h-10 shrink-0 rounded-xl px-4"
          >
            <span className="text-sm font-medium">Contact</span>
          </FillButton>

          <button
            type="button"
            className={`ml-auto flex h-12 w-12 shrink-0 items-center justify-center rounded-xl max-md:pointer-events-auto max-md:h-11 max-md:w-11 max-md:border max-md:backdrop-blur-[12px] md:hidden ${
              light
                ? "max-md:border-black/10 max-md:bg-[rgba(255,255,255,0.85)]"
                : "max-md:border-white/10 max-md:bg-[rgba(26,26,26,0.85)]"
            }`}
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
      </header>

      {menuOpen && (
        <div ref={menuRef} className="fixed inset-0 z-40 pointer-events-auto md:hidden">
          <button
            type="button"
            className="mobile-menu-backdrop fixed inset-0 z-0 cursor-default bg-ink/45"
            onClick={closeMenu}
            aria-label="Close menu"
          />
          <div
            className={`mobile-menu-panel fixed top-24 right-4 left-4 z-10 max-h-[calc(100dvh-112px)] overflow-y-auto rounded-3xl border p-3 shadow-[0_24px_70px_rgba(0,0,0,0.45)] ${
              light
                ? "border-black/10 bg-paper-2 text-ink"
                : "border-line bg-surface text-paper"
            }`}
          >
            <nav aria-label="Mobile navigation" className="flex flex-col">
            {site.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className={`flex h-14 items-center border-b px-3 text-lg font-medium ${
                  light ? "border-black/10" : "border-line"
                }`}
              >
                {item.label}
              </Link>
            ))}
            </nav>

            <Link
              href="/contact"
              onClick={closeMenu}
              className="mt-3 flex h-14 items-center justify-center rounded-2xl bg-brand text-paper"
            >
              Contact
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
