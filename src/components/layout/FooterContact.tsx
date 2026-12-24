"use client";

import Link from "next/link";
import type { PointerEvent } from "react";
import { site } from "@/content/site";
import s from "./FooterContact.module.css";

function follow(e: PointerEvent<HTMLAnchorElement>) {
  if (e.pointerType !== "mouse") return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = Math.min(Math.max(e.clientX - r.left, 0), r.width);
  const y = Math.min(Math.max(e.clientY - r.top, 0), r.height);
  const out = e.type === "pointerleave";
  el.style.setProperty("--x", `${x}px`);
  el.style.setProperty("--y", `${y}px`);
  el.style.setProperty("--mx", `${out ? 0 : (x - r.width / 2) * 0.12}px`);
  el.style.setProperty("--my", `${out ? 0 : (y - r.height / 2) * 0.12}px`);
}

export default function FooterContact() {
  return (
    <div className={s.wrap}>
      <a className={s.email} href={`mailto:${site.email}`}>
        {site.email}
      </a>
      <div className={s.socials}>
        {site.socials.map((social) => (
          <Link
            key={social.label}
            href={social.href}
            aria-label={social.label}
            className={s.social}
            onPointerEnter={follow}
            onPointerMove={follow}
            onPointerLeave={follow}
          >
            <span className={s.fill} aria-hidden="true" />
            {social.label === "Instagram" && (
              <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none">
                <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="2" />
                <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
              </svg>
            )}
            {social.label === "LinkedIn" && <span className="text-lg font-bold">in</span>}
            {social.label === "Behance" && <span className="text-base font-bold">Be</span>}
            {social.label === "X" && <span className="text-lg font-medium">X</span>}
          </Link>
        ))}
      </div>
    </div>
  );
}
