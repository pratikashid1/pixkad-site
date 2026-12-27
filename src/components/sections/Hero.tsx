"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import s from "./Hero.module.css";

const bars = (n: number) =>
  Array.from({ length: n }, (_, i) => <i key={i} />);

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [reducedMotion, setReducedMotion] = useState(true);

  useEffect(() => {
    const onScroll = () =>
      ref.current?.style.setProperty(
        "--p",
        Math.min(window.scrollY / 500, 1).toString(),
      );
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(preference.matches);
    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (reducedMotion) {
      video.pause();
      return;
    }

    void video.play().catch((error: unknown) => {
      console.error("Unable to autoplay the hero video.", error);
    });
  }, [reducedMotion]);

  return (
    <section ref={ref} className={s.hero}>
      <div className={s.beam} />
      <p className={s.badge}>Shopify design agency</p>
      <h1 className={s.title}>
        Design &amp; Build
        <br />
        Shopify Stores
        <br />
        That Sell
      </h1>
      <div className={s.stage}>
        <a
          href="https://www.shopify.com"
          target="_blank"
          rel="noopener noreferrer"
          className={`${s.card} ${s.icon}`}
          aria-label="Shopify homepage"
        >
          <Image
            src="/shopify-shopping-bag.svg"
            alt=""
            width={48}
            height={54}
            priority
          />
        </a>
        <div className={`${s.card} ${s.mini}`}>
          <small>Orders today</small>
          <div className={s.bars}>{bars(5)}</div>
        </div>
        <div className={`${s.card} ${s.week}`}>
          <small>Weekly orders</small>
          <div className={s.bars}>{bars(7)}</div>
        </div>
        <div className={`${s.card} ${s.blue}`}>
          <b>+30%</b>
          <small>Sales lift</small>
        </div>
        <div className={`${s.card} ${s.conv}`}>
          <small>Conversion</small>
          <b>+58%</b>
        </div>
        <div className={s.screen}>
          <video
            ref={videoRef}
            className={s.screenVideo}
            src="/hero-loop.mp4"
            autoPlay={!reducedMotion}
            loop
            muted
            playsInline
            controls={reducedMotion}
            aria-label="Looping showcase video"
          />
        </div>
      </div>
    </section>
  );
}
