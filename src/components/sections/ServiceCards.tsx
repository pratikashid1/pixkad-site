"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import {
  ArrowRight,
  Check,
  Code2,
  Package,
  ShoppingBag,
  Store,
  Truck,
} from "lucide-react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";
import {
  serviceCardSlots,
  storeMockupScreens,
} from "../../../data/serviceCards";
import ServiceCard from "./ServiceCard";
import styles from "./ServiceCards.module.css";

const dummyBrands = [
  { mark: "orbit", name: "NOVA" },
  { mark: "arch", name: "ARC" },
  { mark: "pulse", name: "PULSE" },
  { mark: "cube", name: "CUBE" },
  { mark: "leaf", name: "MINT" },
  { mark: "spark", name: "VELA" },
  { mark: "kite", name: "KITE" },
  { mark: "ring", name: "MONO" },
];

const highlightColors = ["#ee3524", "#8148f5", "#ec1889", "var(--color-mint)"];
const weekdays = ["M", "T", "W", "T", "F", "S", "S"];
const dates = Array.from({ length: 14 }, (_, index) => index + 1);

const screenRoles = [
  {
    x: 73,
    y: 282,
    scaleX: 230 / 274,
    scaleY: 161 / 177,
    opacity: 1,
    zIndex: 3,
  },
  { x: 95, y: 199, scaleX: 1, scaleY: 1, opacity: 0.25, zIndex: 1 },
  {
    x: 128,
    y: 384,
    scaleX: 196 / 274,
    scaleY: 100 / 177,
    opacity: 0.25,
    zIndex: 2,
  },
];

type TileGlow = {
  color: string;
  token: number;
};

type ActiveTiles = Record<string, TileGlow>;

function BrandMark({ kind }: { kind: string }) {
  return (
    <svg className={styles.brandMark} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      {kind === "orbit" && (
        <>
          <circle cx="20" cy="20" r="12" stroke="currentColor" strokeWidth="2" />
          <circle cx="20" cy="20" r="5" fill="currentColor" />
          <path d="M8 20h24" stroke="currentColor" strokeWidth="1.5" />
        </>
      )}
      {kind === "arch" && (
        <path d="M7 31V17C7 9.8 12.8 4 20 4s13 5.8 13 13v14M13 31V17c0-3.9 3.1-7 7-7s7 3.1 7 7v14" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
      )}
      {kind === "pulse" && (
        <path d="M4 22h7l4-10 6 18 5-12h10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      )}
      {kind === "cube" && (
        <>
          <path d="m20 5 13 7.5v15L20 35 7 27.5v-15L20 5Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="m7 12.5 13 7.5 13-7.5M20 20v15" stroke="currentColor" strokeWidth="2" />
        </>
      )}
      {kind === "leaf" && (
        <>
          <path d="M31 7C18 8 8 14 8 25c0 5 4 8 9 8 11 0 15-12 14-26Z" stroke="currentColor" strokeWidth="2" />
          <path d="M10 31c7-7 13-12 21-20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </>
      )}
      {kind === "spark" && (
        <path d="m20 4 3.8 10.2L34 18l-10.2 3.8L20 32l-3.8-10.2L6 18l10.2-3.8L20 4Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      )}
      {kind === "kite" && (
        <path d="M20 4 32 18 20 36 8 18 20 4Zm0 0v32M8 18h24" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      )}
      {kind === "ring" && (
        <>
          <circle cx="20" cy="20" r="13" stroke="currentColor" strokeWidth="2" />
          <circle cx="20" cy="20" r="7" stroke="currentColor" strokeWidth="2" />
          <circle cx="20" cy="20" r="2" fill="currentColor" />
        </>
      )}
    </svg>
  );
}

function StrategyDiagram() {
  return (
    <div className={styles.strategyDiagram} aria-hidden="true">
      <svg viewBox="0 0 270 270" role="presentation">
        <defs>
          <path
            id="strategy-orbit-path"
            d="M135 7 A128 128 0 1 1 135 263 A128 128 0 1 1 135 7"
          />
        </defs>
        <g className={styles.outerOrbit}>
          <circle
            cx="135"
            cy="135"
            r="128"
            fill="none"
            stroke="#333"
            strokeWidth="1"
          />
          <circle cx="135" cy="7" r="3.5" fill="#0f0f0f" stroke="#777" />
          <circle cx="246" cy="199" r="3.5" fill="#0f0f0f" stroke="#777" />
          <circle cx="24" cy="199" r="3.5" fill="#0f0f0f" stroke="#777" />
          <text fill="#777" fontSize="18">
            <textPath href="#strategy-orbit-path" startOffset="8%">
              Product
            </textPath>
          </text>
          <text fill="#777" fontSize="18">
            <textPath href="#strategy-orbit-path" startOffset="41%">
              Customer
            </textPath>
          </text>
          <text fill="#777" fontSize="18">
            <textPath href="#strategy-orbit-path" startOffset="77%">
              Brand
            </textPath>
          </text>
        </g>
        <g className={styles.arcOrbit}>
          <circle
            cx="135"
            cy="135"
            r="80"
            fill="none"
            stroke="#ee3524"
            strokeWidth="11"
            strokeDasharray="112 391"
            strokeLinecap="round"
            transform="rotate(-90 135 135)"
          />
          <circle
            cx="135"
            cy="135"
            r="80"
            fill="none"
            stroke="#fdd535"
            strokeWidth="11"
            strokeDasharray="112 391"
            strokeLinecap="round"
            transform="rotate(30 135 135)"
          />
          <circle
            cx="135"
            cy="135"
            r="80"
            fill="none"
            stroke="#753cf6"
            strokeWidth="11"
            strokeDasharray="112 391"
            strokeLinecap="round"
            transform="rotate(150 135 135)"
          />
        </g>
        <circle
          cx="135"
          cy="135"
          r="68"
          fill="none"
          stroke="#222"
          strokeWidth="1"
        />
        <circle
          cx="135"
          cy="135"
          r="58"
          fill="none"
          stroke="#222"
          strokeWidth="1"
        />
        <rect x="44" y="110" width="182" height="50" rx="25" fill="#141212" />
        <text
          x="135"
          y="141"
          fill="#fff"
          fontSize="20"
          textAnchor="middle"
          fontFamily="inherit"
        >
          Store Strategy
        </text>
      </svg>
    </div>
  );
}

function BrandMarquee() {
  const prefersReducedMotion = useReducedMotion() === true;
  const [activeTiles, setActiveTiles] = useState<ActiveTiles>({});

  useEffect(() => {
    if (prefersReducedMotion) return;

    const timeouts = new Set<number>();
    let token = 0;
    const interval = window.setInterval(() => {
      const row = Math.floor(Math.random() * 2);
      const tile = Math.floor(Math.random() * dummyBrands.length);
      const key = `${row}-${tile}`;
      const nextToken = ++token;
      const color =
        highlightColors[Math.floor(Math.random() * highlightColors.length)];

      setActiveTiles((current) => ({
        ...current,
        [key]: { color, token: nextToken },
      }));

      let timeout = 0;
      timeout = window.setTimeout(() => {
        setActiveTiles((current) => {
          if (current[key]?.token !== nextToken) return current;
          const next = { ...current };
          delete next[key];
          return next;
        });
        timeouts.delete(timeout);
      }, 1500);
      timeouts.add(timeout);
    }, 1200);

    return () => {
      window.clearInterval(interval);
      timeouts.forEach((timeout) => window.clearTimeout(timeout));
    };
  }, [prefersReducedMotion]);

  return (
    <div className={styles.marquee} aria-hidden="true">
      {[0, 1].map((row) => (
        <div className={styles.marqueeRow} key={row}>
          <div
            className={`${styles.marqueeTrack} ${
              row === 0 ? styles.moveLeft : styles.moveRight
            }`}
          >
            {[0, 1].map((copy) => (
              <div className={styles.marqueeGroup} key={copy}>
                {dummyBrands.map((brand, tile) => {
                  const glow = prefersReducedMotion
                    ? undefined
                    : activeTiles[`${row}-${tile}`];
                  return (
                    <div
                      className={`${styles.tile}${glow ? ` ${styles.tileLit}` : ""}`}
                      key={tile}
                      style={
                        glow
                          ? { backgroundColor: glow.color, color: "#fff" }
                          : undefined
                      }
                    >
                      <span className={styles.brandLogo} aria-hidden="true">
                        <BrandMark kind={brand.mark} />
                        <span className={styles.brandName}>{brand.name}</span>
                      </span>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function FloatWidget({
  active,
  className,
  delay,
  distance = 6,
  duration = 3.4,
  children,
}: {
  active: boolean;
  className: string;
  delay: number;
  distance?: number;
  duration?: number;
  children: ReactNode;
}) {
  const reducedMotion = useReducedMotion() === true;

  return (
    <motion.div
      className={className}
      initial={false}
      animate={active ? { y: [0, -distance, 0] } : { y: 0 }}
      transition={
        reducedMotion
          ? { duration: 0 }
          : active
          ? {
              duration,
              delay,
              repeat: Infinity,
              ease: "easeInOut",
            }
          : { duration: 0.25, ease: "easeOut" }
      }
    >
      {children}
    </motion.div>
  );
}

function AppsAutomationVisual() {
  const stageRef = useRef<HTMLDivElement>(null);
  const inView = useInView(stageRef, { amount: 0.1 });
  const reducedMotion = useReducedMotion() === true;
  const active = inView && !reducedMotion;
  const [calendarWeek, setCalendarWeek] = useState(0);

  useEffect(() => {
    if (!active) return;
    const interval = window.setInterval(() => {
      setCalendarWeek((week) => (week + 1) % 2);
    }, 2500);
    return () => window.clearInterval(interval);
  }, [active]);

  return (
    <div ref={stageRef} className={styles.appsStage} aria-hidden="true">
      <div className={styles.appsArtboard}>
        <FloatWidget
          active={active}
          className={styles.dailyWidget}
          delay={0}
        >
          <div className={styles.dailyGoal}>
            <div className={styles.dailyCopy}>
              <span>Daily orders</span>
              <strong>11/15 packed</strong>
              <span className={styles.viewButton}>View</span>
            </div>
            <svg viewBox="0 0 40 40" className={styles.progressRing}>
              <circle
                cx="20"
                cy="20"
                r="14"
                fill="none"
                stroke="#393939"
                strokeWidth="3"
              />
              <motion.circle
                cx="20"
                cy="20"
                r="14"
                fill="none"
                stroke="#ee3524"
                strokeWidth="3"
                strokeLinecap="round"
                pathLength={1}
                initial={false}
                animate={{
                  pathLength: active || reducedMotion ? 0.75 : 0,
                }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                transform="rotate(-90 20 20)"
              />
              <text
                x="20"
                y="22"
                fill="#fff"
                fontSize="7"
                textAnchor="middle"
              >
                75%
              </text>
            </svg>
          </div>
        </FloatWidget>

        <FloatWidget
          active={active}
          className={styles.chartWidget}
          delay={0.45}
        >
          <div className={styles.ordersChart}>
            <span className={styles.chartTooltip}>65 orders</span>
            <svg viewBox="0 0 166 58" className={styles.chartSvg}>
              <path
                d="M4 48 C16 43 19 39 30 42 S48 32 58 35 S78 23 89 29 S105 18 116 23 S137 11 148 14 S158 8 163 5"
                fill="none"
                stroke="#ee3524"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <motion.path
                d="M4 48 C16 43 19 39 30 42 S48 32 58 35 S78 23 89 29 S105 18 116 23 S137 11 148 14 S158 8 163 5"
                fill="none"
                stroke="#ee3524"
                strokeWidth="2.5"
                strokeLinecap="round"
                pathLength={1}
                initial={false}
                animate={{ pathLength: active || reducedMotion ? 1 : 0 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
              />
            </svg>
            <div className={styles.monthLabels}>
              <span>Jan</span>
              <span>Feb</span>
              <span>Mar</span>
              <span>Apr</span>
            </div>
          </div>
        </FloatWidget>

        <FloatWidget
          active={active}
          className={styles.calendarWidget}
          delay={0.9}
        >
          <div className={styles.calendar}>
            <strong className={styles.calendarTitle}>Schedule</strong>
            <div className={styles.weekdays}>
              {weekdays.map((day, index) => (
                <span key={`${day}-${index}`}>{day}</span>
              ))}
            </div>
            <div className={styles.calendarDates}>
              <motion.div
                className={styles.calendarRange}
                initial={false}
                animate={{
                  y: active && !reducedMotion ? calendarWeek * 24 : 0,
                }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
              >
                <span />
                <span />
              </motion.div>
              {dates.map((date) => (
                <span className={styles.calendarDate} key={date}>
                  {date}
                </span>
              ))}
            </div>
          </div>
        </FloatWidget>

        <FloatWidget
          active={active}
          className={styles.salesWidget}
          delay={1.35}
        >
          <div className={styles.salesCard}>
            <span>Sales</span>
            <div className={styles.salesBars} aria-hidden="true">
              {[14, 22, 18, 31, 25, 38, 29, 44].map((height, index) => (
                <i key={index} style={{ height }} />
              ))}
            </div>
          </div>
        </FloatWidget>
      </div>
    </div>
  );
}

function StoreHomeMockup({
  screen,
}: {
  screen: (typeof storeMockupScreens)[number];
}) {
  if (screen.image) {
    return (
      <Image
        src={screen.image}
        alt=""
        fill
        sizes="(max-width: 767px) 70vw, 274px"
        style={{ objectFit: "cover", objectPosition: "top" }}
      />
    );
  }

  return (
    <div className={`${styles.storePage} ${styles[screen.theme]}`}>
      <div className={styles.browserChrome} aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <header className={styles.storeHeader}>
        <strong>{screen.brand}</strong>
        <nav>
          <span>SHOP</span>
          <span>STORY</span>
          <span>0</span>
        </nav>
      </header>
      <div className={styles.storeHero}>
        <div className={styles.storeCopy}>
          <span>{screen.eyebrow}</span>
          <h4>{screen.headline}</h4>
          <b>{screen.button}</b>
        </div>
        <div className={styles.storeProduct} aria-hidden="true">
          <i />
        </div>
      </div>
    </div>
  );
}

function StoreDesignVisual() {
  const stageRef = useRef<HTMLDivElement>(null);
  const inView = useInView(stageRef, { amount: 0.1 });
  const reducedMotion = useReducedMotion() === true;
  const [frontIndex, setFrontIndex] = useState(0);

  useEffect(() => {
    if (!inView || reducedMotion) return;
    const interval = window.setInterval(() => {
      setFrontIndex((front) => (front + 1) % storeMockupScreens.length);
    }, 2200);
    return () => window.clearInterval(interval);
  }, [inView, reducedMotion]);

  return (
    <div ref={stageRef} className={styles.storeStage} aria-hidden="true">
      <div className={styles.storeArtboard}>
        {storeMockupScreens.map((screen, index) => {
          const roleIndex =
            (index - frontIndex + screenRoles.length) % screenRoles.length;
          const role = screenRoles[roleIndex];

          return (
            <motion.div
              key={screen.id}
              className={styles.storeScreen}
              initial={false}
              animate={{
                x: role.x,
                y: role.y,
                scaleX: role.scaleX,
                scaleY: role.scaleY,
                opacity: reducedMotion ? 1 : role.opacity,
              }}
              transition={{ duration: 0.7, ease: "easeInOut" }}
              style={{
                transformOrigin: "top left",
                zIndex: role.zIndex,
              }}
            >
              <StoreHomeMockup screen={screen} />
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function MobileExperienceVisual() {
  const stageRef = useRef<HTMLDivElement>(null);
  const inView = useInView(stageRef, { amount: 0.1 });
  const reducedMotion = useReducedMotion() === true;
  const active = inView && !reducedMotion;
  const [islandState, setIslandState] = useState(0);
  const visibleState = reducedMotion ? 2 : islandState;
  const islandClasses = [
    styles.islandSmall,
    styles.islandNotification,
    styles.islandPanel,
  ];

  useEffect(() => {
    if (!active) return;
    const interval = window.setInterval(() => {
      setIslandState((state) => (state + 1) % 3);
    }, 2500);
    return () => window.clearInterval(interval);
  }, [active]);

  return (
    <div ref={stageRef} className={styles.phoneStage} aria-hidden="true">
      <div className={styles.phoneFrame}>
        <div className={styles.phoneDisplay}>
          <div className={styles.phoneWallpaper}>
            <span className={styles.wallpaperOrange} />
            <span className={styles.wallpaperYellow} />
            <span className={styles.wallpaperBlue} />
            <span className={styles.wallpaperGreen} />
          </div>
          <div className={styles.phoneStatus}>
            <span>9:41</span>
            <span>•••</span>
          </div>
          <div className={styles.islandPosition}>
            <motion.div
              className={`${styles.dynamicIsland} ${islandClasses[visibleState]}`}
              layout={!reducedMotion}
              transition={{
                layout: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
              }}
            >
              <AnimatePresence mode="wait" initial={false}>
                {visibleState === 0 && (
                  <motion.div
                    key="small"
                    className={styles.islandEmpty}
                    initial={reducedMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={reducedMotion ? undefined : { opacity: 0 }}
                    transition={{ duration: reducedMotion ? 0 : 0.18 }}
                  />
                )}
                {visibleState === 1 && (
                  <motion.div
                    key="notification"
                    className={styles.orderNotification}
                    initial={reducedMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={reducedMotion ? undefined : { opacity: 0 }}
                    transition={{ duration: reducedMotion ? 0 : 0.2 }}
                  >
                    <span className={styles.orderIcon}>
                      <ShoppingBag aria-hidden="true" />
                    </span>
                    <span className={styles.notificationCopy}>
                      <strong>Order #1042</strong>
                      <span>New order</span>
                    </span>
                    <span className={styles.notificationPrice}>
                      <strong>$48.00</strong>
                      <span>now</span>
                    </span>
                    <span className={styles.orderCheck}>
                      <Check aria-hidden="true" />
                    </span>
                  </motion.div>
                )}
                {visibleState === 2 && (
                  <motion.div
                    key="panel"
                    className={styles.orderPanel}
                    initial={reducedMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={reducedMotion ? undefined : { opacity: 0 }}
                    transition={{ duration: reducedMotion ? 0 : 0.2 }}
                  >
                    <div className={styles.panelHeading}>
                      <span className={styles.orderIcon}>
                        <ShoppingBag aria-hidden="true" />
                      </span>
                      <span>
                        <strong>New order</strong>
                        <small>#1042 · Just now</small>
                      </span>
                      <strong className={styles.panelTotal}>$48.00</strong>
                    </div>
                    <div className={styles.orderItem}>
                      <span className={styles.itemSwatch} />
                      <span>Everyday tote</span>
                      <strong>$28</strong>
                    </div>
                    <div className={styles.orderItem}>
                      <span className={`${styles.itemSwatch} ${styles.itemSwatchAlt}`} />
                      <span>Studio socks</span>
                      <strong>$20</strong>
                    </div>
                    <div className={styles.deliveryLine}>
                      <Truck aria-hidden="true" />
                      <span>Ready to ship · Arrives Tue</span>
                      <Check aria-hidden="true" />
                    </div>
                    <div className={styles.panelActions}>
                      <span><Package aria-hidden="true" /></span>
                      <span><Store aria-hidden="true" /></span>
                      <span><ArrowRight aria-hidden="true" /></span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DevelopmentVisual() {
  const stageRef = useRef<HTMLDivElement>(null);
  const inView = useInView(stageRef, { amount: 0.1 });
  const reducedMotion = useReducedMotion() === true;
  const active = inView && !reducedMotion;

  return (
    <div ref={stageRef} className={styles.developmentStage} aria-hidden="true">
      <div className={styles.developmentArtboard}>
        <span className={`${styles.developmentArc} ${styles.arc150}`} />
        <span className={`${styles.developmentArc} ${styles.arc240}`} />
        <span className={`${styles.developmentArc} ${styles.arc330}`} />
        <span className={`${styles.developmentArc} ${styles.arc420}`} />
        <FloatWidget
          active={active}
          className={`${styles.devTile} ${styles.tileCode}`}
          delay={0}
          duration={3}
          distance={8}
        >
          <Code2 aria-hidden="true" />
        </FloatWidget>
        <FloatWidget
          active={active}
          className={`${styles.devTile} ${styles.tileLiquid}`}
          delay={0.25}
          duration={3.5}
          distance={8}
        >
          <span>Liquid</span>
        </FloatWidget>
        <FloatWidget
          active={active}
          className={`${styles.devTile} ${styles.tileJs}`}
          delay={0.5}
          duration={4}
          distance={8}
        >
          <span>JS</span>
        </FloatWidget>
        <FloatWidget
          active={active}
          className={`${styles.devTile} ${styles.tileStore}`}
          delay={0.75}
          duration={4.5}
          distance={8}
        >
          <Store aria-hidden="true" />
        </FloatWidget>
        <FloatWidget
          active={active}
          className={`${styles.devTile} ${styles.tileApi}`}
          delay={1}
          duration={5}
          distance={8}
        >
          <span>API</span>
        </FloatWidget>
      </div>
    </div>
  );
}

export default function ServiceCards() {
  return (
    <section
      id="service-cards"
      className={styles.section}
      aria-label="Service cards"
    >
      <div className={styles.columns}>
        {(["left", "right"] as const).map((column) => (
          <div className={styles.column} key={column}>
            {serviceCardSlots
              .filter((slot) => slot.column === column)
              .map((slot) => {
                return (
                  <ServiceCard
                    key={slot.id}
                    id={slot.id}
                    title={slot.title}
                    description={slot.description}
                    variant={slot.visual}
                    mobileOrder={slot.mobileOrder}
                  >
                    {slot.visual === "strategy" && <StrategyDiagram />}
                    {slot.visual === "brand" && <BrandMarquee />}
                    {slot.visual === "apps" && <AppsAutomationVisual />}
                    {slot.visual === "store" && <StoreDesignVisual />}
                    {slot.visual === "mobile" && <MobileExperienceVisual />}
                    {slot.visual === "development" && <DevelopmentVisual />}
                  </ServiceCard>
                );
              })}
          </div>
        ))}
      </div>
    </section>
  );
}
