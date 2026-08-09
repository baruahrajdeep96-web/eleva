"use client";

import {
  Children,
  isValidElement,
  type ReactElement,
  type ReactNode,
} from "react";
import { motion, useReducedMotion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

export const textFadeContainer = {
  hidden: { opacity: 0 },
  shown: {
    opacity: 1,
    transition: {
      duration: 0.45,
      ease,
      when: "beforeChildren" as const,
      staggerChildren: 0.18,
      delayChildren: 0.12,
    },
  },
};

export const textFadeItem = {
  hidden: { opacity: 0, y: 20 },
  shown: {
    opacity: 1,
    y: 0,
    transition: { duration: 1.85, ease },
  },
};

type PanelTextFadeProps = {
  active: boolean;
  children: ReactElement<{ children?: ReactNode; className?: string }>;
};

/** Slow staggered fade for a panel’s top-level text blocks. */
export function PanelTextFade({ active, children }: PanelTextFadeProps) {
  const reduceMotion = useReducedMotion();
  const child = Children.only(children);
  const className = isValidElement(child) ? (child.props.className ?? "") : "";
  const items = isValidElement(child) ? child.props.children : children;

  if (reduceMotion) {
    return (
      <div
        className={`story-panel-inner ${className}`}
        style={{ opacity: active ? 1 : 0 }}
      >
        {items}
      </div>
    );
  }

  return (
    <motion.div
      className={`story-panel-inner ${className}`}
      initial="hidden"
      animate={active ? "shown" : "hidden"}
      variants={textFadeContainer}
    >
      {Children.map(items, (node, index) => (
        <motion.div key={index} variants={textFadeItem}>
          {node}
        </motion.div>
      ))}
    </motion.div>
  );
}

type InViewTextFadeProps = {
  className?: string;
  children: ReactNode;
};

/** One-shot slow fade when footer / off-story content enters the viewport. */
export function InViewTextFade({ className, children }: InViewTextFadeProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.25 }}
      variants={textFadeContainer}
    >
      {Children.map(children, (node, index) => (
        <motion.div key={index} variants={textFadeItem}>
          {node}
        </motion.div>
      ))}
    </motion.div>
  );
}
