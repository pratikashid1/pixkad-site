"use client";

import { useEffect, useRef, useState } from "react";
import type { RefObject } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { growthStages, stagesIntro } from "../../../data/homeSections";
import StageMockups from "./StageMockups";
import styles from "./StagesSection.module.css";

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);
    const update = () => setMatches(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [query]);

  return matches;
}

function useViewportMask(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    let frame = 0;
    let inView = false;
    const update = () => {
      if (!inView) return;
      const top = element.getBoundingClientRect().top;
      element.style.setProperty("--top", `${top}px`);
      frame = window.requestAnimationFrame(update);
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) {
          cancelAnimationFrame(frame);
          frame = window.requestAnimationFrame(update);
        } else {
          cancelAnimationFrame(frame);
          frame = 0;
        }
      },
      { rootMargin: "20% 0px 20% 0px" },
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [ref]);
}

function StageRow({
  stage,
  reducedMotion,
  desktop,
  animationsReady,
}: {
  stage: (typeof growthStages)[number];
  reducedMotion: boolean;
  desktop: boolean;
  animationsReady: boolean;
}) {
  const rowRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rowRef, { amount: 0.15 });
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start end", "end start"],
  });
  const textY = useTransform(scrollYProgress, [0, 1], ["-40vh", "40vh"]);
  const mockupY = useTransform(scrollYProgress, [0, 1], ["-40vh", "40vh"]);
  const frontRotate = useTransform(scrollYProgress, [0, 1], [-12, 12]);
  const frontOpacity = useTransform(
    scrollYProgress,
    [0.22, 0.42, 0.68, 0.86],
    [0, 1, 1, 0.2],
  );
  const backRotate = useTransform(scrollYProgress, [0, 1], [-16, 16]);
  useViewportMask(textRef);

  return (
    <article ref={rowRef} className={styles.stageRow}>
      <motion.div
        ref={textRef}
        className={`${styles.stageCopy} ${
          desktop && !reducedMotion ? styles.viewportMask : ""
        }`}
        style={
          desktop && !reducedMotion && animationsReady
            ? { y: textY }
            : undefined
        }
      >
        <h3>{stage.title}</h3>
        <p className={styles.paragraph}>
          {stage.paragraph}
        </p>
        <p className={styles.highlight}>
          <strong>{stage.highlightLead}</strong>
          {stage.highlightText}
        </p>
      </motion.div>
      <div className={styles.visualBand}>
        <motion.div
          className={styles.mockupGroup}
          style={
            desktop && !reducedMotion && animationsReady
              ? { y: mockupY }
              : undefined
          }
        >
          <motion.div
            className={styles.backCard}
            aria-hidden="true"
            style={
              desktop && !reducedMotion
                ? { rotate: backRotate }
                : { rotate: 0 }
            }
          />
          <motion.div
            className={styles.screenCard}
            style={
              desktop
                ? reducedMotion
                  ? { opacity: 1, rotate: 0 }
                  : { opacity: frontOpacity, rotate: frontRotate }
                : undefined
            }
            initial={false}
            animate={
              animationsReady && !desktop && !reducedMotion
                ? { opacity: inView ? 1 : 0, scale: inView ? 1 : 0.96 }
                : undefined
            }
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <StageMockups variant={stage.mockup} image={stage.image} />
          </motion.div>
        </motion.div>
      </div>
    </article>
  );
}

export default function StagesSection() {
  const introRef = useRef<HTMLDivElement>(null);
  const [animationsReady, setAnimationsReady] = useState(false);
  const desktop = useMediaQuery("(min-width: 1024px)");
  const reducedMotion = useReducedMotion() === true;
  useViewportMask(introRef);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setAnimationsReady(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <section className={styles.section} aria-labelledby="stages-heading">
      <motion.header
        ref={introRef}
        className={`${styles.intro} ${
          desktop && !reducedMotion ? styles.viewportMask : ""
        }`}
      >
        <h2 id="stages-heading">{stagesIntro.title}</h2>
        <p>{stagesIntro.subtitle}</p>
      </motion.header>
      <div className={styles.stages}>
        {growthStages.map((stage) => (
          <StageRow
            key={stage.title}
            stage={stage}
            desktop={desktop}
            reducedMotion={reducedMotion}
            animationsReady={animationsReady}
          />
        ))}
      </div>
    </section>
  );
}
