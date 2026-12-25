"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { proofHeadline, proofStats } from "../../../data/homeSections";
import StatWidgets from "./StatWidgets";
import styles from "./ProofSection.module.css";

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

function Character({
  character,
  index,
  count,
  progress,
  reducedMotion,
}: {
  character: string;
  index: number;
  count: number;
  progress: MotionValue<number>;
  reducedMotion: boolean;
}) {
  const opacity = useTransform(
    progress,
    [index / (count + 5), (index + 5) / (count + 5)],
    reducedMotion ? [1, 1] : [0, 1],
  );

  return (
    <motion.span className={styles.character} style={{ opacity }}>
      {character}
    </motion.span>
  );
}

function StatCard({
  number,
  description,
  widget,
  index,
  desktop,
  reducedMotion,
  animationsReady,
}: {
  number: string;
  description: string;
  widget: (typeof proofStats)[number]["widget"];
  index: number;
  desktop: boolean;
  reducedMotion: boolean;
  animationsReady: boolean;
}) {
  const cardRef = useRef<HTMLElement>(null);
  const inView = useInView(cardRef, { amount: 0.25 });
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "start 0.6"],
  });
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [120, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.92, 1]);
  const rotate = useTransform(scrollYProgress, [0, 1], [index % 2 === 0 ? -8 : 8, 0]);

  return (
    <article
      ref={cardRef}
      className={`${styles.cardWrapper} ${index % 2 === 1 ? styles.rightColumn : ""}`}
    >
      <motion.div
        className={styles.card}
        style={
          !animationsReady
            ? undefined
            : reducedMotion
            ? { opacity: 1, y: 0, scale: 1, rotate: 0 }
            : desktop
              ? { opacity, y, scale, rotate }
              : undefined
        }
        animate={
          animationsReady && !desktop && !reducedMotion
            ? { opacity: inView ? 1 : 0, y: inView ? 0 : 40 }
            : undefined
        }
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <StatWidgets widget={widget} number={number} />
        <div className={styles.cardCopy}>
          <p className={styles.number}>{number}</p>
          <p className={styles.description}>{description}</p>
        </div>
      </motion.div>
    </article>
  );
}

export default function ProofSection() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [animationsReady, setAnimationsReady] = useState(false);
  const desktop = useMediaQuery("(min-width: 1024px)");
  const tabletUp = useMediaQuery("(min-width: 768px)");
  const reducedMotion = useReducedMotion() === true;
  const { scrollYProgress } = useScroll({
    target: headingRef,
    offset: ["start 0.9", "start 0.25"],
  });
  const mobileOpacity = useTransform(scrollYProgress, [0, 1], [0.25, 1]);
  const words = proofHeadline.split(" ");
  const characterCount = Array.from(proofHeadline).filter((character) => character !== " ").length;
  let characterIndex = 0;

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setAnimationsReady(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <section className={styles.section} aria-labelledby="proof-heading">
      <motion.h2
        id="proof-heading"
        ref={headingRef}
        className={styles.headline}
        aria-label={proofHeadline}
        style={
          !animationsReady || tabletUp
            ? undefined
            : { opacity: reducedMotion ? 1 : mobileOpacity }
        }
      >
        {animationsReady && tabletUp ? (
          <span className={styles.splitHeadline} aria-hidden="true">
            {words.map((word, wordIndex) => (
              <span className={styles.word} key={`${word}-${wordIndex}`}>
                {Array.from(word).map((character) => {
                  const index = characterIndex++;
                  return (
                    <Character
                      key={`${index}-${character}`}
                      character={character}
                      index={index}
                      count={characterCount}
                      progress={scrollYProgress}
                      reducedMotion={reducedMotion}
                    />
                  );
                })}
              </span>
            ))}
          </span>
        ) : (
          proofHeadline
        )}
      </motion.h2>
      <div className={styles.grid}>
        {proofStats.map((stat, index) => (
          <StatCard
            key={stat.number}
            {...stat}
            index={index}
            desktop={desktop}
            reducedMotion={reducedMotion}
            animationsReady={animationsReady}
          />
        ))}
      </div>
    </section>
  );
}
