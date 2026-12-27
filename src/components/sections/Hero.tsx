"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import s from "./Hero.module.css";

const bars = (n: number) =>
  Array.from({ length: n }, (_, i) => <i key={i} />);

export default function Hero() {
  const ref = useRef<HTMLElement>(null);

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
          <div className={s.row}>
            <span>Shopify sales</span>
            <span className={s.live}>● Live</span>
          </div>
          <strong className={s.total}>$128,430</strong>
          <div className={s.stats}>
            <span>
              Orders<b>1,284</b>
            </span>
            <span>
              Conversion<b>3.8%</b>
            </span>
            <span>
              Avg. order<b>$100</b>
            </span>
          </div>
          <div className={`${s.bars} ${s.chart}`}>{bars(12)}</div>
        </div>
      </div>
    </section>
  );
}
