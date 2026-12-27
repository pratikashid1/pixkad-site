"use client";

import BookCallButton from "./BookCallButton";
import { site } from "@/content/site";

export default function BookCallFab() {
  return (
    <div className="fixed right-4 bottom-4 z-40 md:right-6 md:bottom-6">
      <BookCallButton href={site.bookingUrl} />
    </div>
  );
}
