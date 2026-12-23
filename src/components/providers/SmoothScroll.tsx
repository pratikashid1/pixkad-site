"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";

export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    let active = true;
    const refresh = () => {
      if (!active) return;
      window.requestAnimationFrame(() => {
        if (active) ScrollTrigger.refresh();
      });
    };
    document.fonts?.ready
      .then(() => {
        if (active) refresh();
      })
      .catch(() => undefined);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      refresh();
      return () => {
        active = false;
      };
    }

    const lenis = new Lenis({ autoRaf: false, anchors: true });
    lenis.on("scroll", ScrollTrigger.update);
    const stop = () => lenis.stop();
    const start = () => lenis.start();
    window.addEventListener("pixkad:lenis-stop", stop);
    window.addEventListener("pixkad:lenis-start", start);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      active = false;
      window.removeEventListener("pixkad:lenis-stop", stop);
      window.removeEventListener("pixkad:lenis-start", start);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [pathname]);

  return null;
}
