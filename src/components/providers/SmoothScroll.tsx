"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { ScrollTrigger } from "@/lib/gsap";

export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    let active = true;
    let lenis: Lenis | null = null;
    let frame = 0;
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

    const desktopMouse = window.matchMedia(
      "(min-width: 1024px) and (pointer: fine)",
    );

    const stop = () => lenis?.stop();
    const start = () => lenis?.start();
    const tick = (time: number) => {
      lenis?.raf(time);
      frame = window.requestAnimationFrame(tick);
    };

    const startSmoothScroll = () => {
      if (lenis || !desktopMouse.matches) return;
      lenis = new Lenis({ autoRaf: false, anchors: true, lerp: 0.09 });
      lenis.on("scroll", ScrollTrigger.update);
      frame = window.requestAnimationFrame(tick);
      refresh();
    };

    const stopSmoothScroll = () => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      lenis?.destroy();
      lenis = null;
      refresh();
    };

    const handleDesktopChange = () => {
      if (desktopMouse.matches) startSmoothScroll();
      else stopSmoothScroll();
    };

    startSmoothScroll();
    desktopMouse.addEventListener("change", handleDesktopChange);
    window.addEventListener("pixkad:lenis-stop", stop);
    window.addEventListener("pixkad:lenis-start", start);

    return () => {
      active = false;
      desktopMouse.removeEventListener("change", handleDesktopChange);
      window.removeEventListener("pixkad:lenis-stop", stop);
      window.removeEventListener("pixkad:lenis-start", start);
      stopSmoothScroll();
    };
  }, [pathname]);

  return null;
}
