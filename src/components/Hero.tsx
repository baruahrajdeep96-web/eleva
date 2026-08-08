"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { hero } from "@/data/content";

const HeroScene = dynamic(() => import("@/components/HeroScene"), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-[#0d1a22]" />,
});

export default function Hero() {
  return (
    <section id="top" className="relative min-h-[100svh] overflow-hidden">
      <HeroScene />

      <div className="relative z-10 mx-auto flex min-h-[100svh] w-[min(1180px,calc(100%-2.5rem))] items-end pb-16 pt-28 md:items-center md:pb-24">
        <div className="max-w-2xl text-white">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="display text-5xl tracking-tight sm:text-6xl md:text-7xl">
              {hero.brand}
            </div>
            <p className="mt-2 text-sm font-medium tracking-[0.14em] text-white/65 uppercase">
              {hero.tagline}
            </p>
          </motion.div>

          <motion.h1
            className="display mt-8 max-w-xl text-2xl leading-tight text-white sm:text-3xl md:text-[2.15rem]"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            {hero.title}
          </motion.h1>

          <motion.p
            className="mt-5 max-w-lg text-base leading-relaxed text-white/78 sm:text-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.22 }}
          >
            {hero.description}
          </motion.p>

          <motion.div
            className="mt-8 flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.32 }}
          >
            <a href="#contact" className="btn btn-primary bg-[#0f6d7a] hover:bg-[#138898]">
              {hero.primaryCta}
              <ArrowRight size={16} />
            </a>
            <a
              href="#contact"
              className="btn border border-white/25 bg-white/10 text-white backdrop-blur-md hover:bg-white/18"
            >
              {hero.secondaryCta}
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
