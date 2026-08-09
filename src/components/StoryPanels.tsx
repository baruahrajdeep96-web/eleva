"use client";

import { motion } from "framer-motion";
import ReadMore from "@/components/ReadMore";
import { hero, services, about, stats, projects, testimonials, enquiryTypes } from "@/data/content";

type PanelProps = {
  active: boolean;
};

const fade = {
  hidden: { opacity: 0, y: 28 },
  shown: { opacity: 1, y: 0 },
};

function PanelFade({ active, children }: { active: boolean; children: React.ReactNode }) {
  return (
    <motion.div
      className="story-panel-inner"
      initial={false}
      animate={active ? "shown" : "hidden"}
      variants={fade}
      transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function HeroPanel({ active }: PanelProps) {
  const [titleLead, titleAccent] = hero.title.split(" | ");

  return (
    <PanelFade active={active}>
      <div className="text-center">
        <span className="mb-6 block text-[17px] font-semibold tracking-[0.25em] text-blue-500 uppercase md:text-[19px]">
          {hero.tagline}
        </span>
        <h1 className="mb-[100px] leading-snug text-white">
          <span className="mb-[4px] block text-[36px] font-bold">{titleLead}</span>
          <span className="block text-[25px] font-normal">{titleAccent}</span>
        </h1>
        <p className="mx-auto mb-8 max-w-4xl text-[14px] leading-relaxed font-light text-gray-300 md:text-[16px]">
          {hero.descriptionLines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </p>
        <div className="flex flex-col items-center justify-center gap-6 sm:flex-row">
          <a
            href="#contact"
            className="group relative flex w-full items-center justify-center bg-white px-8 py-4 text-xs font-semibold tracking-[0.15em] text-slate-950 uppercase transition-all duration-300 hover:bg-gray-200 sm:w-auto"
          >
            {hero.primaryCta}
            <PanelArrow />
          </a>
          <a
            href="#contact"
            className="group relative flex w-full items-center justify-center border border-white/25 bg-black px-8 py-4 text-xs font-medium tracking-[0.15em] text-white uppercase transition-all duration-300 hover:border-white/60 hover:bg-neutral-900 sm:w-auto"
          >
            {hero.secondaryCta}
            <PanelArrow />
          </a>
        </div>
      </div>
    </PanelFade>
  );
}

export function ServicesPanel({ active }: PanelProps) {
  const preview = services.items.slice(0, 2);
  const rest = services.items.slice(2);

  return (
    <PanelFade active={active}>
      <div className="text-left">
        <p className="eyebrow !text-blue-400">{services.eyebrow}</p>
        <h2 className="display max-w-3xl text-3xl text-white md:text-5xl">{services.title}</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {preview.map((item) => (
            <article key={item.title} className="border-t border-white/20 pt-5">
              <h3 className="display text-xl text-white md:text-2xl">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-gray-300 md:text-base">{item.body}</p>
            </article>
          ))}
        </div>
        {rest.length ? (
          <ReadMore>
            <div className="mt-5 grid gap-5 md:grid-cols-2">
              {rest.map((item) => (
                <article key={item.title} className="border-t border-white/20 pt-5">
                  <h3 className="display text-xl text-white md:text-2xl">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-gray-300 md:text-base">{item.body}</p>
                </article>
              ))}
            </div>
          </ReadMore>
        ) : null}
      </div>
    </PanelFade>
  );
}

export function AboutPanel({ active }: PanelProps) {
  return (
    <PanelFade active={active}>
      <div className="text-left">
        <p className="eyebrow !text-blue-400">{about.eyebrow}</p>
        <h2 className="display max-w-3xl text-3xl text-white md:text-5xl">{about.title}</h2>
        <p className="mt-6 max-w-3xl text-sm leading-relaxed text-gray-300 md:text-base">
          {about.paragraphs[0]}
        </p>
        <div className="mt-8 grid grid-cols-2 gap-4 md:max-w-xl">
          {stats.items.slice(0, 2).map((item) => (
            <div key={item.label} className="border border-white/15 bg-black/35 p-4 backdrop-blur-sm">
              <div className="display text-2xl text-blue-400 md:text-3xl">{item.value}</div>
              <div className="mt-2 text-xs font-semibold tracking-wide text-white uppercase">
                {item.label}
              </div>
            </div>
          ))}
        </div>
        <ReadMore>
          <div className="mt-6 space-y-4">
            {about.paragraphs.slice(1).map((p) => (
              <p key={p.slice(0, 24)} className="text-sm leading-relaxed text-gray-300 md:text-base">
                {p}
              </p>
            ))}
          </div>
          <div className="mt-6 grid grid-cols-2 gap-4 md:max-w-xl">
            {stats.items.slice(2).map((item) => (
              <div key={item.label} className="border border-white/15 bg-black/35 p-4 backdrop-blur-sm">
                <div className="display text-2xl text-blue-400 md:text-3xl">{item.value}</div>
                <div className="mt-2 text-xs font-semibold tracking-wide text-white uppercase">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </ReadMore>
      </div>
    </PanelFade>
  );
}

export function ProjectsPanel({ active }: PanelProps) {
  const [first, ...rest] = projects.items;

  return (
    <PanelFade active={active}>
      <div className="mx-auto max-w-3xl text-center">
        <p className="eyebrow !text-blue-400">{projects.eyebrow}</p>
        <h2 className="display text-3xl text-white md:text-5xl">{projects.title}</h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm text-gray-300 md:text-base">{projects.intro}</p>
        <article className="mt-10 border-t border-white/20 pt-5 text-left sm:text-center">
          <div className="text-xs font-medium tracking-wide text-blue-400 uppercase">
            {first.location}
          </div>
          <h3 className="display mt-3 text-xl text-white">{first.title}</h3>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-gray-300">{first.body}</p>
        </article>
        <div className="flex justify-center">
          <ReadMore>
            <div className="mt-5 grid gap-5 text-left lg:grid-cols-2">
              {rest.map((item) => (
                <article key={item.title} className="border-t border-white/20 pt-5">
                  <div className="text-xs font-medium tracking-wide text-blue-400 uppercase">
                    {item.location}
                  </div>
                  <h3 className="display mt-3 text-xl text-white">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-gray-300">{item.body}</p>
                </article>
              ))}
            </div>
          </ReadMore>
        </div>
      </div>
    </PanelFade>
  );
}

export function ReviewsPanel({ active }: PanelProps) {
  const [first, ...rest] = testimonials.items;

  return (
    <PanelFade active={active}>
      <div className="text-left">
        <p className="eyebrow !text-blue-400">{testimonials.eyebrow}</p>
        <h2 className="display max-w-3xl text-3xl text-white md:text-5xl">{testimonials.title}</h2>
        <blockquote className="mt-10 border-l-2 border-blue-500 pl-5">
          <p className="text-sm leading-relaxed text-gray-200 md:text-base">“{first.quote}”</p>
          <footer className="mt-4">
            <div className="font-semibold text-white">{first.name}</div>
            <div className="text-xs text-gray-400">{first.role}</div>
          </footer>
        </blockquote>
        <ReadMore>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {rest.map((item) => (
              <blockquote key={item.name} className="border-l-2 border-blue-500 pl-5">
                <p className="text-sm leading-relaxed text-gray-200 md:text-base">“{item.quote}”</p>
                <footer className="mt-4">
                  <div className="font-semibold text-white">{item.name}</div>
                  <div className="text-xs text-gray-400">{item.role}</div>
                </footer>
              </blockquote>
            ))}
          </div>
        </ReadMore>
      </div>
    </PanelFade>
  );
}

export function ContactPanel({ active }: PanelProps) {
  return (
    <PanelFade active={active}>
      <div id="contact" className="text-left">
        <p className="eyebrow !text-blue-400">Project brief</p>
        <h2 className="display max-w-3xl text-3xl text-white md:text-5xl">
          Start with a short project brief
        </h2>
        <p className="mt-4 max-w-2xl text-sm text-gray-300 md:text-base">
          Relevant brochure unlocks after submission.
        </p>
        <form
          className="mt-8 grid max-w-2xl gap-4"
          onSubmit={(e) => {
            e.preventDefault();
          }}
        >
          <select
            name="type"
            defaultValue=""
            className="min-h-12 rounded-xl border border-white/20 bg-black/50 px-3 text-white outline-none"
          >
            <option value="" disabled>
              Requirement type
            </option>
            {enquiryTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          <div className="grid gap-4 sm:grid-cols-2">
            <input
              required
              name="name"
              placeholder="Name"
              className="min-h-12 rounded-xl border border-white/20 bg-black/50 px-3 text-white outline-none placeholder:text-gray-500"
            />
            <input
              required
              name="phone"
              placeholder="Phone number"
              className="min-h-12 rounded-xl border border-white/20 bg-black/50 px-3 text-white outline-none placeholder:text-gray-500"
            />
          </div>
          <input
            required
            type="email"
            name="email"
            placeholder="Email"
            className="min-h-12 rounded-xl border border-white/20 bg-black/50 px-3 text-white outline-none placeholder:text-gray-500"
          />
          <textarea
            required
            name="brief"
            rows={3}
            placeholder="Project brief"
            className="rounded-xl border border-white/20 bg-black/50 px-3 py-3 text-white outline-none placeholder:text-gray-500"
          />
          <button type="submit" className="btn btn-primary w-fit bg-white text-slate-950 hover:bg-gray-200">
            Send project brief
          </button>
        </form>
      </div>
    </PanelFade>
  );
}

function PanelArrow() {
  return (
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
  );
}
