"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { site } from "@/content/site";

function ClientMark({ mark }: { mark: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className="h-10 w-10 shrink-0"
      fill="none"
      aria-hidden="true"
    >
      {mark === "north" && (
        <>
          <path d="M24 4 43 38H5L24 4Z" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
          <path d="M24 16v22M24 16l-8 13M24 16l8 13" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </>
      )}
      {mark === "everwell" && (
        <>
          <circle cx="24" cy="24" r="16" stroke="currentColor" strokeWidth="3" />
          <path d="M24 7c4 8 4 29 0 34M24 7c-4 8-4 29 0 34M24 24c-7-4-14-6-18-5M24 24c7-4 14-6 18-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        </>
      )}
      {mark === "fieldwork" && (
        <>
          <circle cx="24" cy="24" r="17" stroke="currentColor" strokeWidth="3" />
          <path d="M24 7v34M7 24h34M12 12l24 24M36 12 12 36" stroke="currentColor" strokeWidth="2" />
        </>
      )}
      {mark === "solis" && (
        <>
          <circle cx="24" cy="24" r="7" fill="currentColor" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((rotation) => (
            <path
              key={rotation}
              d="M24 5v7"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              transform={`rotate(${rotation} 24 24)`}
            />
          ))}
        </>
      )}
      {mark === "goodform" && (
        <>
          <rect x="8" y="8" width="32" height="32" rx="16" stroke="currentColor" strokeWidth="3" />
          <path d="M16 24h16M24 16v16" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          <circle cx="24" cy="24" r="5" fill="currentColor" />
        </>
      )}
    </svg>
  );
}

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
              key={client.name}
              className={`client-tile flex min-h-28 items-center justify-center gap-3 rounded-2xl border border-[#d8d8d8] bg-paper px-5 text-center text-sm font-medium text-ink md:min-h-36 ${
                index < 2 ? "sm:col-span-3" : "sm:col-span-2"
              }`}
            >
              <ClientMark mark={client.mark} />
              <span>{client.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
