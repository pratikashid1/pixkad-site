"use client";

import { ArrowUpRight } from "lucide-react";
import FillButton from "@/components/ui/FillButton";
import { site } from "@/content/site";

export default function BookCallFab() {
  return (
    <div className="fixed right-4 bottom-4 z-40 md:right-6 md:bottom-6">
      <FillButton
        href={site.bookingUrl}
        className="bg-violet text-paper"
        fillClassName="bg-brand"
        sizeClassName="rounded-2xl px-5 py-4"
      >
        Book a call
        <ArrowUpRight size={18} aria-hidden />
      </FillButton>
    </div>
  );
}
