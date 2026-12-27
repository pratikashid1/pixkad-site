"use client";

import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import { statWidgetContent, type StatWidget } from "../../../data/homeSections";
import styles from "./StatWidgets.module.css";

function Sparkle() {
  return (
    <svg viewBox="0 0 24 24" className={styles.sparkle} fill="none" aria-hidden="true">
      <path
        d="M12 1.5 14.3 9.7 22.5 12l-8.2 2.3L12 22.5l-2.3-8.2L1.5 12l8.2-2.3L12 1.5Z"
        fill="#ee3524"
      />
    </svg>
  );
}

function UxWidget() {
  return (
    <div className={`${styles.widget} ${styles.uxWidget}`} aria-hidden="true">
      <div className={styles.uxPill}>
        <span className={styles.sparkleCircle}>
          <Sparkle />
        </span>
        <span>{statWidgetContent.uxLabel}</span>
      </div>
    </div>
  );
}

function BadgeWidget() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reducedMotion = useReducedMotion() === true;
  const active = inView || reducedMotion;

  return (
    <div ref={ref} className={`${styles.widget} ${styles.badgeWidget}`} aria-hidden="true">
      <div className={styles.badge}>
        <svg className={styles.badgeRing} viewBox="0 0 110 110" fill="none">
          <motion.circle
            cx="55"
            cy="55"
            r="51"
            pathLength="1"
            stroke="#ee3524"
            strokeWidth="3"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: active ? 1 : 0 }}
            transition={{ duration: 1.6, ease: "easeInOut" }}
          />
        </svg>
        <motion.div
          className={styles.coil}
          animate={
            active && !reducedMotion
              ? { y: [0, -5, 0], rotate: [0, 8, 0] }
              : { y: 0, rotate: 0 }
          }
          transition={
            active && !reducedMotion
              ? { duration: 4, repeat: Infinity, ease: "easeInOut" }
              : { duration: 0 }
          }
        >
          {Array.from({ length: 6 }, (_, index) => (
            <span key={index} style={{ transform: `translate(-50%, -50%) rotate(${index * 30 - 75}deg)` }} />
          ))}
        </motion.div>
      </div>
    </div>
  );
}

const avatarColors = [
  "linear-gradient(135deg, #f3a982, #ae4a37)",
  "linear-gradient(135deg, #e5ce8c, #8c6a38)",
  "linear-gradient(135deg, color-mix(in srgb, var(--color-brand) 35%, white), color-mix(in srgb, var(--color-brand) 65%, black))",
  "linear-gradient(135deg, #baa5df, #695397)",
];

function AvatarWidget() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reducedMotion = useReducedMotion() === true;
  const active = inView || reducedMotion;

  return (
    <div ref={ref} className={`${styles.widget} ${styles.avatarWidget}`} aria-hidden="true">
      <motion.div
        className={styles.avatarPill}
        animate={{ width: active ? 210 : 48 }}
        transition={{ duration: reducedMotion ? 0 : 0.55, ease: "easeOut" }}
      >
        <span className={styles.rocket}>🚀</span>
        <span className={styles.avatarGroup}>
          {statWidgetContent.avatarInitials.map((initials, index) => (
            <motion.span
              key={initials}
              className={styles.avatar}
              style={{ background: avatarColors[index], zIndex: avatarColors.length - index }}
              initial={false}
              animate={
                active
                  ? { opacity: 1, scale: 1, y: 0 }
                  : { opacity: 0, scale: 0.5, y: 8 }
              }
              transition={{
                duration: reducedMotion ? 0 : 0.35,
                delay: active && !reducedMotion ? index * 0.15 : 0,
                ease: "backOut",
              }}
            >
              {initials}
            </motion.span>
          ))}
        </span>
      </motion.div>
    </div>
  );
}

function ChartCounter({ active, countTo }: { active: boolean; countTo: number }) {
  const reducedMotion = useReducedMotion() === true;
  const value = useMotionValue(0);
  const rounded = useTransform(value, (current) => Math.round(current));

  useEffect(() => {
    if (reducedMotion) {
      value.set(countTo);
      return;
    }
    const controls = animate(value, active ? countTo : 0, {
      duration: active ? 1.8 : 0.35,
      ease: "easeOut",
    });
    return () => controls.stop();
  }, [active, countTo, reducedMotion, value]);

  return <motion.span>{rounded}</motion.span>;
}

function ChartWidget({ number }: { number: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reducedMotion = useReducedMotion() === true;
  const active = inView || reducedMotion;
  const countTo = Number.parseInt(number.replace(/\D/g, ""), 10);

  return (
    <div ref={ref} className={`${styles.widget} ${styles.chartWidget}`} aria-hidden="true">
      <div className={styles.chartPill}>
        <span className={styles.chartBubble}>💪</span>
        <div className={styles.chartPanel}>
          <div className={styles.chartLabel}>
            <span className={styles.upDot}>↗</span>
            <span>{statWidgetContent.chartLabel}</span>
          </div>
          <strong>
            <ChartCounter active={active} countTo={countTo} />
            {statWidgetContent.chartSuffix}
          </strong>
          <svg viewBox="0 0 132 20" fill="none" className={styles.sparkline}>
            <motion.path
              d="M2 17 20 13 36 15 55 8 72 11 88 4 104 9 119 2 130 3"
              pathLength="1"
              stroke="#ee3524"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: active ? 1 : 0 }}
              transition={{ duration: reducedMotion ? 0 : 1.25, ease: "easeOut" }}
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

export default function StatWidgets({
  widget,
  number,
}: {
  widget: StatWidget;
  number: string;
}) {
  if (widget === "ux") return <UxWidget />;
  if (widget === "badge") return <BadgeWidget />;
  if (widget === "avatars") return <AvatarWidget />;
  return <ChartWidget number={number} />;
}
