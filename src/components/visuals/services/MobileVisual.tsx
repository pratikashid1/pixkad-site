"use client";

import { useEffect, useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

export default function MobileVisual() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const sheet = ref.current?.querySelector(".mobile-sheet");
        if (!sheet) return;
        gsap.timeline({ repeat: -1, repeatDelay: 1 })
          .fromTo(sheet, { y: 170 }, { y: 0, duration: 1, ease: "power3.out" })
          .to(sheet, { y: 170, duration: 0.8, ease: "power3.in", delay: 2 });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const sheet = element.querySelector(".mobile-sheet");
    if (!sheet) return;
    const tweens = gsap.getTweensOf(sheet);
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
    <div ref={ref} className="flex h-64 items-end justify-center overflow-hidden" aria-hidden="true">
      <div className="relative h-[240px] w-[150px] rounded-t-[28px] border-[5px] border-b-0 border-[#353535] bg-[#ecece7] p-2 text-ink">
        <div className="mx-auto h-1.5 w-10 rounded-full bg-[#aaa]" />
        <div className="mt-3 h-24 rounded-xl bg-mint/60">
          <div className="mx-auto h-full w-[52%] rounded-t-full bg-[#242424]" />
        </div>
        <div className="mt-3 h-2 w-[70%] rounded-full bg-[#aaa]" />
        <div className="mt-2 h-2 w-[45%] rounded-full bg-[#ddd]" />
        <div className="mobile-sheet absolute right-0 bottom-0 left-0 rounded-t-2xl bg-violet p-4 text-paper">
          <p className="text-xs font-medium">Checkout</p>
          <div className="mt-3 h-7 rounded-full bg-paper text-ink" />
        </div>
      </div>
    </div>
  );
}
