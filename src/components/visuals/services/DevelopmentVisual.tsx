"use client";

import { useEffect, useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

const chips = ["Liquid", "React", "JS", "API", "Hydrogen"];

export default function DevelopmentVisual() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const chips = ref.current?.querySelectorAll(".dev-chip");
        if (!chips?.length) return;
        gsap.to(chips, {
          y: 10,
          duration: 1.8,
          stagger: 0.15,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const chips = element.querySelectorAll(".dev-chip");
    if (!chips.length) return;
    const tweens = gsap.getTweensOf(chips);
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
      <svg viewBox="0 0 420 240" className="absolute inset-0 h-full w-full" fill="none">
        <path d="M20 72C100 5 188 190 276 86C330 23 370 50 400 80" stroke="#3a3a3a" strokeWidth="2" strokeDasharray="7 7" />
        <path d="M20 180C110 130 130 220 220 160C300 106 330 190 400 145" stroke="#3a3a3a" strokeWidth="2" strokeDasharray="7 7" />
      </svg>
      {chips.map((chip, index) => (
        <div
          key={chip}
          className={`dev-chip absolute rounded-full border border-line px-4 py-2 text-xs font-medium ${
            index % 2 === 0 ? "bg-violet text-paper" : "bg-surface-2 text-paper"
          }`}
          style={{
            left: `${10 + (index % 5) * 18}%`,
            top: `${35 + (index % 3) * 28}%`,
          }}
        >
          {chip}
        </div>
      ))}
    </div>
  );
}
