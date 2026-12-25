/* These modules are also read on the server, where there is no page: nothing here may touch one without asking. */
const page = typeof document !== "undefined";

export const $ = (selector, within = document) => within.querySelector(selector);
export const $$ = (selector, within = document) => [...within.querySelectorAll(selector)];
export const root = page ? document.documentElement : null;

/** Whether the reader has asked for less motion. */
export const still = page ? matchMedia("(prefers-reduced-motion:reduce)") : { matches: true };

/** A typeface by its variable: next/font gives each family a name of its own in every build. */
const face = (variable) => (page ? getComputedStyle(root).getPropertyValue(variable).trim() : "");
export const sans = `${face("--font-inter")},system-ui,sans-serif`;
export const mono = `${face("--font-plex-mono")},ui-monospace,Menlo,monospace`;

/** An outline to draw on a canvas. */
export const outline = (d) => (page ? new Path2D(d) : null);

/** The two typefaces the drawings write with, once they are there. */
export const faces = () =>
  Promise.all([`400 12px ${mono}`, `500 14px ${sans}`].map((font) => document.fonts.load(font)));
