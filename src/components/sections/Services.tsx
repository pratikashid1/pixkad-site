"use client";

import { PointerEvent, useRef } from "react";
import RevealText from "@/components/ui/RevealText";
import { site } from "@/content/site";
import StrategyVisual from "@/components/visuals/services/StrategyVisual";
import BrandVisual from "@/components/visuals/services/BrandVisual";
import ThemeVisual from "@/components/visuals/services/ThemeVisual";
import AppsVisual from "@/components/visuals/services/AppsVisual";
import MobileVisual from "@/components/visuals/services/MobileVisual";
import DevelopmentVisual from "@/components/visuals/services/DevelopmentVisual";
import { gsap, useGSAP } from "@/lib/gsap";

const visuals = [StrategyVisual, BrandVisual, ThemeVisual, AppsVisual, MobileVisual, DevelopmentVisual];

export default function Services() {
  const lineRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!lineRef.current) return;
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            end: "bottom 70%",
            scrub: 1,
          },
        },
      );
    },
    { scope: sectionRef },
  );

  const moveSpotlight = (event: PointerEvent<HTMLElement>) => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const card = event.currentTarget;
    const box = card.getBoundingClientRect();
    card.style.setProperty("--spot-x", `${event.clientX - box.left}px`);
    card.style.setProperty("--spot-y", `${event.clientY - box.top}px`);
  };

  return (
    <section ref={sectionRef} id="services" className="px-6 py-20 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1200px]">
        <header className="text-center">
          <h2 className="text-[clamp(4rem,10vw,8rem)] font-medium leading-none tracking-tight">Services</h2>
          <p className="mx-auto mt-5 max-w-lg text-sm text-mist md:text-base">
            Strategy through development, with every detail connected.
          </p>
          <span className="mt-7 inline-flex rounded-full border border-line px-4 py-2 text-xs text-mist">
            Complete solution
          </span>
        </header>

        <div className="mx-auto mt-14 flex max-w-3xl flex-col items-center">
          <div
            ref={lineRef}
            className="h-24 w-px origin-top bg-line"
          />
          <RevealText
            text={site.servicesIntro}
            className="mt-8 text-center text-[clamp(1.875rem,4vw,3rem)] font-medium leading-[1.08] tracking-tight"
          />
        </div>

        <div className="mt-20 grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
          {site.services.map((service, index) => {
            const Visual = visuals[index];
            return (
              <article
                key={service.id}
                onPointerMove={moveSpotlight}
                className={`service-card group relative isolate overflow-hidden rounded-[24px] border border-line bg-surface text-center transition-[border-color] duration-300 hover:border-[#555] ${
                  index % 2 === 1 ? "md:mt-20" : ""
                }`}
                style={{
                  backgroundImage:
                    "radial-gradient(280px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(255,255,255,0.06), transparent 60%)",
                }}
              >
                <div className="px-6 pt-8 md:px-10 md:pt-10">
                  <h3 className="text-2xl font-medium md:text-3xl">{service.title}</h3>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-mist">
                    {service.text}
                  </p>
                </div>
                <Visual />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
