/**
 * Explosion beats in hero-intro.mp4 (10s).
 * Each beat advances the horizontal story to the next panel.
 */
export const EXPLOSION_TIMES = [1.0, 3.0, 6.2, 7.2, 9.0] as const;

export const VIDEO_DURATION = 10;

/** Inclusive start bounds for each panel on the video timeline. */
export const PANEL_BOUNDS = [0, ...EXPLOSION_TIMES, VIDEO_DURATION] as const;

export const PANEL_IDS = [
  "hero",
  "services",
  "about",
  "projects",
  "reviews",
  "contact",
] as const;

export type PanelId = (typeof PANEL_IDS)[number];

export function panelIndexFromTime(time: number) {
  const t = ((time % VIDEO_DURATION) + VIDEO_DURATION) % VIDEO_DURATION;
  for (let i = PANEL_BOUNDS.length - 2; i >= 0; i -= 1) {
    if (t >= PANEL_BOUNDS[i]) return i;
  }
  return 0;
}

/** Chapter index from 0–1 story scroll, weighted to explosion spacing. */
export function panelIndexFromProgress(progress: number) {
  const weights = panelScrollWeights();
  const total = weights.reduce((a, b) => a + b, 0);
  let acc = 0;
  const p = Math.min(Math.max(progress, 0), 0.999);
  for (let i = 0; i < weights.length; i += 1) {
    acc += weights[i] / total;
    if (p < acc) return i;
  }
  return weights.length - 1;
}

/** Relative scroll weight per panel from the gap between explosion beats. */
export function panelScrollWeights() {
  const weights: number[] = [];
  for (let i = 0; i < PANEL_BOUNDS.length - 1; i += 1) {
    weights.push(Math.max(PANEL_BOUNDS[i + 1] - PANEL_BOUNDS[i], 0.5));
  }
  return weights;
}
