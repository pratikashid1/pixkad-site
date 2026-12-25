"use client";

import { useEffect, useRef, useState } from "react";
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
  const inView = useInView(rowRef, { amount: 0.15 });
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start end", "end start"],
  });
  const cardRotate = useTransform(scrollYProgress, [0, 0.5, 1], [-10, -2, 8]);
  const cardOpacity = useTransform(
    scrollYProgress,
    [0.1, 0.35, 0.65, 0.9],
    [0.2, 1, 1, 0.2],
  );
  const cardY = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const shapeY = useTransform(scrollYProgress, [0, 1], [22, -22]);
  const titleOpacity = useTransform(
    scrollYProgress,
    [0.1, 0.35, 0.65, 0.9],
    [0.05, 1, 1, 0.05],
  );
  const paragraphOpacity = useTransform(
    scrollYProgress,
    [0.1, 0.35, 0.65, 0.9],
    [0.05, 1, 1, 0.05],
  );
  const highlightOpacity = useTransform(
    scrollYProgress,
    [0.1, 0.35, 0.65, 0.9],
    [0.05, 1, 1, 0.05],
  );
  const mockupStyle = reducedMotion
    ? { opacity: 1, y: 0, rotate: 0, scale: 1 }
    : desktop
      ? { opacity: cardOpacity, y: cardY, rotate: cardRotate, scale: 1 }
      : undefined;
  const textStyle = (opacity: typeof titleOpacity) =>
    !animationsReady || reducedMotion || !desktop ? undefined : { opacity };

  return (
    <article ref={rowRef} className={styles.stageRow}>
      <div className={styles.stageCopy}>
        <motion.h3 style={textStyle(titleOpacity)}>{stage.title}</motion.h3>
        <motion.p className={styles.paragraph} style={textStyle(paragraphOpacity)}>
          {stage.paragraph}
        </motion.p>
        <motion.p className={styles.highlight} style={textStyle(highlightOpacity)}>
          <strong>{stage.highlightLead}</strong>
          {stage.highlightText}
        </motion.p>
      </div>
      <div className={styles.visualBand}>
        <motion.div
          className={styles.decorativeShape}
          aria-hidden="true"
          style={
            animationsReady && desktop && !reducedMotion
              ? { y: shapeY, rotate: 10 }
              : { rotate: 10 }
          }
        />
        <motion.div
          className={styles.screenCard}
          style={animationsReady ? mockupStyle : undefined}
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
      </div>
    </article>
  );
}

export default function StagesSection() {
  const introRef = useRef<HTMLDivElement>(null);
  const [animationsReady, setAnimationsReady] = useState(false);
  const desktop = useMediaQuery("(min-width: 1024px)");
  const reducedMotion = useReducedMotion() === true;
  const { scrollYProgress } = useScroll({
    target: introRef,
    offset: ["start 0.9", "start 0.25"],
  });
  const introOpacity = useTransform(scrollYProgress, [0, 1], [0.3, 1]);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setAnimationsReady(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <section className={styles.section} aria-labelledby="stages-heading">
      <motion.header
        ref={introRef}
        className={styles.intro}
        style={
          animationsReady
            ? { opacity: reducedMotion ? 1 : introOpacity }
            : undefined
        }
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
