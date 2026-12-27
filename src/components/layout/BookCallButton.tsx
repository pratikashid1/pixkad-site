"use client";

import { ArrowUpRight } from "lucide-react";
import type { PointerEvent } from "react";
import styles from "./BookCallButton.module.css";

export default function BookCallButton({
  href,
  variant = "floating",
}: {
  href: string;
  variant?: "floating" | "inline";
}) {
  const moveFill = (e: PointerEvent<HTMLAnchorElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };

  return (
    <a
      href={href}
      className={`${styles.cta} ${variant === "inline" ? styles.inline : ""}`}
      onPointerEnter={moveFill}
      onPointerLeave={moveFill}
    >
      <span className={styles.fill} aria-hidden="true" />
      Book a call
      <ArrowUpRight size={18} aria-hidden />
    </a>
  );
}
