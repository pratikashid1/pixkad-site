"use client";

import { useRef } from "react";
import SalesDashboard from "@/components/visuals/SalesDashboard";
import { gsap, useGSAP } from "@/lib/gsap";
import { site } from "@/content/site";

export default function Showcase() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const screen = ref.current?.querySelector<HTMLElement>(".showcase-screen");
          const notes = ref.current?.querySelectorAll<HTMLElement>(".showcase-note");

          if (!screen || !notes?.length) return;

          gsap.set(screen, {
            scale: 0.7,
            rotateX: 20,
            transformPerspective: 1200,
          });
          gsap.set(notes[0], { x: "-35vw", rotate: -12, opacity: 0 });
          gsap.set(notes[1], { y: "30vh", rotate: 8, opacity: 0 });
          gsap.set(notes[2], { x: "35vw", rotate: 12, opacity: 0 });

          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: ref.current,
              start: "top top",
              end: "+=150%",
              scrub: 1,
              pin: ref.current?.querySelector<HTMLElement>(".showcase-sticky"),
              pinSpacing: true,
            },
          });

          timeline
            .to(screen, {
              scale: 1,
              rotateX: 0,
              width: "min(96vw, 1120px)",
              ease: "power3.out",
              duration: 1,
            })
            .to(
              notes,
              {
                x: 0,
                y: 0,
                rotate: (_, element) => {
                  const index = Array.from(notes).indexOf(element);
                  return [-7, 5, 9][index];
                },
                opacity: 1,
                ease: "power3.out",
                stagger: 0.12,
                duration: 0.65,
              },
              0.72,
            );
        },
      );

      return () => mm.revert();
    },
    { scope: ref },
  );

  const noteStyles = [
    "bg-mint text-ink -rotate-7",
    "bg-violet text-paper rotate-5",
    "bg-[#ff94bd] text-ink rotate-9",
  ];

  return (
    <section
      ref={ref}
      className="relative min-h-[100svh] overflow-x-clip py-20 lg:min-h-[250svh] lg:py-0"
    >
      <div className="showcase-sticky relative mx-auto flex min-h-[100svh] max-w-[1200px] items-center justify-center px-4 lg:px-6">
        <div className="showcase-screen relative w-full origin-center rounded-[28px] border border-line bg-[#0d0d0d] p-3 shadow-[0_40px_120px_rgba(0,0,0,0.6)] lg:w-[1120px]">
          <div className="overflow-hidden rounded-[20px] border border-line bg-paper-2 text-ink">
            <div className="flex h-14 items-center justify-between px-4 md:px-6">
              <span className="text-lg font-semibold tracking-tight">NORTH/FORM</span>
              <div className="hidden items-center gap-6 text-xs font-medium md:flex">
                <span>New arrivals</span>
                <span>Objects</span>
                <span>Journal</span>
              </div>
              <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#dadada] text-xs">
                2
              </div>
            </div>

            <div className="grid min-h-[230px] grid-cols-[1fr_0.75fr] bg-[#dfe7df] md:min-h-[300px]">
              <div className="flex flex-col items-start justify-center px-6 md:px-12">
                <p className="mb-3 text-xs font-medium uppercase tracking-[0.18em]">Edition 01</p>
                <p className="max-w-sm text-3xl font-medium leading-[1.02] tracking-tight md:text-5xl">
                  Objects for slower days.
                </p>
                <span className="mt-5 rounded-full bg-ink px-5 py-3 text-xs text-paper">
                  Explore collection
                </span>
              </div>
              <div className="relative flex items-center justify-center overflow-hidden">
                <div className="absolute h-[190px] w-[190px] rounded-full bg-[#c7d2c7] md:h-[260px] md:w-[260px]" />
                <svg
                  viewBox="0 0 220 260"
                  className="relative h-[190px] w-[160px] md:h-[260px] md:w-[220px]"
                  fill="none"
                  aria-hidden="true"
                >
                  <ellipse cx="110" cy="232" rx="68" ry="12" fill="#b1bcb1" />
                  <path d="M67 80h86v130c0 14-11 25-25 25H92c-14 0-25-11-25-25V80Z" fill="#f7f7f2" />
                  <path d="M67 80h86l-12-35H79L67 80Z" fill="#e8e9e2" />
                  <rect x="91" y="28" width="38" height="24" rx="6" fill="#1f1f1f" />
                  <path d="M110 52v28" stroke="#1f1f1f" strokeWidth="5" />
                </svg>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 px-3 py-3 md:gap-3 md:px-6 md:py-5">
              {[["M", "#d7bf9f"], ["A", "#9bb4bd"], ["C", "#b8aecc"]].map(([initial, color]) => (
                <div key={initial}>
                  <div
                    className="flex aspect-[4/3] items-center justify-center rounded-xl"
                    style={{ backgroundColor: color }}
                  >
                    <svg viewBox="0 0 100 100" className="h-[75%] w-[75%]" fill="none" aria-hidden="true">
                      <rect x="26" y="22" width="48" height="58" rx="8" fill="#f7f7f2" />
                      <circle cx="50" cy="43" r="10" fill="#242424" />
                      <path d="M38 66c3-9 21-9 24 0" stroke="#242424" strokeWidth="5" strokeLinecap="round" />
                      <text x="50" y="91" textAnchor="middle" fontSize="8" fill="#242424">{initial}</text>
                    </svg>
                  </div>
                  <div className="mt-2 flex justify-between text-[9px] md:text-xs">
                    <span>Form piece</span>
                    <span>$64</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mx-auto -mt-2 w-[92%] origin-top md:-mt-5 md:w-[78%]">
            <SalesDashboard />
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 lg:absolute lg:inset-x-0 lg:mt-0">
          {site.showcaseNotes.map((note, index) => (
            <div
              key={note}
              className={`showcase-note mx-auto flex min-h-24 w-[82%] items-center justify-center rounded-2xl px-5 py-4 text-center text-base font-medium shadow-[0_18px_50px_rgba(0,0,0,0.45)] lg:absolute lg:w-[220px] ${noteStyles[index]}`}
              style={
                index === 0
                  ? { left: "1%", bottom: "15%" }
                  : index === 1
                    ? { left: "4%", top: "10%" }
                    : { right: "1%", top: "12%" }
              }
            >
              {note}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
