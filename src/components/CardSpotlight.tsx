"use client";

import { useEffect, useRef } from "react";

export default function CardSpotlight() {
  const glowRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const glow = glowRef.current;
    const card = glow?.parentElement;
    if (!glow || !card) return;

    const now = { x: 0, y: 0 };
    const goal = { x: 0, y: 0 };
    let frame = 0;

    const tick = () => {
      now.x += (goal.x - now.x) * 0.08;
      now.y += (goal.y - now.y) * 0.08;
      glow.style.setProperty("--x", `${now.x}px`);
      glow.style.setProperty("--y", `${now.y}px`);
      const moving = Math.abs(goal.x - now.x) + Math.abs(goal.y - now.y) > 0.5;
      frame = moving ? requestAnimationFrame(tick) : 0;
    };

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const box = card.getBoundingClientRect();
      goal.x = e.clientX - box.left;
      goal.y = e.clientY - box.top;
      if (!glow.dataset.on) {
        now.x = goal.x;
        now.y = goal.y;
        glow.dataset.on = "true";
      }
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const leave = () => {
      delete glow.dataset.on;
    };

    card.addEventListener("pointermove", move);
    card.addEventListener("pointerleave", leave);

    return () => {
      card.removeEventListener("pointermove", move);
      card.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <span ref={glowRef} className="card-glow" aria-hidden="true" />
      <span className="card-orbit" aria-hidden="true" />
    </>
  );
}
