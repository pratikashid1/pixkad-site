"use client";

import { useEffect, useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

export default function StrategyVisual() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const rings = ref.current?.querySelectorAll(".strategy-ring");
        if (!rings?.length) return;
        gsap.to(rings, {
          rotation: 360,
          duration: 18,
          repeat: -1,
          ease: "none",
          stagger: 2,
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const rings = element.querySelectorAll(".strategy-ring");
    if (!rings.length) return;
    const timelines = gsap.getTweensOf(rings);
    const observer = new IntersectionObserver(([entry]) => {
      timelines.forEach((timeline) => {
        if (entry.isIntersecting) timeline.resume();
        else timeline.pause();
      });
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="relative h-64 w-full overflow-hidden" aria-hidden="true">
      <svg viewBox="0 0 280 260" className="absolute inset-0 h-full w-full" fill="none">
        <g className="strategy-ring origin-[140px_130px]">
          <circle cx="140" cy="130" r="88" stroke="var(--color-mint)" strokeWidth="8" strokeDasharray="170 385" strokeLinecap="round" />
        </g>
        <g className="strategy-ring origin-[140px_130px]">
          <circle cx="140" cy="130" r="88" stroke="#6d43f0" strokeWidth="8" strokeDasharray="100 455" strokeLinecap="round" strokeDashoffset="-190" />
        </g>
        <g className="strategy-ring origin-[140px_130px]">
          <circle cx="140" cy="130" r="88" stroke="#fad531" strokeWidth="8" strokeDasharray="70 485" strokeLinecap="round" strokeDashoffset="-375" />
        </g>
        <circle cx="140" cy="130" r="54" fill="#1a1a1a" stroke="#343434" />
        <text x="140" y="126" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="500">Store</text>
        <text x="140" y="142" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="500">strategy</text>
        <text x="140" y="30" textAnchor="middle" fill="#a3a3a3" fontSize="11">Product</text>
        <text x="253" y="174" textAnchor="middle" fill="#a3a3a3" fontSize="11">Customer</text>
        <text x="38" y="174" textAnchor="middle" fill="#a3a3a3" fontSize="11">Story</text>
      </svg>
    </div>
  );
}
