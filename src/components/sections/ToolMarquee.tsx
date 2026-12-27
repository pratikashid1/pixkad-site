"use client";

import { site } from "@/content/site";

export default function ToolMarquee() {
  const glyphFor = (index: number) => (
    <svg viewBox="0 0 64 64" className="h-10 w-10 text-mist" fill="none" aria-hidden="true">
      {[0, 1, 2, 3, 4, 5, 6, 7].map((part) => {
        const angle = (Math.PI * 2 * part) / 8;
        const x = 32 + Math.cos(angle) * 18;
        const y = 32 + Math.sin(angle) * 18;
        const size = 5 + (index % 3);
        return (
          <rect
            key={part}
            x={x - size / 2}
            y={y - size / 2}
            width={size}
            height={size}
            rx="2"
            transform={`rotate(${part * 45} ${x} ${y})`}
            fill={part % 2 === 0 ? "var(--color-mint)" : "#6d43f0"}
          />
        );
      })}
      <circle cx="32" cy="32" r={7 + (index % 4)} stroke="#f4f4f4" strokeWidth="2" />
    </svg>
  );

  const list = (
    <div className="flex shrink-0">
      {site.tools.map((tool, index) => (
        <div key={tool} className="w-52 shrink-0 px-2">
          <div className="flex h-52 flex-col items-center justify-between rounded-[24px] border border-line bg-surface p-5">
            {glyphFor(index)}
            <span className="text-xl font-medium">{tool}</span>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <section className="overflow-hidden border-y border-line py-16 md:py-24" aria-label="Tools and platforms">
      <div className="animate-marquee hover:[animation-play-state:paused] flex w-max motion-reduce:animate-none">
        {list}
        <div aria-hidden="true" className="flex shrink-0">
          {site.tools.map((tool, index) => (
            <div key={tool} className="w-52 shrink-0 px-2">
              <div className="flex h-52 flex-col items-center justify-between rounded-[24px] border border-line bg-surface p-5">
                {glyphFor(index)}
                <span className="text-xl font-medium">{tool}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
