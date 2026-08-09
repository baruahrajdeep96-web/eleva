"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { hero } from "@/data/content";

const LETTER_STAGGER = 0.14;
const LETTER_DURATION = 0.55;
const LOGO_HOLD = 0.7;
const LOGO_FADE_OUT = 0.6;

export default function HeroIntro() {
  const letters = hero.brand.split("");
  const reduceMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [logoOut, setLogoOut] = useState(false);
  const [videoVisible, setVideoVisible] = useState(false);
  const [src, setSrc] = useState<string | undefined>(undefined);

  // Small screens crop most of the frame away, so they get the lighter file.
  useEffect(() => {
    const small = window.matchMedia("(max-width: 768px)").matches;
    setSrc(small ? "/hero-intro-720.mp4" : "/hero-intro.mp4");
  }, []);

  useEffect(() => {
    const logoIn = (letters.length - 1) * LETTER_STAGGER + LETTER_DURATION;
    const fadeOutAt = reduceMotion ? 0 : logoIn + LOGO_HOLD;
    // The video only starts once the logo has finished clearing the frame.
    const videoAt = reduceMotion ? 0 : fadeOutAt + LOGO_FADE_OUT;

    const fadeTimer = window.setTimeout(() => setLogoOut(true), fadeOutAt * 1000);
    const videoTimer = window.setTimeout(() => {
      setVideoVisible(true);
      videoRef.current?.play().catch(() => {});
    }, videoAt * 1000);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(videoTimer);
    };
  }, [letters.length, reduceMotion]);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      {/* Plate behind the logo, before the video takes over */}
      <Image
        src="/warehouse-backdrop.png"
        alt=""
        aria-hidden="true"
        fill
        priority
        className="scale-105 object-cover opacity-50"
        sizes="100vw"
      />

      <motion.video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        src={src}
        muted
        loop
        playsInline
        preload="auto"
        aria-label="Eleva elevator systems in motion"
        initial={{ opacity: 0 }}
        animate={{ opacity: videoVisible ? 1 : 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.9, ease: [0.22, 1, 0.36, 1] }}
      />

      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/55 to-slate-950/25" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(2,6,12,0.6)_100%)]" />

      <motion.div
        className="absolute inset-0 flex items-center justify-center text-6xl font-light tracking-[0.2em] text-white uppercase md:text-8xl"
        animate={{ opacity: logoOut ? 0 : 1 }}
        transition={{ duration: reduceMotion ? 0 : LOGO_FADE_OUT, ease: [0.22, 1, 0.36, 1] }}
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
    </div>
  );
}
