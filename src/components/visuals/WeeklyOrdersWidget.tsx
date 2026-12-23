"use client";

import { useEffect, useRef, useState } from "react";

const values = [46, 58, 40, 72, 64, 82, 54];
const days = ["M", "T", "W", "T", "F", "S", "S"];

export default function WeeklyOrdersWidget() {
  const [active, setActive] = useState(4);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let timer: number | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        if (timer === undefined) {
          timer = window.setInterval(() => {
            setActive((value) => (value + 1) % values.length);
          }, 1200);
        }
      } else if (timer !== undefined) {
        window.clearInterval(timer);
        timer = undefined;
      }
    });
    observer.observe(element);

    return () => {
      observer.disconnect();
      if (timer !== undefined) window.clearInterval(timer);
    };
  }, []);

  return (
    <div ref={ref} className="w-[210px] rounded-2xl border border-line bg-surface p-4 shadow-[0_18px_50px_rgba(0,0,0,0.45)]">
      <div className="text-xs font-medium">Weekly orders</div>
      <div className="mt-5 flex h-[88px] items-end justify-between gap-2">
        {values.map((value, index) => (
          <div key={`${days[index]}-${index}`} className="flex flex-1 flex-col items-center gap-2">
            <div
              className={`w-full max-w-4 rounded-t-md transition-colors duration-300 ${
                index === active ? "bg-mint" : "bg-[#343434]"
              }`}
              style={{ height: `${value}px` }}
            >
              {index === active && <div className="h-2 w-full rounded-t-md bg-amber" />}
            </div>
            <span className="text-[8px] text-mist">{days[index]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
