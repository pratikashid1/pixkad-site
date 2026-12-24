"use client";

import FillButton from "@/components/ui/FillButton";
import { site } from "@/content/site";
import SalesTrendWidget from "@/components/visuals/SalesTrendWidget";
import WeeklyOrdersWidget from "@/components/visuals/WeeklyOrdersWidget";
import CheckoutWidget from "@/components/visuals/CheckoutWidget";

export default function Cta() {
  return (
    <section id="contact" className="px-6 py-20 md:px-10 md:py-32">
      <div
        className="relative mx-auto max-w-[1200px] overflow-hidden rounded-[32px] border border-line bg-surface px-6 py-16 md:px-12 md:py-20"
        style={{
          backgroundImage:
            "linear-gradient(120deg, transparent 20%, rgba(255,255,255,0.035) 42%, transparent 64%)",
          backgroundSize: "220% 100%",
        }}
      >
        <div className="relative z-10 max-w-xl">
          <h2 className="text-[clamp(2.75rem,6vw,5.75rem)] font-medium leading-[1.02] tracking-tight">
            Build your store with us
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-mist md:text-base">
            A clear plan, thoughtful design and a Shopify build ready to grow.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <FillButton
              href={`mailto:${site.email}`}
              className="bg-brand text-paper"
              fillClassName="bg-violet"
              sizeClassName="rounded-xl px-6 py-4"
            >
              Write to us
            </FillButton>
            <FillButton
              href={site.bookingUrl}
              className="bg-surface-2 text-paper"
              fillClassName="bg-violet"
              sizeClassName="rounded-xl px-6 py-4"
            >
              Book a call
            </FillButton>
          </div>
        </div>

        <div aria-hidden="true" className="absolute right-[-70px] top-[-30px] hidden scale-[0.7] lg:block">
          <div className="relative h-[420px] w-[430px]">
            <div className="absolute left-0 top-20 rotate-[-5deg]">
              <SalesTrendWidget />
            </div>
            <div className="absolute right-0 top-0 rotate-[5deg]">
              <WeeklyOrdersWidget />
            </div>
            <div className="absolute bottom-0 right-12 rotate-[-3deg]">
              <CheckoutWidget />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
