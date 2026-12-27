"use client";

import { useEffect, useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

export default function AppsVisual() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const line = ref.current?.querySelector(".apps-line");
        if (!line) return;
        gsap.fromTo(
          line,
          { strokeDashoffset: 180 },
          { strokeDashoffset: 0, duration: 1.8, repeat: -1, repeatDelay: 2, ease: "power3.out" },
        );
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const line = element.querySelector(".apps-line");
    if (!line) return;
    const tweens = gsap.getTweensOf(line);
    const observer = new IntersectionObserver(([entry]) => {
      tweens.forEach((tween) => {
        if (entry.isIntersecting) tween.resume();
        else tween.pause();
      });
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="relative h-64 overflow-hidden" aria-hidden="true">
      <div className="absolute left-5 top-8 h-44 w-[58%] rotate-[-4deg] rounded-2xl border border-line bg-[#202020] p-4">
        <p className="text-xs text-mist">Stock overview</p>
        <svg viewBox="0 0 180 100" className="mt-4 h-[100px] w-full" fill="none">
          <path d="M4 88H176" stroke="#303030" />
          <path className="apps-line" d="M5 78C32 72 35 48 58 55C82 62 91 30 112 38C137 47 148 20 175 14" stroke="var(--color-mint)" strokeWidth="3" strokeLinecap="round" strokeDasharray="180" />
        </svg>
      </div>
      <div className="absolute right-5 top-16 h-44 w-[44%] rotate-[5deg] rounded-2xl border border-line bg-[#f0eee8] p-4 text-ink">
        <p className="text-xs font-medium">Orders</p>
        {[0, 1, 2, 3].map((item) => (
          <div key={item} className="mt-3 flex items-center gap-2">
            <span className="h-7 w-7 rounded-full" style={{ backgroundColor: item % 2 ? "#6d43f0" : "var(--color-mint)" }} />
            <div className="flex-1">
              <div className="h-1.5 rounded-full bg-[#ccc]" />
              <div className="mt-2 h-1 w-[70%] rounded-full bg-[#dedede]" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
