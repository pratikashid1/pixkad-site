"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { servicesIntroCopy } from "../../../data/homeSections";
import styles from "./ServicesIntro.module.css";

export default function ServicesIntro() {
  const [animationsReady, setAnimationsReady] = useState(false);
  const reducedMotion = useReducedMotion() === true;
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const closingRef = useRef<HTMLParagraphElement>(null);

  const { scrollYProgress: headingProgress } = useScroll({
    target: headingRef,
    offset: ["start 0.95", "start 0.45"],
  });
  const { scrollYProgress: subtitleProgress } = useScroll({
    target: subtitleRef,
    offset: ["start 0.95", "start 0.45"],
  });
  const { scrollYProgress: buttonProgress } = useScroll({
    target: buttonRef,
    offset: ["start 0.95", "start 0.45"],
  });
  const { scrollYProgress: lineProgress } = useScroll({
    target: lineRef,
    offset: ["start 0.95", "start 0.45"],
  });
  const { scrollYProgress: closingProgress } = useScroll({
    target: closingRef,
    offset: ["start 0.95", "start 0.5"],
  });

  const headingOpacity = useTransform(headingProgress, [0, 1], [0.15, 1]);
  const subtitleOpacity = useTransform(subtitleProgress, [0, 1], [0, 1]);
  const buttonOpacity = useTransform(buttonProgress, [0, 1], [0, 1]);
  const lineScale = useTransform(lineProgress, [0, 1], [0, 1]);
  const closingOpacity = useTransform(closingProgress, [0, 1], [0.25, 1]);
  const animateScroll = animationsReady && !reducedMotion;

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setAnimationsReady(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <section
      id="services"
      className={styles.section}
      aria-labelledby="services-intro-heading"
    >
      <div className={styles.content}>
        <motion.h2
          id="services-intro-heading"
          ref={headingRef}
          className={styles.heading}
          style={{ opacity: animateScroll ? headingOpacity : 1 }}
        >
          {servicesIntroCopy.title}
        </motion.h2>
        <motion.p
          ref={subtitleRef}
          className={styles.subtitle}
          style={{ opacity: animateScroll ? subtitleOpacity : 1 }}
        >
          {servicesIntroCopy.subtitle}
        </motion.p>
        <motion.a
          ref={buttonRef}
          className={styles.button}
          href="#service-cards"
          style={{ opacity: animateScroll ? buttonOpacity : 1 }}
        >
          {servicesIntroCopy.buttonLabel}
        </motion.a>
        <motion.div
          ref={lineRef}
          className={styles.line}
          aria-hidden="true"
          style={{ scaleY: animateScroll ? lineScale : 1 }}
        />
        <motion.p
          ref={closingRef}
          className={styles.closing}
          style={{ opacity: animateScroll ? closingOpacity : 1 }}
        >
          {servicesIntroCopy.closingParagraph}
        </motion.p>
      </div>
    </section>
  );
}
