"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import CardSpotlight from "@/components/CardSpotlight";
import styles from "./ServiceCard.module.css";

type ServiceCardProps = {
  id: string;
  title: string;
  description: string;
  variant:
    | "strategy"
    | "brand"
    | "apps"
    | "store"
    | "mobile"
    | "development";
  mobileOrder: number;
  children: ReactNode;
};

export default function ServiceCard({
  id,
  title,
  description,
  variant,
  mobileOrder,
  children,
}: ServiceCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const [animationsReady, setAnimationsReady] = useState(false);
  const inView = useInView(cardRef, { once: true, amount: 0.12 });
  const reducedMotion = useReducedMotion() === true;

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setAnimationsReady(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const animateEntrance = animationsReady && !reducedMotion;
  const variantClasses = {
    strategy: styles.strategy,
    brand: styles.brand,
    apps: styles.apps,
    store: styles.store,
    mobile: styles.mobile,
    development: styles.development,
  };
  const variantClass = variantClasses[variant];

  return (
    <motion.article
      ref={cardRef}
      className={`${styles.card} ${variantClass}`}
      aria-labelledby={`${id}-title`}
      initial={false}
      animate={
        animateEntrance && !inView
          ? { opacity: 0, y: 60 }
          : { opacity: 1, y: 0 }
      }
      transition={{ duration: 0.7, ease: "easeOut" }}
      style={{ order: mobileOrder }}
    >
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.content}>
        <header className={styles.header}>
          <h3 id={`${id}-title`} className={styles.title}>
            {title}
          </h3>
          <p className={styles.description}>{description}</p>
        </header>
        {children}
      </div>
      <CardSpotlight />
    </motion.article>
  );
}
