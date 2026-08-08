"use client";

import { FormEvent, useState } from "react";
import { ArrowUpRight, Mail, MessageCircle, Phone, Star } from "lucide-react";
import Reveal from "@/components/Reveal";
import {
  about,
  audiences,
  certifications,
  clients,
  contactOptions,
  enquiryTypes,
  footer,
  helpfulPaths,
  hero,
  insights,
  projects,
  services,
  stats,
  testimonials,
} from "@/data/content";

export function HeroSupport() {
  return (
    <section className="section !pt-10 !pb-4">
      <Reveal>
        <p className="muted max-w-3xl text-base md:text-lg">{hero.note}</p>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {hero.points.map((point) => (
            <li key={point} className="border-l-2 border-steel pl-4 text-sm font-medium text-ink md:text-base">
              {point}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

export function Services() {
  return (
    <section id="services" className="section">
      <Reveal>
        <p className="eyebrow">{services.eyebrow}</p>
        <h2 className="display max-w-3xl text-3xl md:text-5xl">{services.title}</h2>
      </Reveal>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {services.items.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.06}>
            <article className="h-full border-t border-line pt-6">
              <h3 className="display text-2xl">{item.title}</h3>
              <p className="muted mt-3">{item.body}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Stats() {
  return (
    <section className="section !pt-2">
      <Reveal>
        <h2 className="display max-w-3xl text-3xl md:text-4xl">{stats.title}</h2>
      </Reveal>
      <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {stats.items.map((item, i) => (
          <Reveal key={item.label} delay={i * 0.05}>
            <div>
              <div className="display text-4xl text-steel md:text-5xl">{item.value}</div>
              <div className="mt-3 text-base font-semibold">{item.label}</div>
              <p className="muted mt-2 text-sm">{item.detail}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="section">
      <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
        <Reveal>
          <p className="eyebrow">{about.eyebrow}</p>
          <h2 className="display text-3xl md:text-5xl">{about.title}</h2>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="space-y-5">
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 24)} className="muted text-base md:text-lg">
                {p}
              </p>
            ))}
          </div>
        </Reveal>
      </div>

      <div className="mt-16">
        <Reveal>
          <h3 className="display text-2xl md:text-3xl">Certifications</h3>
          <p className="muted mt-2">
            Lift packages planned in line with IS 17900 where applicable.
          </p>
        </Reveal>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {certifications.map((cert, i) => (
            <Reveal key={cert.code} delay={i * 0.05}>
              <div className="panel rounded-2xl p-5">
                <div className="text-xs font-bold tracking-[0.16em] text-steel uppercase">
                  {cert.code} Certified
                </div>
                <div className="mt-3 text-lg font-semibold">{cert.title}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Clients() {
  const loop = [...clients, ...clients];

  return (
    <section className="section !pt-2">
      <Reveal>
        <h2 className="display text-3xl md:text-4xl">Our Clients</h2>
        <p className="muted mt-3 max-w-2xl">
          A few client references that reflect the range of residential, hospitality, and
          institutional work Eleva supports.
        </p>
      </Reveal>
      <div className="marquee mt-10">
        <div className="marquee-track">
          {loop.map((client, i) => (
            <div
              key={`${client.name}-${i}`}
              className="panel flex min-w-[200px] flex-col justify-center rounded-2xl px-5 py-4"
            >
              <div className="text-lg font-semibold">{client.name}</div>
              {client.note ? <div className="mt-1 text-sm text-ink-soft">{client.note}</div> : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Audiences() {
  return (
    <section className="section">
      <Reveal>
        <p className="eyebrow">{audiences.eyebrow}</p>
        <h2 className="display max-w-3xl text-3xl md:text-5xl">{audiences.title}</h2>
        <p className="muted mt-4 max-w-3xl text-lg">{audiences.intro}</p>
      </Reveal>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {audiences.items.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.05}>
            <article className="panel rounded-2xl p-6">
              <h3 className="display text-xl md:text-2xl">{item.title}</h3>
              <p className="muted mt-3">{item.body}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Projects() {
  return (
    <section id="projects" className="section">
      <Reveal>
        <p className="eyebrow">{projects.eyebrow}</p>
        <h2 className="display max-w-3xl text-3xl md:text-5xl">{projects.title}</h2>
        <p className="muted mt-4 max-w-3xl text-lg">{projects.intro}</p>
      </Reveal>
      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {projects.items.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.06}>
            <article className="group flex h-full flex-col border-t border-line pt-6">
              <div className="text-sm font-medium text-steel">
                {item.location}
                <span className="mx-2 text-ink/25">·</span>
                {item.category}
              </div>
              <h3 className="display mt-3 text-2xl">{item.title}</h3>
              <p className="muted mt-3 flex-1">{item.body}</p>
              <a
                href="#contact"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-steel-deep transition group-hover:gap-3"
              >
                Review project approach
                <ArrowUpRight size={16} />
              </a>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function ContactOptions() {
  return (
    <section className="section">
      <Reveal>
        <p className="eyebrow">{contactOptions.eyebrow}</p>
        <h2 className="display max-w-3xl text-3xl md:text-5xl">{contactOptions.title}</h2>
        <p className="muted mt-4 max-w-3xl text-lg">{contactOptions.intro}</p>
      </Reveal>
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {contactOptions.items.map((item, i) => {
          const Icon = i === 0 ? Phone : i === 1 ? MessageCircle : Mail;
          return (
            <Reveal key={item.label} delay={i * 0.05}>
              <a href={item.href} className="panel block rounded-2xl p-6 transition hover:-translate-y-0.5">
                <Icon className="text-steel" size={22} />
                <div className="mt-4 text-sm font-semibold tracking-wide text-ink-soft uppercase">
                  {item.label}
                </div>
                <div className="display mt-2 text-2xl">{item.value}</div>
                <p className="muted mt-2 text-sm">{item.detail}</p>
              </a>
            </Reveal>
          );
        })}
      </div>
      <Reveal>
        <p className="muted mt-8 max-w-3xl">{contactOptions.note}</p>
      </Reveal>
    </section>
  );
}

export function HelpfulPaths() {
  return (
    <section className="section !pt-2">
      <Reveal>
        <p className="eyebrow">Helpful paths</p>
        <h2 className="display max-w-3xl text-3xl md:text-4xl">{helpfulPaths.title}</h2>
        <p className="muted mt-4 max-w-3xl">{helpfulPaths.intro}</p>
      </Reveal>
      <div className="mt-8 flex flex-wrap gap-3">
        {helpfulPaths.items.map((item) => (
          <a
            key={item}
            href="#services"
            className="rounded-xl border border-line bg-white/70 px-5 py-3 text-sm font-semibold transition hover:border-steel hover:text-steel"
          >
            {item}
          </a>
        ))}
      </div>
    </section>
  );
}

export function Testimonials() {
  return (
    <section className="section">
      <Reveal>
        <p className="eyebrow">{testimonials.eyebrow}</p>
        <h2 className="display max-w-3xl text-3xl md:text-5xl">{testimonials.title}</h2>
        <p className="muted mt-4 max-w-3xl text-lg">{testimonials.intro}</p>
      </Reveal>
      <div className="mt-10 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <div className="panel rounded-2xl p-6">
            <div className="flex items-center gap-1 text-accent">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={18} fill="currentColor" />
              ))}
            </div>
            <div className="mt-3 text-sm font-semibold tracking-wide text-ink-soft uppercase">
              Google reviews
            </div>
            <h3 className="display mt-4 text-3xl">{testimonials.ratingLabel}</h3>
            <p className="muted mt-2">{testimonials.ratingNote}</p>
          </div>
        </Reveal>
        <div className="grid gap-5">
          {testimonials.items.map((item, i) => (
            <Reveal key={item.name} delay={i * 0.05}>
              <blockquote className="border-l-2 border-steel pl-5">
                <p className="text-base leading-relaxed text-ink md:text-lg">“{item.quote}”</p>
                <footer className="mt-3">
                  <div className="font-semibold">{item.name}</div>
                  <div className="text-sm text-ink-soft">{item.role}</div>
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Insights() {
  return (
    <section className="section">
      <Reveal>
        <p className="eyebrow">{insights.eyebrow}</p>
        <h2 className="display max-w-3xl text-3xl md:text-5xl">{insights.title}</h2>
        <p className="muted mt-4 max-w-3xl text-lg">{insights.intro}</p>
      </Reveal>
      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {insights.items.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.05}>
            <article className="flex h-full flex-col border-t border-line pt-6">
              <div className="text-xs font-bold tracking-[0.14em] text-steel uppercase">
                {item.category}
              </div>
              <div className="mt-2 text-sm text-ink-soft">{item.tag}</div>
              <h3 className="display mt-3 text-2xl">{item.title}</h3>
              <p className="muted mt-3 flex-1">{item.body}</p>
              <a
                href="#contact"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-steel-deep"
              >
                Read planning note
                <ArrowUpRight size={16} />
              </a>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function EnquiryForm() {
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="section">
      <div className="panel overflow-hidden rounded-[2rem]">
        <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
          <div className="bg-steel-deep px-6 py-10 text-white md:px-10">
            <h2 className="display text-3xl md:text-4xl">Start with a short project brief</h2>
            <p className="mt-4 text-white/75">
              Relevant brochure unlocks after submission.
            </p>
            <ul className="mt-8 space-y-3 text-sm text-white/80">
              <li>Site, floors served, or parking pressure is enough to start.</li>
              <li>Engineering, manufacturing, installation, and maintenance under one chain.</li>
              <li>Response clarity for AMC and modernization conversations.</li>
            </ul>
          </div>
          <form onSubmit={onSubmit} className="grid gap-4 px-6 py-10 md:px-10">
            <label className="grid gap-2 text-sm font-medium">
              Requirement type
              <select
                name="type"
                className="min-h-12 rounded-xl border border-line bg-white px-3 outline-none focus:border-steel"
                defaultValue=""
              >
                <option value="" disabled>
                  Select if helpful
                </option>
                {enquiryTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-medium">
                Name
                <input
                  required
                  name="name"
                  className="min-h-12 rounded-xl border border-line bg-white px-3 outline-none focus:border-steel"
                />
              </label>
              <label className="grid gap-2 text-sm font-medium">
                Phone number
                <input
                  required
                  name="phone"
                  className="min-h-12 rounded-xl border border-line bg-white px-3 outline-none focus:border-steel"
                />
              </label>
            </div>
            <label className="grid gap-2 text-sm font-medium">
              Email
              <input
                required
                type="email"
                name="email"
                className="min-h-12 rounded-xl border border-line bg-white px-3 outline-none focus:border-steel"
              />
            </label>
            <label className="grid gap-2 text-sm font-medium">
              Project brief
              <textarea
                required
                name="brief"
                rows={4}
                className="rounded-xl border border-line bg-white px-3 py-3 outline-none focus:border-steel"
              />
            </label>
            <label className="flex items-start gap-3 text-sm text-ink-soft">
              <input required type="checkbox" className="mt-1" />
              <span>
                I agree to an Eleva representative contacting me by phone, email, or WhatsApp
                regarding this enquiry.
              </span>
            </label>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button type="submit" className="btn btn-primary">
                Send project brief
              </button>
              <div className="text-sm text-ink-soft">
                <a href="#" className="underline underline-offset-2">
                  Privacy Policy
                </a>
                {" · "}
                <a href="#" className="underline underline-offset-2">
                  Terms of Use
                </a>
              </div>
            </div>
            {submitted ? (
              <p className="text-sm font-medium text-steel">
                Thanks — your brief is ready. An Eleva representative will follow up shortly.
              </p>
            ) : null}
          </form>
        </div>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="relative z-[1] border-t border-line bg-[#101820] text-white">
      <div className="mx-auto grid w-[min(1180px,calc(100%-2.5rem))] gap-10 py-14 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div>
          <div className="display text-3xl">Eleva</div>
          <p className="mt-3 max-w-md text-lg text-white/85">{footer.blurb}</p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-white/60">
            {footer.description}
          </p>
        </div>
        <div>
          <div className="text-sm font-semibold tracking-[0.14em] text-white/50 uppercase">
            Contact
          </div>
          <div className="mt-4 space-y-2 text-sm text-white/80">
            <p>{footer.company}</p>
            <a href="tel:18001217765" className="block hover:text-white">
              {footer.phone}
            </a>
            <a href="mailto:care@eleva.in" className="block hover:text-white">
              {footer.email}
            </a>
          </div>
          <div className="mt-6 flex flex-wrap gap-3 text-sm text-white/70">
            <a href="https://wa.me/918007267765">WhatsApp</a>
            <a href="#">Instagram</a>
            <a href="#">LinkedIn</a>
            <a href="#">Facebook</a>
          </div>
        </div>
        <div>
          <div className="text-sm font-semibold tracking-[0.14em] text-white/50 uppercase">
            Explore
          </div>
          <div className="mt-4 grid gap-2 text-sm text-white/80">
            {footer.explore.map((item) => (
              <a key={item} href="#projects" className="hover:text-white">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex w-[min(1180px,calc(100%-2.5rem))] flex-col gap-2 py-5 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Eleva Elevators & Escalators Pvt. Ltd.</p>
          <p>
            <a href="#">Privacy Policy</a>
            <span className="mx-2">·</span>
            <a href="#">Terms of Use</a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export function FloatingActions() {
  return (
    <div className="float-bar">
      <a href="#contact" className="btn btn-primary shadow-lg shadow-black/15">
        Enquire
      </a>
      <a
        href="https://wa.me/918007267765"
        className="btn bg-[#1f9d55] text-white shadow-lg shadow-black/15 hover:bg-[#188448]"
      >
        WhatsApp
      </a>
      <a href="tel:18001217765" className="btn btn-secondary shadow-lg shadow-black/10">
        Call Now
      </a>
    </div>
  );
}
