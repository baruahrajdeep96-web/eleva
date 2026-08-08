"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { heroCube } from "@/data/content";

const DEGREES_PER_SECOND = 80;
const RAMP_MS = 260;

export default function HeroCube() {
  const cubeRef = useRef<HTMLDivElement>(null);
  const angleRef = useRef(0);
  const speedRef = useRef(0);
  const pausedRef = useRef(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = now - last;
      last = now;

      const target = pausedRef.current ? 0 : DEGREES_PER_SECOND;
      speedRef.current += (target - speedRef.current) * Math.min(1, dt / RAMP_MS);
      angleRef.current = (angleRef.current + (speedRef.current * dt) / 1000) % 360;

      if (cubeRef.current) {
        cubeRef.current.style.transform = `rotateY(${-angleRef.current}deg)`;
      }

      const nearestFace = Math.round(angleRef.current / 90) % heroCube.length;
      setActiveIndex((prev) => (prev === nearestFace ? prev : nearestFace));

      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  const showFace = (index: number) => {
    angleRef.current = index * 90;
    if (cubeRef.current) {
      cubeRef.current.style.transform = `rotateY(${-angleRef.current}deg)`;
    }
    setActiveIndex(index);
  };

  const active = heroCube[activeIndex];
  const goingUp = activeIndex % 2 === 0;

  return (
    <div className="flex flex-col items-center">
      <div
        className="elevator"
        onMouseEnter={() => {
          pausedRef.current = true;
        }}
        onMouseLeave={() => {
          pausedRef.current = false;
        }}
        onFocusCapture={() => {
          pausedRef.current = true;
        }}
        onBlurCapture={() => {
          pausedRef.current = false;
        }}
      >
        <div className="elevator-indicator">
          <span className="text-blue-400">
            {goingUp ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </span>
          <span className="text-[10px] font-semibold tracking-[0.24em] text-gray-300 uppercase">
            {active.title}
          </span>
          <span className="flex items-center gap-1.5">
            {heroCube.map((face, index) => (
              <span
                key={face.key}
                className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${
                  index === activeIndex ? "bg-blue-500" : "bg-white/25"
                }`}
              />
            ))}
          </span>
        </div>

        <div className="elevator-jambs">
          <div className="cube-stage">
            <div ref={cubeRef} className="cube">
              {heroCube.map((face) => (
                <a
                  key={face.key}
                  href={face.href}
                  aria-label={`${face.title}. ${face.body}`}
                  className={`cube-face group ${face.position} ${face.art}`}
                >
                  <div className="relative z-10 bg-gradient-to-t from-slate-950/90 via-slate-950/55 to-transparent px-5 pt-16 pb-5 text-center">
                    <h2
                      className={`font-semibold text-white uppercase ${
                        face.kind === "panel"
                          ? "text-xl tracking-tight md:text-2xl"
                          : "text-[11px] tracking-[0.2em] text-gray-200"
                      }`}
                    >
                      {face.title}
                    </h2>
                    <p className="mx-auto mt-2 max-w-[30ch] text-xs leading-relaxed font-light text-gray-300 md:text-sm">
                      {face.body}
                    </p>
                    {face.cta ? (
                      <span className="mt-4 inline-flex items-center bg-blue-600 px-5 py-2.5 text-[10px] font-semibold tracking-[0.18em] text-white uppercase transition-colors duration-300 group-hover:bg-blue-500">
                        {face.cta}
                      </span>
                    ) : null}
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="elevator-sill" />
      </div>

      <div className="mt-6 flex items-center gap-3">
        {heroCube.map((face, index) => (
          <button
            key={face.key}
            type="button"
            onClick={() => showFace(index)}
            aria-label={`Show ${face.title}`}
            aria-pressed={activeIndex === index}
            className={`h-1 w-8 transition-colors duration-300 ${
              activeIndex === index ? "bg-blue-500" : "bg-white/25 hover:bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
