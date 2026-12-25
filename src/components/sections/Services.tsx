"use client";

import { site } from "@/content/site";
import StrategyVisual from "@/components/visuals/services/StrategyVisual";
import BrandVisual from "@/components/visuals/services/BrandVisual";
import ThemeVisual from "@/components/visuals/services/ThemeVisual";
import AppsVisual from "@/components/visuals/services/AppsVisual";
import MobileVisual from "@/components/visuals/services/MobileVisual";
import DevelopmentVisual from "@/components/visuals/services/DevelopmentVisual";

const visuals = [StrategyVisual, BrandVisual, ThemeVisual, AppsVisual, MobileVisual, DevelopmentVisual];

export default function Services() {
  return (
    <section className="bg-ink px-6 pb-20 md:px-10 md:pb-32">
      <div className="mx-auto max-w-[1200px]">
        <div id="service-cards" className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
          {site.services.map((service, index) => {
            const Visual = visuals[index];
            return (
              <article
                key={service.id}
                className={`service-card group relative isolate overflow-hidden rounded-[24px] border border-line bg-ink text-center transition-[border-color] duration-300 hover:border-[#555] ${
                  index % 2 === 1 ? "md:mt-20" : ""
                }`}
              >
                <div className="px-6 pt-8 md:px-10 md:pt-10">
                  <h3 className="text-2xl font-medium md:text-3xl">{service.title}</h3>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-mist">
                    {service.text}
                  </p>
                </div>
                <Visual />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
