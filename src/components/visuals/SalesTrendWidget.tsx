"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

export default function SalesTrendWidget() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const line = ref.current?.querySelector(".trend-line");
        if (!line) return;
        gsap.fromTo(
          line,
          { strokeDashoffset: 180 },
          { strokeDashoffset: 0, duration: 1.2, repeat: -1, repeatDelay: 2.8, ease: "power3.out" },
        );
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="w-[190px] rounded-2xl border border-line bg-surface p-4 shadow-[0_18px_50px_rgba(0,0,0,0.45)]">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium">Sales trend</span>
        <span className="rounded-full bg-blue px-2 py-1 text-[9px] text-paper">+12.8%</span>
      </div>
      <svg viewBox="0 0 150 76" className="mt-3 h-[76px] w-full" fill="none">
        <path d="M2 68H148" stroke="#303030" />
        <path
          className="trend-line"
          d="M3 62C19 59 24 43 38 48C53 53 58 29 74 35C89 41 94 18 110 24C124 29 130 10 147 7"
          stroke="var(--color-mint)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="180"
        />
      </svg>
      <p className="mt-1 text-[9px] uppercase tracking-widest text-mist">Sample</p>
    </div>
  );
}
