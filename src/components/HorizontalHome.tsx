"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  AboutPanel,
  ContactPanel,
  HeroPanel,
  ProjectsPanel,
  ReviewsPanel,
  ServicesPanel,
} from "@/components/StoryPanels";
import { hero } from "@/data/content";
import {
  EXPLOSION_TIMES,
  PANEL_BOUNDS,
  PANEL_IDS,
  VIDEO_DURATION,
  panelIndexFromProgress,
  panelScrollWeights,
} from "@/data/scrollStory";

const LETTER_STAGGER = 0.14;
const LETTER_DURATION = 0.55;
const LOGO_HOLD = 0.7;
const LOGO_FADE_OUT = 0.6;

/** Viewport-heights of scroll per second of video — higher = slower scrub. */
const VH_PER_SECOND = 55;
/** How quickly the backdrop eases toward the scroll target. */
const SMOOTHING = 0.055;

const PANEL_RENDERERS = [
  HeroPanel,
  ServicesPanel,
  AboutPanel,
  ProjectsPanel,
  ReviewsPanel,
  ContactPanel,
] as const;

export default function HorizontalHome() {
  const reduceMotion = useReducedMotion();
  const letters = hero.brand.split("");
  const videoRef = useRef<HTMLVideoElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const storyRef = useRef<HTMLDivElement>(null);
  const targetTime = useRef(0);
  const smoothTime = useRef(0);
  const storyProgress = useRef(0);
  const smoothPanel = useRef(0);
  const lastPanel = useRef(0);

  const [src, setSrc] = useState<string | undefined>(undefined);
  const [logoOut, setLogoOut] = useState(false);
  const [scrollReady, setScrollReady] = useState(false);
  const [activePanel, setActivePanel] = useState(0);

  const weights = useMemo(() => panelScrollWeights(), []);
  const totalWeight = useMemo(() => weights.reduce((a, b) => a + b, 0), [weights]);
  // One full video pass mapped across the story; if the page is longer, time loops.
  const storyVh = Math.max(totalWeight * 18, VIDEO_DURATION * VH_PER_SECOND);

  const snapOffsets = useMemo(() => {
    const offsets: number[] = [0];
    let acc = 0;
    for (let i = 0; i < weights.length - 1; i += 1) {
      acc += weights[i];
      offsets.push(acc / totalWeight);
    }
    return offsets;
  }, [weights, totalWeight]);

  useEffect(() => {
    const small = window.matchMedia("(max-width: 768px)").matches;
    setSrc(small ? "/hero-intro-720.mp4" : "/hero-intro.mp4");
  }, []);

  useEffect(() => {
    if (reduceMotion) {
      setLogoOut(true);
      setScrollReady(true);
      return;
    }

    const logoIn = (letters.length - 1) * LETTER_STAGGER + LETTER_DURATION;
    const fadeOutAt = logoIn + LOGO_HOLD;
    const readyAt = fadeOutAt + LOGO_FADE_OUT;

    const fadeTimer = window.setTimeout(() => setLogoOut(true), fadeOutAt * 1000);
    const readyTimer = window.setTimeout(() => setScrollReady(true), readyAt * 1000);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(readyTimer);
    };
  }, [letters.length, reduceMotion]);

  useEffect(() => {
    document.documentElement.classList.add("h-scroll-active");
    return () => document.documentElement.classList.remove("h-scroll-active");
  }, []);

  useEffect(() => {
    const onScroll = () => {
      if (!storyRef.current) return;
      const rect = storyRef.current.getBoundingClientRect();
      const max = Math.max(rect.height - window.innerHeight, 1);
      const scrolled = Math.min(Math.max(-rect.top, 0), max);
      const progress = scrolled / max;
      storyProgress.current = progress;

      // One video pass across the story; if scroll outlasts the clip, loop it.
      const rawTime = progress * VIDEO_DURATION;
      targetTime.current = ((rawTime % VIDEO_DURATION) + VIDEO_DURATION) % VIDEO_DURATION;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Ease video + panels toward the scroll target every frame.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.pause();
    let frame = 0;

    const tick = () => {
      const ease = reduceMotion ? 1 : SMOOTHING;

      // Ease video time; take the shortest path across the loop seam.
      let delta = targetTime.current - smoothTime.current;
      if (delta > VIDEO_DURATION / 2) delta -= VIDEO_DURATION;
      if (delta < -VIDEO_DURATION / 2) delta += VIDEO_DURATION;
      smoothTime.current =
        (((smoothTime.current + delta * ease) % VIDEO_DURATION) + VIDEO_DURATION) %
        VIDEO_DURATION;

      if (scrollReady && video.readyState >= 1) {
        if (Math.abs(video.currentTime - smoothTime.current) > 0.018) {
          try {
            video.currentTime = smoothTime.current;
          } catch {
            /* seeking while metadata loads */
          }
        }
      }

      // Center the active chapter in the viewport (not a linear slide that lags behind).
      const panel = panelIndexFromProgress(storyProgress.current);
      smoothPanel.current += (panel - smoothPanel.current) * (reduceMotion ? 1 : 0.1);
      if (trackRef.current) {
        const x = -(smoothPanel.current * 100);
        trackRef.current.style.transform = `translate3d(${x}vw, 0, 0)`;
      }

      if (panel !== lastPanel.current) {
        lastPanel.current = panel;
        setActivePanel(panel);
      }

      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [scrollReady, reduceMotion]);

  useEffect(() => {
    const onWheel = (event: WheelEvent) => {
      if (!scrollReady || !storyRef.current) return;
      const rect = storyRef.current.getBoundingClientRect();
      const inStory = rect.top <= 0 && rect.bottom >= window.innerHeight;
      if (!inStory) return;

      const delta =
        Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
      if (delta === 0) return;

      // Dampen wheel so the explosion sequence reads slowly.
      event.preventDefault();
      window.scrollBy({ top: delta * 0.45, left: 0, behavior: "auto" });
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    return () => window.removeEventListener("wheel", onWheel);
  }, [scrollReady]);

  useEffect(() => {
    const idToIndex: Record<string, number> = {
      top: 0,
      hero: 0,
      services: 1,
      about: 2,
      projects: 3,
      reviews: 4,
      contact: 5,
    };

    const goHash = () => {
      if (!storyRef.current) return;
      const id = window.location.hash.replace("#", "");
      if (!(id in idToIndex)) return;
      const max = Math.max(storyRef.current.offsetHeight - window.innerHeight, 1);
      const top = storyRef.current.offsetTop + snapOffsets[idToIndex[id]] * max;
      window.scrollTo({ top, behavior: "smooth" });
    };

    goHash();
    window.addEventListener("hashchange", goHash);
    return () => window.removeEventListener("hashchange", goHash);
  }, [snapOffsets]);

  return (
    <div
      ref={storyRef}
      className="h-scroll-story"
      style={{ height: `${storyVh}vh` }}
      data-ready={scrollReady ? "true" : "false"}
    >
      <div className="h-scroll-sticky">
        <div className="absolute inset-0">
          <Image
            src="/warehouse-backdrop.png"
            alt=""
            aria-hidden="true"
            fill
            priority
            className="object-cover opacity-30"
            sizes="100vw"
          />
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-cover"
            src={src}
            muted
            playsInline
            preload="auto"
            aria-label="Eleva elevator systems — scroll through each transformation"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-slate-950/25" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(2,6,12,0.55)_100%)]" />
        </div>

        {!scrollReady ? (
          <motion.div
            className="absolute inset-0 z-20 flex items-center justify-center text-6xl font-light tracking-[0.2em] text-white uppercase md:text-8xl"
            animate={{ opacity: logoOut ? 0 : 1 }}
            transition={{ duration: reduceMotion ? 0 : LOGO_FADE_OUT }}
          >
            <span className="sr-only">{hero.brand}</span>
            <span aria-hidden="true" className="flex items-baseline">
              {letters.map((letter, index) => (
                <motion.span
                  key={`${letter}-${index}`}
                  initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{
                    duration: reduceMotion ? 0 : LETTER_DURATION,
                    delay: reduceMotion ? 0 : index * LETTER_STAGGER,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={index >= letters.length - 2 ? "font-bold text-blue-500" : undefined}
                >
                  {letter}
                </motion.span>
              ))}
            </span>
          </motion.div>
        ) : null}

        <div ref={trackRef} className="h-scroll-track">
          {PANEL_RENDERERS.map((Panel, index) => {
            const id = PANEL_IDS[index];
            return (
              <section
                key={id}
                id={id === "hero" ? "top" : id}
                className="h-scroll-panel"
                aria-hidden={activePanel !== index}
              >
                <Panel active={activePanel === index && scrollReady} />
              </section>
            );
          })}
        </div>

        <div className="h-scroll-chrome">
          <div className="flex items-center gap-3">
            {PANEL_IDS.map((id, index) => (
              <button
                key={id}
                type="button"
                aria-label={`Go to ${id}`}
                aria-current={activePanel === index}
                className={`h-1.5 transition-all duration-500 ${
                  activePanel === index ? "w-8 bg-blue-500" : "w-3 bg-white/30 hover:bg-white/55"
                }`}
                onClick={() => {
                  if (!storyRef.current) return;
                  const max = Math.max(storyRef.current.offsetHeight - window.innerHeight, 1);
                  const top = storyRef.current.offsetTop + snapOffsets[index] * max;
                  window.scrollTo({ top, behavior: "smooth" });
                }}
              />
            ))}
          </div>
          <div className="text-[10px] tracking-[0.2em] text-white/55 uppercase">
            {scrollReady ? `Chapter ${activePanel + 1} / ${PANEL_IDS.length}` : "Brand reveal"}
            <span className="mx-2 text-white/25">·</span>
            {activePanel === 0
              ? "Scroll through the sequence"
              : `Explosion ${Math.min(activePanel, EXPLOSION_TIMES.length)} of ${EXPLOSION_TIMES.length}`}
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0">
        {weights.map((weight, index) => (
          <div
            key={PANEL_IDS[index]}
            className="h-scroll-chapter"
            style={{
              top: `${(weights.slice(0, index).reduce((a, b) => a + b, 0) / totalWeight) * storyVh}vh`,
              height: `${(weight / totalWeight) * storyVh}vh`,
            }}
            data-bound={PANEL_BOUNDS[index]}
          />
        ))}
      </div>
    </div>
  );
}
