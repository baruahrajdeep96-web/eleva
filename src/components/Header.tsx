"use client";

import { useEffect, useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { navLinks } from "@/data/content";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-line bg-white/85 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex w-[min(1180px,calc(100%-2.5rem))] items-center justify-between gap-4 py-4">
        <a href="#top" className="relative z-10">
          <div
            className={`display text-2xl tracking-tight ${
              scrolled ? "text-ink" : "text-white"
            }`}
          >
            ELEVA
          </div>
          <div
            className={`text-[0.68rem] font-medium tracking-[0.08em] ${
              scrolled ? "text-ink-soft" : "text-white/70"
            }`}
          >
            Elevators & Automated Parking Systems
          </div>
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <div
              key={link.label}
              className="relative"
              onMouseEnter={() => setActiveMenu(link.label)}
              onMouseLeave={() => setActiveMenu(null)}
            >
              <a
                href={link.href}
                className={`inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium transition ${
                  scrolled
                    ? "text-ink/85 hover:bg-black/5"
                    : "text-white/90 hover:bg-white/10"
                }`}
              >
                {link.label}
                {link.children ? <ChevronDown size={14} /> : null}
              </a>
              {link.children && activeMenu === link.label ? (
                <div className="absolute left-0 top-full min-w-[240px] rounded-2xl border border-line bg-white p-2 shadow-xl shadow-black/10">
                  {link.children.map((child) => (
                    <a
                      key={child}
                      href={link.href}
                      className="block rounded-xl px-3 py-2 text-sm text-ink-soft hover:bg-bg hover:text-ink"
                    >
                      {child}
                    </a>
                  ))}
                </div>
              ) : null}
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href="#contact" className="btn btn-primary hidden sm:inline-flex">
            Enquire
          </a>
          <button
            type="button"
            aria-label="Toggle menu"
            className={`inline-flex h-11 w-11 items-center justify-center rounded-full border lg:hidden ${
              scrolled
                ? "border-line bg-white text-ink"
                : "border-white/25 bg-white/10 text-white"
            }`}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-line bg-white lg:hidden">
          <div className="mx-auto flex w-[min(1180px,calc(100%-2.5rem))] flex-col gap-1 py-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="rounded-xl px-3 py-3 text-base font-medium text-ink hover:bg-bg"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a href="#contact" className="btn btn-primary mt-2" onClick={() => setOpen(false)}>
              Enquire
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
