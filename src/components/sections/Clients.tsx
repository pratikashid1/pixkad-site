"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { site } from "@/content/site";

export default function Clients() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const tiles = ref.current?.querySelectorAll<HTMLElement>(".client-tile");
      if (!tiles?.length) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(tiles, {
          y: 70,
          opacity: 0,
          duration: 0.8,
          stagger: 0.09,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 78%",
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="px-6 py-20 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1200px]">
        <h2 className="text-center text-[clamp(2.25rem,5vw,4.75rem)] font-medium leading-[1.02] tracking-tight">
          Brands we have worked with
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-6 md:mt-16">
          {site.clients.map((client, index) => (
            <div
              key={client}
              className={`client-tile flex min-h-28 items-center justify-center rounded-2xl border border-[#d8d8d8] bg-paper px-5 text-center text-sm font-medium md:min-h-36 ${
                index < 2 ? "sm:col-span-3" : "sm:col-span-2"
              }`}
            >
              {client}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
