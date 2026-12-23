"use client";

import { useEffect, useRef, useState } from "react";

export default function ThemeVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let timer: number | undefined;
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        timer = window.setInterval(() => setActive((value) => (value + 1) % 3), 3000);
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

  const designs = [
    "from-[#dfe6dc]",
    "from-[#ddd5f4]",
    "from-[#f3daa9]",
  ];

  return (
    <div ref={ref} className="p-5" aria-hidden="true">
      <div className="overflow-hidden rounded-2xl border border-line bg-[#ecece7] text-ink">
        <div className="flex h-8 items-center gap-1.5 border-b border-[#d3d3ce] px-3">
          <span className="h-2 w-2 rounded-full bg-[#b5b5b0]" />
          <span className="h-2 w-2 rounded-full bg-[#b5b5b0]" />
          <span className="h-2 w-2 rounded-full bg-[#b5b5b0]" />
        </div>
        <div className={`relative h-52 bg-gradient-to-br ${designs[active]} to-[#f7f7f2] transition-all duration-700`}>
          {[0, 1, 2].map((item) => (
            <div
              key={item}
              className={`absolute bottom-4 top-10 w-[28%] rounded-xl transition-all duration-700 ${
                active === item ? "scale-100 opacity-100" : "translate-y-4 scale-90 opacity-0"
              } ${item === 0 ? "left-[4%] bg-mint/70" : item === 1 ? "left-[36%] bg-violet/70" : "left-[68%] bg-amber/70"}`}
            >
              <div className="absolute bottom-3 left-3 h-16 w-[70%] rounded-t-full bg-[#282828]" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
