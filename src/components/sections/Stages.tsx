"use client";

import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { site } from "@/content/site";
import StageMockup from "@/components/visuals/StageMockup";

export default function Stages() {
  const ref = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const frame = window.requestAnimationFrame(() => {
          if (!ref.current?.isConnected) return;
          const stages = ref.current.querySelectorAll<HTMLElement>(".stage-panel");
          const activeText = ref.current.querySelectorAll<HTMLElement>(".stage-active-text");
          if (!stages.length || !activeText.length) return;

          gsap.set(activeText, {
            opacity: (_, element) => (element === activeText[0] ? 1 : 0),
          });

          stages.forEach((panel, index) => {
            if (!panel.isConnected) return;
            ScrollTrigger.create({
              trigger: panel,
              start: "top 50%",
              end: "bottom 50%",
              onEnter: () => setActiveIndex(index),
              onEnterBack: () => setActiveIndex(index),
            });

            const mockup = panel.querySelector<HTMLElement>(".stage-mockup");
            if (mockup?.isConnected) {
              gsap.fromTo(
                mockup,
                { y: -45 },
                {
                  y: 45,
                  ease: "none",
                  scrollTrigger: {
                    trigger: panel,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 1,
                  },
                },
              );
            }
          });
        });

        return () => window.cancelAnimationFrame(frame);
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const activeText = ref.current?.querySelectorAll<HTMLElement>(".stage-active-text");
        if (!activeText?.length) return;

        gsap.to(activeText, {
          opacity: (_, element) => {
            const index = Array.from(activeText).indexOf(element);
            return index === activeIndex ? 1 : 0;
          },
          y: (_, element) => {
            const index = Array.from(activeText).indexOf(element);
            return index === activeIndex ? 0 : 12;
          },
          duration: 0.45,
          ease: "power3.out",
          overwrite: true,
        });
      });

      return () => mm.revert();
    },
    { scope: ref, dependencies: [activeIndex] },
  );

  const variants = ["launch", "grow", "scale"] as const;
  const panelAccents = ["bg-mint", "bg-violet", "bg-amber"];

  return (
    <section ref={ref} className="px-6 py-20 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1200px]">
        <header className="mx-auto max-w-3xl text-center">
          <h2 className="text-[clamp(2.25rem,5vw,4.75rem)] font-medium leading-[1.02] tracking-tight">
            Built for every stage of your store
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-mist md:text-base">
            Start with the right foundation, then keep improving as your store grows.
          </p>
        </header>

        <div className="mt-16 md:hidden">
          {site.stages.map((stage, index) => (
            <article key={stage.name} className="mb-16 last:mb-0">
              <div className="mb-7">
                <h3 className="text-5xl font-medium leading-none tracking-tight">{stage.name}</h3>
                <p className="mt-3 text-lg text-mist">{stage.sub}</p>
                <p className="mt-5 max-w-md text-sm leading-relaxed text-mist">{stage.text}</p>
                <p className="mt-4 max-w-md text-base leading-relaxed text-paper">{stage.highlight}</p>
              </div>
              <div
                className={`flex min-h-[430px] items-center justify-center rounded-[24px] ${panelAccents[index]}/15`}
              >
                <StageMockup variant={variants[index]} />
              </div>
            </article>
          ))}
        </div>

        <div className="mt-20 hidden md:grid md:grid-cols-2">
          <div className="relative">
            <div className="sticky top-0 flex h-svh items-center">
              <div className="relative min-h-[320px] w-full">
                {site.stages.map((stage, index) => (
                  <article
                    key={stage.name}
                    className="stage-active-text absolute inset-0 flex flex-col justify-center"
                    aria-hidden={activeIndex !== index}
                  >
                    <h3 className="text-[clamp(4rem,7vw,7.5rem)] font-medium leading-none tracking-tight">
                      {stage.name}
                    </h3>
                    <p className="mt-4 text-xl text-mist">{stage.sub}</p>
                    <p className="mt-7 max-w-md text-base leading-relaxed text-mist">{stage.text}</p>
                    <p className="mt-5 max-w-md text-lg leading-relaxed text-paper">{stage.highlight}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-24 py-[20vh]">
            {site.stages.map((stage, index) => (
              <article
                key={stage.name}
                className={`stage-panel flex h-[70svh] items-center justify-center rounded-[24px] bg-surface ${panelAccents[index]}/10`}
              >
                <StageMockup variant={variants[index]} />
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
