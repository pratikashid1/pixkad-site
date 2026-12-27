"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { site } from "@/content/site";

const accents = ["var(--color-mint)", "#6d43f0", "#fad531", "#2467e8", "#ff94bd", "#efeee8"];

export default function Launches() {
  const ref = useRef<HTMLElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!previewRef.current) return;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!finePointer.matches) return;

    const preview = previewRef.current;
    gsap.set(preview, { xPercent: -50, yPercent: -50, opacity: 0, scale: 0.85 });
    const moveX = gsap.quickTo(preview, "x", { duration: 0.45, ease: "power3.out" });
    const moveY = gsap.quickTo(preview, "y", { duration: 0.45, ease: "power3.out" });
    const tilt = gsap.quickTo(preview, "rotation", { duration: 0.35, ease: "power3.out" });
    let lastX = 0;
    let lastY = 0;

    const move = (event: PointerEvent) => {
      moveX(event.clientX);
      moveY(event.clientY);
      const speedX = event.clientX - lastX;
      const speedY = event.clientY - lastY;
      tilt(gsap.utils.clamp(-10, 10, speedX * 0.35 + speedY * 0.12));
      lastX = event.clientX;
      lastY = event.clientY;
    };

    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  const showPreview = (index: number) => {
    setActive(index);
    setVisible(true);
    if (!previewRef.current) return;
    gsap.to(previewRef.current, {
      opacity: 1,
      scale: 1,
      duration: 0.25,
      ease: "power3.out",
    });
  };

  const hidePreview = () => {
    setVisible(false);
    if (!previewRef.current) return;
    gsap.to(previewRef.current, {
      opacity: 0,
      scale: 0.85,
      duration: 0.25,
      ease: "power3.out",
    });
  };

  return (
    <section ref={ref} className="px-6 py-20 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1200px]">
        <h2 className="text-[clamp(2.25rem,5vw,4.75rem)] font-medium leading-[1.02] tracking-tight">
          Recent launches
        </h2>

        <div className="mt-12 md:mt-16">
          {site.launches.map((launch, index) => (
            <article
              key={`${launch.store}-${launch.year}`}
              onPointerEnter={() => showPreview(index)}
              onPointerLeave={hidePreview}
              className="grid grid-cols-[minmax(0,1fr)_112px] items-center rounded-2xl border-b border-line px-3 py-5 transition-colors duration-300 hover:bg-surface md:grid-cols-[1.5fr_1fr_1fr_0.3fr] md:px-5 md:py-6"
            >
              <div className="min-w-0 md:hidden">
                <h3 className="text-lg font-medium">{launch.store}</h3>
                <p className="mt-1 text-sm text-mist">{launch.category}</p>
                <p className="mt-4 text-sm text-mist">{launch.work}</p>
                <p className="mt-1 text-sm text-mist">{launch.year}</p>
              </div>
              <div
                aria-hidden="true"
                className="h-[150px] w-[112px] justify-self-end rounded-[14px] p-3 md:hidden"
                style={{ backgroundColor: accents[index] }}
              >
                <svg viewBox="0 0 140 90" className="h-full w-full" fill="none">
                  <rect x="18" y="12" width="104" height="66" rx="12" fill="#f4f4f4" />
                  <circle cx="70" cy="45" r="22" fill="#242424" />
                  <rect x="58" y="32" width="24" height="26" rx="12" fill="#f4f4f4" opacity="0.7" />
                </svg>
              </div>

              <h3 className="hidden text-xl font-medium md:block">{launch.store}</h3>
              <p className="hidden text-sm text-mist md:block">{launch.category}</p>
              <p className="hidden text-sm text-mist md:block">{launch.work}</p>
              <p className="hidden text-sm text-mist md:block">{launch.year}</p>
            </article>
          ))}
        </div>
      </div>

      <div
        ref={previewRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-40 hidden h-32 w-40 rounded-[18px] border border-line p-4 shadow-[0_20px_60px_rgba(0,0,0,0.45)] md:block ${
          visible ? "visible" : "invisible"
        }`}
        style={{ backgroundColor: accents[active] }}
      >
        <svg viewBox="0 0 140 90" className="h-full w-full" fill="none">
          <rect x="18" y="12" width="104" height="66" rx="12" fill="#f4f4f4" />
          <circle cx="70" cy="45" r="22" fill="#242424" />
          <rect x="58" y="32" width="24" height="26" rx="12" fill="#f4f4f4" opacity="0.7" />
        </svg>
      </div>
    </section>
  );
}
