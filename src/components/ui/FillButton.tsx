"use client";

import Link from "next/link";
import { useRef, type PointerEvent, type ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  className?: string;
  fillClassName?: string;
  /** Padding and corner radius. Pass this instead of adding px/py to className. */
  sizeClassName?: string;
};

/** A colour circle grows from where the pointer enters and shrinks to where it leaves. */
export default function FillButton({
  href,
  children,
  className = "bg-surface-2 text-paper",
  fillClassName = "bg-violet",
  sizeClassName = "rounded-xl px-7 py-4",
}: Props) {
  const fill = useRef<HTMLSpanElement>(null);

  const moveFill = (e: PointerEvent<HTMLAnchorElement>) => {
    if (!fill.current) return;
    const box = e.currentTarget.getBoundingClientRect();
    fill.current.style.left = `${e.clientX - box.left}px`;
    fill.current.style.top = `${e.clientY - box.top}px`;
  };

  return (
    <Link
      href={href}
      onPointerEnter={moveFill}
      onPointerLeave={moveFill}
      className={`group relative isolate inline-flex items-center justify-center gap-3 overflow-hidden font-medium ${sizeClassName} ${className}`}
    >
      <span
        ref={fill}
        aria-hidden
        className={`pointer-events-none absolute -z-10 aspect-square w-[250%] -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full transition-transform duration-500 ease-out group-hover:scale-100 group-focus-visible:scale-100 ${fillClassName}`}
      />
      {children}
    </Link>
  );
}
