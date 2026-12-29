"use client";

import { Minus, Plus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ScrollTrigger } from "@/lib/gsap";
import { site } from "@/content/site";

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const refreshTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (refreshTimer.current !== null) {
        window.clearTimeout(refreshTimer.current);
      }
    };
  }, []);

  const toggle = (index: number) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  const refreshAfterTransition = () => {
    if (refreshTimer.current !== null) {
      window.clearTimeout(refreshTimer.current);
    }
    refreshTimer.current = window.setTimeout(() => {
      ScrollTrigger.refresh();
      refreshTimer.current = null;
    }, 450);
  };

  return (
    <section id="questions-and-answers" className="px-6 py-20 md:px-10 md:py-32">
      <div className="mx-auto grid max-w-[1200px] gap-10 md:grid-cols-[0.8fr_1.2fr]">
        <h2 className="text-[clamp(2.25rem,5vw,4.75rem)] font-medium leading-[1.02] tracking-tight">
          Questions and answers
        </h2>

        <div className="border-t border-line">
          {site.faqs.map((faq, index) => {
            const open = openIndex === index;
            const answerId = `faq-answer-${index}`;
            return (
              <div key={faq.q} className="border-b border-line">
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-6 py-6 text-left text-base font-medium md:py-7 md:text-lg"
                  aria-expanded={open}
                  aria-controls={answerId}
                  onClick={() => toggle(index)}
                >
                  <span>{faq.q}</span>
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line"
                    aria-hidden="true"
                  >
                    {open ? <Minus size={16} /> : <Plus size={16} />}
                  </span>
                </button>
                <div
                  id={answerId}
                  aria-hidden={!open}
                  className={`grid overflow-hidden transition-[grid-template-rows] duration-450 ease-out ${
                    open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                  onTransitionEnd={refreshAfterTransition}
                  inert={!open}
                >
                  <div className="min-h-0">
                    <p className="max-w-xl pb-6 text-sm leading-relaxed text-mist md:pb-7 md:text-base">
                      {faq.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
