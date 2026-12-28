"use client";

import { Star } from "lucide-react";
import { site } from "@/content/site";

function ReviewStars({
  rating,
  labelled = false,
}: {
  rating: number;
  labelled?: boolean;
}) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating - fullStars >= 0.5;

  return (
    <div
      className="mt-1 flex gap-0.5 text-amber"
      aria-label={labelled ? `${rating} out of 5 stars` : undefined}
      aria-hidden={!labelled}
    >
      {Array.from({ length: 5 }, (_, index) => {
        if (index < fullStars) {
          return <Star key={index} size={12} fill="currentColor" aria-hidden="true" />;
        }
        if (hasHalfStar && index === fullStars) {
          return (
            <span key={index} className="relative h-3 w-3" aria-hidden="true">
              <Star className="absolute inset-0 text-[#d8d8d8]" size={12} fill="none" />
              <span className="absolute inset-y-0 left-0 w-1/2 overflow-hidden">
                <Star size={12} fill="currentColor" />
              </span>
            </span>
          );
        }
        return <Star key={index} className="text-[#d8d8d8]" size={12} fill="none" aria-hidden="true" />;
      })}
    </div>
  );
}

export default function Reviews() {
  const cards = (
    <div className="flex shrink-0">
      {site.reviews.map((review) => (
        <article
          key={`${review.name}-${review.quote}`}
          tabIndex={0}
          className="mx-2 flex h-[260px] w-[360px] shrink-0 flex-col rounded-[24px] border border-[#d8d8d8] bg-paper p-6 transition-colors duration-300 hover:bg-ink hover:text-paper focus-visible:bg-ink focus-visible:text-paper md:w-[420px]"
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="font-medium">{review.name}</p>
              <p className="mt-1 text-xs text-mist">{review.role}</p>
            </div>
            <div className="text-right">
              <p className="text-3xl font-medium">{review.rating.toFixed(1)}</p>
              <ReviewStars rating={review.rating} labelled />
            </div>
          </div>
          <blockquote className="mt-auto text-lg leading-relaxed">
            &ldquo;{review.quote}&rdquo;
          </blockquote>
        </article>
      ))}
    </div>
  );

  return (
    <section className="overflow-hidden py-20 md:py-32">
      <div className="px-6 md:px-10">
        <h2 className="mx-auto max-w-[1200px] text-[clamp(2.25rem,5vw,4.75rem)] font-medium leading-[1.02] tracking-tight">
          What clients say
        </h2>
      </div>

      <div className="group mt-12 overflow-hidden" tabIndex={0} aria-label="Client reviews">
        <div className="flex w-max animate-marquee motion-reduce:animate-none group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]">
          {cards}
          <div aria-hidden="true" className="flex shrink-0">
            {site.reviews.map((review) => (
              <article
                key={`${review.name}-${review.quote}-copy`}
                className="mx-2 flex h-[260px] w-[360px] shrink-0 flex-col rounded-[24px] border border-[#d8d8d8] bg-paper p-6 md:w-[420px]"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-medium">{review.name}</p>
                    <p className="mt-1 text-xs text-mist">{review.role}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-medium">{review.rating.toFixed(1)}</p>
                    <ReviewStars rating={review.rating} />
                  </div>
                </div>
                <blockquote className="mt-auto text-lg leading-relaxed">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
