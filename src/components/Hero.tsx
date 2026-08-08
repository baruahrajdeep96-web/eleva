import Image from "next/image";
import HeroCube from "@/components/HeroCube";
import { hero } from "@/data/content";

export default function Hero() {
  const [titleLead, titleAccent] = hero.title.split(" | ");

  return (
    <section
      id="top"
      className="relative flex min-h-screen w-full flex-col items-center overflow-hidden bg-slate-950 pt-28 pb-16 font-sans md:pt-32"
    >
      {/* Warehouse Backdrop & Overlays */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/warehouse-backdrop.png"
          alt="Eleva manufacturing floor with steel trusses, high-bay lighting, and elevator assemblies"
          fill
          priority
          className="scale-105 object-cover opacity-70"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/75 to-slate-950/45" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(2,6,12,0.8)_100%)]" />
      </div>

      {/* Rotating segment cube */}
      <div className="relative z-10 flex w-full justify-center px-6">
        <HeroCube />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto mt-14 max-w-5xl px-6 text-center">
        <div className="mb-6 text-4xl font-light tracking-[0.2em] text-white uppercase md:text-5xl">
          {hero.brand.slice(0, -2)}
          <span className="font-bold text-blue-500">{hero.brand.slice(-2)}</span>
        </div>

        <span className="mb-6 block animate-[fade-in-up_0.8s_ease-out] text-xs font-semibold tracking-[0.25em] text-blue-500 uppercase md:text-sm">
          {hero.tagline}
        </span>

        <h1 className="mb-6 text-4xl leading-tight font-extralight tracking-tight text-white md:text-6xl lg:text-7xl">
          {titleLead}
          <br />
          <span className="bg-gradient-to-r from-gray-100 to-gray-500 bg-clip-text font-semibold text-transparent">
            {titleAccent}
          </span>
        </h1>

        <p className="mx-auto mb-12 max-w-2xl text-lg leading-relaxed font-light text-gray-400 md:text-xl">
          {hero.description}
        </p>

        <div className="flex flex-col items-center justify-center gap-6 sm:flex-row">
          <a
            href="#contact"
            className="group relative flex w-full items-center justify-center bg-white px-8 py-4 text-xs font-semibold tracking-[0.15em] text-slate-950 uppercase transition-all duration-300 hover:bg-gray-200 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] sm:w-auto"
          >
            {hero.primaryCta}
            <svg
              className="ml-3 h-4 w-4 transition-transform duration-300 group-hover:translate-x-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="square"
                strokeLinejoin="miter"
                strokeWidth="2"
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </a>

          <a
            href="#contact"
            className="group relative flex w-full items-center justify-center border border-gray-500 px-8 py-4 text-xs font-medium tracking-[0.15em] text-white uppercase backdrop-blur-sm transition-all duration-300 hover:border-white hover:bg-white/5 sm:w-auto"
          >
            {hero.secondaryCta}
            <svg
              className="ml-3 h-4 w-4 transition-transform duration-300 group-hover:translate-x-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="square"
                strokeLinejoin="miter"
                strokeWidth="2"
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="relative z-10 mt-16 flex flex-col items-center animate-bounce">
        <span className="mb-2 text-[10px] tracking-[0.2em] text-gray-500 uppercase">
          Scroll to explore
        </span>
        <div className="h-12 w-px bg-gradient-to-b from-gray-500 to-transparent" />
      </div>
    </section>
  );
}
