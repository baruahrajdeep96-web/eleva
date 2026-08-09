"use client";

import { useState, type ReactNode } from "react";

type ReadMoreProps = {
  children: ReactNode;
  label?: string;
  lessLabel?: string;
};

export default function ReadMore({
  children,
  label = "Read more",
  lessLabel = "Show less",
}: ReadMoreProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="mt-6">
      <button
        type="button"
        className="read-more-btn border border-white/30 bg-white/5 px-5 py-2.5 text-[11px] font-semibold tracking-[0.16em] text-white uppercase transition-colors hover:border-white/60 hover:bg-white/10"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? lessLabel : label}
      </button>
      <div
        className={`grid transition-[grid-template-rows,opacity] duration-700 ease-out ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">{children}</div>
      </div>
    </div>
  );
}
