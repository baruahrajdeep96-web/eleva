import HeroIntro from "@/components/HeroIntro";
import { hero } from "@/data/content";

export default function Hero() {
  const [titleLead, titleAccent] = hero.title.split(" | ");

  return (
    <section
      id="top"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-slate-950 px-6 pt-28 pb-28 font-sans md:pt-32"
    >
      <HeroIntro />

      <div className="hero-content relative z-10 mx-auto max-w-5xl text-center">
        <span className="eyebrow mb-6 block !text-blue-500">{hero.tagline}</span>

        <h1 className="type-heading mb-[100px] text-white">
          <span className="mb-[4px] block">{titleLead}</span>
          <span className="block font-normal">{titleAccent}</span>
        </h1>

        <p className="type-body mx-auto mb-8 max-w-4xl font-light text-gray-300">
          {hero.descriptionLines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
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
            className="group relative flex w-full items-center justify-center border border-white/25 bg-black px-8 py-4 text-xs font-medium tracking-[0.15em] text-white uppercase transition-all duration-300 hover:border-white/60 hover:bg-neutral-900 sm:w-auto"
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
    </section>
  );
}
