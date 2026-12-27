"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { site } from "@/content/site";

export default function Stats() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const cards = ref.current?.querySelectorAll<HTMLElement>(".stat-card");
      if (!cards?.length) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(cards, { y: 120, rotation: (_, element) => {
          const index = Array.from(cards).indexOf(element);
          return index % 2 === 0 ? -8 : 8;
        }, opacity: 0 });

        cards.forEach((card, index) => {
          const number = card.querySelector<HTMLElement>("[data-stat-number]");
          if (!number) return;

          const end = Number(number.dataset.value);
          const prefix = number.dataset.prefix || "";
          const suffix = number.dataset.suffix || "";
          const count = { value: 0 };

          gsap.timeline({
            scrollTrigger: {
              trigger: card,
              start: "top 82%",
              once: true,
            },
          })
            .to(card, {
              y: 0,
              rotation: 0,
              opacity: 1,
              duration: 0.9,
              ease: "power3.out",
                delay: index * 0.12,
            })
            .to(count, {
              value: end,
              duration: 1.25,
              ease: "power3.out",
              delay: index * 0.12,
              onUpdate: () => {
                number.textContent = `${prefix}${Math.round(count.value).toLocaleString("en-US")}${suffix}`;
              },
            }, "<");
        });

        gsap.to(cards[1]?.querySelector(".ring-decoration"), {
          rotation: 360,
          duration: 12,
          repeat: -1,
          ease: "none",
        });
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  const decorations = [
    (
      <div key="avatars" className="flex h-12 items-center" aria-hidden="true">
        <span className="h-10 w-10 rounded-full border-2 border-surface bg-violet" />
        <span className="-ml-3 h-10 w-10 rounded-full border-2 border-surface bg-mint" />
        <span className="-ml-3 h-10 w-10 rounded-full border-2 border-surface bg-amber" />
      </div>
    ),
    (
      <div key="ring" className="ring-decoration h-12 w-12 rounded-full border-[5px] border-line border-t-violet border-r-mint" aria-hidden="true" />
    ),
    (
      <svg key="arc" viewBox="0 0 120 48" className="h-12 w-[120px]" fill="none" aria-hidden="true">
        <path d="M4 38a56 56 0 0 1 112 0" stroke="#343434" strokeWidth="8" strokeLinecap="round" />
        <path d="M4 38a56 56 0 0 1 90-22" stroke="var(--color-mint)" strokeWidth="8" strokeLinecap="round" />
      </svg>
    ),
    (
      <svg key="sparkline" viewBox="0 0 120 48" className="h-12 w-[120px]" fill="none" aria-hidden="true">
        <path d="M3 38L20 30L35 34L52 18L68 24L83 10L99 16L117 4" stroke="var(--color-mint)" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        <circle cx="117" cy="4" r="4" fill="#fad531" />
      </svg>
    ),
  ];

  return (
    <section ref={ref} className="px-6 py-20 md:px-10 md:py-32">
      <div className="mx-auto grid max-w-[1000px] grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
        {site.stats.map((stat, index) => (
          <article
            key={`${stat.value}-${stat.label}`}
            className={`stat-card flex min-h-[280px] flex-col justify-between rounded-[24px] border border-line bg-surface p-6 md:min-h-[320px] md:p-8 ${
              index % 2 === 1 ? "md:mt-20" : ""
            }`}
          >
            <div>{decorations[index]}</div>
            <div>
              <p
                data-stat-number
                data-value={stat.value}
                data-prefix={stat.prefix}
                data-suffix={stat.suffix}
                className="text-[clamp(3.25rem,7vw,6.5rem)] font-medium leading-none tracking-tight"
              >
                {stat.prefix}{stat.value.toLocaleString("en-US")}{stat.suffix}
              </p>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-mist md:text-base">
                {stat.label}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
