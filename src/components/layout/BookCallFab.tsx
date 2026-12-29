"use client";

import BookCallButton, { FIVERR_GIG_URL } from "./BookCallButton";

export default function BookCallFab() {
  return (
    <div className="fixed right-4 bottom-4 z-40 md:right-6 md:bottom-6">
      <BookCallButton href={FIVERR_GIG_URL} label="Order now" />
    </div>
  );
}
