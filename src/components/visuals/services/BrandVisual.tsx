"use client";

import { useEffect, useRef, useState } from "react";

export default function BrandVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(3);

  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: number | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        timer = window.setInterval(() => setActive((value) => (value + 3) % 8), 1000);
      } else if (timer) {
        window.clearInterval(timer);
        timer = undefined;
      }
    });
    observer.observe(element);

    return () => {
      observer.disconnect();
      if (timer) window.clearInterval(timer);
    };
  }, []);

  const colors = ["bg-violet", "bg-mint", "bg-amber", "bg-[#f094ba]", "bg-blue", "bg-[#efeee8]", "bg-mint", "bg-violet"];
  return (
    <div ref={ref} className="grid h-64 grid-cols-4 grid-rows-2 gap-2 p-3" aria-hidden="true">
      {colors.map((color, index) => (
        <div
          key={index}
          className={`relative flex items-center justify-center rounded-2xl border transition-all duration-500 ${
            active === index ? "border-paper scale-95 " + color : "border-line bg-surface"
          }`}
        >
          {index % 3 === 0 ? (
            <div className="h-9 w-9 rotate-45 rounded-lg border-2 border-current opacity-70" />
          ) : index % 3 === 1 ? (
            <div className="h-10 w-10 rounded-full border-[5px] border-current border-r-transparent opacity-70" />
          ) : (
            <div className="h-10 w-10 rounded-[12px] bg-current opacity-70" />
          )}
        </div>
      ))}
    </div>
  );
}
