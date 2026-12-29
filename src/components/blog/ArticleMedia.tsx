"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

export default function ArticleMedia({
  src,
  alt,
  caption,
  cover = false,
}: {
  src: string;
  alt: string;
  caption?: string;
  cover?: boolean;
}) {
  const reducedMotion = useReducedMotion();
  const radius = cover ? "rounded-[20px]" : "rounded-[16px]";

  return (
    <motion.figure
      className={`blog-article-media relative mx-auto w-full overflow-hidden ${radius} ${
        cover ? "max-w-[740px]" : "max-w-[600px]"
      }`}
      initial={reducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: reducedMotion ? 0 : 0.6, ease: "easeOut" }}
    >
      <div className={`relative aspect-[16/10] w-full overflow-hidden ${radius}`}>
        <Image
          src={src}
          alt={alt}
          fill
          priority={cover}
          sizes={cover ? "(max-width: 780px) calc(100vw - 40px), 740px" : "(max-width: 640px) calc(100vw - 40px), 600px"}
          className="object-cover"
        />
      </div>
      {caption && <figcaption className="mt-3 text-center">{caption}</figcaption>}
    </motion.figure>
  );
}
