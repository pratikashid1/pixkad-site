"use client";

import { useEffect, useRef } from "react";
import FillButton from "@/components/ui/FillButton";
import { gsap, useGSAP } from "@/lib/gsap";
import { site } from "@/content/site";
import SalesDashboard from "@/components/visuals/SalesDashboard";
import ShoppingOrdersWidget from "@/components/visuals/ShoppingOrdersWidget";
import SalesTrendWidget from "@/components/visuals/SalesTrendWidget";
import WeeklyOrdersWidget from "@/components/visuals/WeeklyOrdersWidget";
import CheckoutWidget from "@/components/visuals/CheckoutWidget";
import KeyFeaturesWidget from "@/components/visuals/KeyFeaturesWidget";
import HandArrow from "@/components/visuals/HandArrow";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });

        timeline
          .from(".hero-pill", { y: 16, opacity: 0, duration: 0.6 })
          .from(
            ".hero-title-line-inner",
            { yPercent: 110, duration: 0.8, stagger: 0.1 },
            "-=0.15",
          )
          .from(".hero-button", { y: 20, opacity: 0, duration: 0.6, stagger: 0.08 }, "-=0.35")
          .from(".hero-dashboard", { y: 80, opacity: 0, duration: 1 }, "-=0.25")
          .from(
            ".hero-widget",
            { scale: 0.8, opacity: 0, duration: 0.7, stagger: 0.08 },
            "-=0.55",
          );

        ref.current?.querySelectorAll<HTMLElement>("[data-float]").forEach((element) => {
          const duration = Number(element.dataset.float || 4);
          gsap.to(element, {
            y: 8,
            duration,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
        });
      });
    },
    { scope: ref },
  );

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reducedMotion.matches) return;

    const wrappers = Array.from(
      ref.current?.querySelectorAll<HTMLElement>("[data-depth]") || [],
    );
    const motions = wrappers.map((wrapper) => ({
      wrapper,
      x: gsap.quickTo(wrapper, "x", { duration: 0.7, ease: "power3.out" }),
      y: gsap.quickTo(wrapper, "y", { duration: 0.7, ease: "power3.out" }),
    }));

    const move = (event: PointerEvent) => {
      const x = event.clientX / window.innerWidth - 0.5;
      const y = event.clientY / window.innerHeight - 0.5;

      motions.forEach(({ wrapper, x: moveX, y: moveY }) => {
        const depth = Number(wrapper.dataset.depth || 1);
        moveX(x * 16 * depth);
        moveY(y * 16 * depth);
      });
    };

    const reset = () => {
      motions.forEach(({ x, y }) => {
        x(0);
        y(0);
      });
    };

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", reset);

    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", reset);
    };
  }, []);

  return (
    <section
      ref={ref}
      className="relative min-h-[100svh] overflow-x-clip px-4 pt-36 pb-28 md:px-6 md:pt-36 md:pb-32"
      style={{
        background:
          "radial-gradient(circle at 50% 12%, rgba(109,67,240,0.10) 0, rgba(109,67,240,0.04) 18%, transparent 38%)",
      }}
    >
      <div className="relative mx-auto max-w-[1200px] text-center">
        <div className="hero-pill mx-auto inline-flex rounded-full border border-line bg-surface px-4 py-2 text-xs text-mist md:text-sm">
          {site.hero.pill}
        </div>

        <h1 className="mx-auto mt-5 max-w-[1100px] text-[clamp(2.5rem,5.5vw,5.25rem)] font-medium leading-[1.05] tracking-tight">
          {site.hero.titleLines.map((line) => (
            <span key={line} className="block overflow-hidden">
              <span className="hero-title-line-inner block">{line}</span>
            </span>
          ))}
        </h1>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <div className="hero-button">
            <FillButton
              href={site.bookingUrl}
              className="bg-brand text-paper"
              fillClassName="bg-violet"
              sizeClassName="rounded-xl px-6 py-4"
            >
              Book a call
            </FillButton>
          </div>
          <div className="hero-button">
            <FillButton
              href="/#work"
              className="bg-surface-2 text-paper"
              fillClassName="bg-violet"
              sizeClassName="rounded-xl px-6 py-4"
            >
              See our work
            </FillButton>
          </div>
        </div>

        <div className="relative mx-auto mt-8 max-w-[900px] lg:mt-10">
          <div className="hero-dashboard relative z-10">
            <SalesDashboard />
          </div>

          <div
            aria-hidden="true"
            data-depth="0.7"
            className="hero-widget absolute z-20 hidden lg:block"
            style={{ left: "-220px", top: "42px" }}
          >
            <div data-float="4.2" className="hero-widget-inner">
              <ShoppingOrdersWidget />
            </div>
          </div>

          <div
            aria-hidden="true"
            data-depth="1"
            className="hero-widget absolute z-20 hidden lg:block"
            style={{ left: "-180px", bottom: "-54px" }}
          >
            <div data-float="5.1" className="hero-widget-inner">
              <SalesTrendWidget />
            </div>
          </div>

          <div
            aria-hidden="true"
            data-depth="0.55"
            className="hero-widget absolute z-20 hidden lg:block"
            style={{ right: "-190px", top: "-24px" }}
          >
            <div data-float="3.8" className="hero-widget-inner">
              <WeeklyOrdersWidget />
            </div>
          </div>

          <div
            aria-hidden="true"
            data-depth="1.2"
            className="hero-widget absolute z-20 hidden lg:block"
            style={{ right: "-224px", top: "210px" }}
          >
            <div data-float="4.7" className="hero-widget-inner">
              <CheckoutWidget />
            </div>
          </div>

          <div
            aria-hidden="true"
            data-depth="0.8"
            className="hero-widget absolute z-20 hidden lg:block"
            style={{ right: "-210px", bottom: "-58px" }}
          >
            <div data-float="5.4" className="hero-widget-inner">
              <KeyFeaturesWidget />
            </div>
          </div>

          <div
            aria-hidden="true"
            data-depth="0.4"
            className="hero-widget absolute z-20 hidden lg:block"
            style={{ left: "-330px", bottom: "124px", transformOrigin: "right center" }}
          >
            <div data-float="6" className="hero-widget-inner">
              <HandArrow />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
