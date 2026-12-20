/**
 * The Zoorik logo and the brand 2.0 mark. Every number below is the drawing's;
 * this file only gives them names.
 *
 * ─── THE LOGO (the shield logo, chosen 20 Dec 2026) ────────────────────────
 * Eight filled shields round a solid core: each shield 58 × 78 with a 5.5
 * round stroke, at radius 132; the core 73. In the 512 canvas the mark is
 * scaled by 1.37956 about the centre, so the shields' outer tips meet the box
 * the 2.0 mark had (16.302 16.302 479.397 479.397). Beside it "zoorik" in Fira
 * Sans Regular, as outlines: the mark 1.45× the word's first drawing, 40 units
 * from the z, the letters 9% of an em closer than the font sets them. Drawn by
 * the lockup (`BrandLogo`), the mark alone (`BrandMark`) and the tab icons.
 *
 * ─── THE 2.0 MARK ──────────────────────────────────────────────────────────
 * Still drawn by the heroes' turning mark, /careers, the value labs, the
 * install cards and /brand-assets. Fifteen squares round a solid core of
 * radius 104 on the 512 canvas: ten on the outer ring at radius 210, of side
 * 42, or 50 for the five whose spoke has no inner square ("lone squares"), and
 * five of side 34 on the inner ring at radius 144.46. One colour throughout.
 */

/** One shield, about its own centre, point up; the mark turns eight of them out to the ring. */
export const SHIELD_PATH = "M0,-39 L29,-26 L29,-2 Q29,27 0,39 Q-29,27 -29,-2 L-29,-26 Z";

/** The shield mark in the 512 canvas: eight shields at radius 132, scaled about the centre, and the core. */
export const SHIELD_MARK = {
  count: 8,
  ring: 132,
  stroke: "5.5",
  scale: "1.37956",
  core: { cx: "256", cy: "256", r: "100.708" },
} as const;

/** One square of the 2.0 mark: x, y, side, turn, and the centre it turns about. */
export type MarkSquare = readonly [
  x: string,
  y: string,
  side: string,
  angle: string,
  cx: string,
  cy: string,
];

/** The outer ring: ten squares at radius 210 (42, or 50 where the spoke has no inner square). */
export const MARK_OUTER: readonly MarkSquare[] = [
  ["235.00", "25.00", "42.0", "-45.00", "256.00", "46.00"],
  ["107.57", "61.11", "50.0", "-81.00", "132.57", "86.11"],
  ["35.28", "170.11", "42.0", "-117.00", "56.28", "191.11"],
  ["31.28", "295.89", "50.0", "-153.00", "56.28", "320.89"],
  ["111.57", "404.89", "42.0", "-189.00", "132.57", "425.89"],
  ["231.00", "441.00", "50.0", "-225.00", "256.00", "466.00"],
  ["358.43", "404.89", "42.0", "-261.00", "379.43", "425.89"],
  ["430.72", "295.89", "50.0", "-297.00", "455.72", "320.89"],
  ["434.72", "170.11", "42.0", "-333.00", "455.72", "191.11"],
  ["354.43", "61.11", "50.0", "-369.00", "379.43", "86.11"],
];

/** The inner ring: five squares of 34 at radius 144.46. */
export const MARK_INNER: readonly MarkSquare[] = [
  ["239.00", "94.54", "34.0", "-45.00", "256.00", "111.54"],
  ["101.61", "194.36", "34.0", "-117.00", "118.61", "211.36"],
  ["154.09", "355.87", "34.0", "-189.00", "171.09", "372.87"],
  ["323.91", "355.87", "34.0", "-261.00", "340.91", "372.87"],
  ["376.39", "194.36", "34.0", "-333.00", "393.39", "211.36"],
];

/** The 2.0 core, solid, at the canvas centre. */
export const MARK_CORE = { cx: "256", cy: "256", r: "104" } as const;

/**
 * The lockup's box: the mark in a square at its left (its own box the mark's
 * ink, 16.302 16.302 479.397 479.397), and the word after it, in the units the
 * logo was drawn in. The box's ratio, width over height, is 3.1956.
 */
export const LOCKUP = {
  viewBox: "19.062 -13.938 1610.162 503.875",
  mark: {
    x: "19.062",
    y: "-13.938",
    width: "503.875",
    height: "503.875",
    viewBox: "16.302 16.302 479.397 479.397",
  },
} as const;

/** The mark alone, in the same box the lockup gives it (the free assessment's card). */
export const MARK_VIEWBOX = "16.302 16.302 479.397 479.397";

/** "zoorik" in Fira Sans Regular, one path per glyph: its placement, then its outline. */
export const WORDMARK: readonly (readonly [transform: string, d: string])[] = [
  [
    "translate(551.362 374) scale(0.463000 -0.463000)",
    "M404 527V457L129 77H407L396 0H25V69L299 449H48V527Z",
  ],
  [
    "translate(708.770 374) scale(0.463000 -0.463000)",
    "M527 264Q527 182 499.0 119.5Q471 57 418.0 22.5Q365 -12 292 -12Q181 -12 119.0 62.0Q57 136 57 263Q57 345 85.0 407.5Q113 470 166.0 504.5Q219 539 293 539Q404 539 465.5 465.0Q527 391 527 264ZM156 263Q156 62 292 62Q428 62 428 264Q428 465 293 465Q156 465 156 263Z",
  ],
  [
    "translate(937.491 374) scale(0.463000 -0.463000)",
    "M527 264Q527 182 499.0 119.5Q471 57 418.0 22.5Q365 -12 292 -12Q181 -12 119.0 62.0Q57 136 57 263Q57 345 85.0 407.5Q113 470 166.0 504.5Q219 539 293 539Q404 539 465.5 465.0Q527 391 527 264ZM156 263Q156 62 292 62Q428 62 428 264Q428 465 293 465Q156 465 156 263Z",
  ],
  [
    "translate(1166.211 374) scale(0.463000 -0.463000)",
    "M376 533 359 443Q335 449 313 449Q264 449 234.0 413.0Q204 377 187 301V0H95V527H174L183 420Q204 479 240.0 509.0Q276 539 324 539Q352 539 376 533Z",
  ],
  [
    "translate(1303.260 374) scale(0.463000 -0.463000)",
    "M187 527V0H95V527ZM205 717Q205 690 187.0 672.5Q169 655 140 655Q112 655 94.0 672.5Q76 690 76 717Q76 744 94.0 762.0Q112 780 140 780Q169 780 187.0 762.0Q205 744 205 717Z",
  ],
  [
    "translate(1392.168 374) scale(0.463000 -0.463000)",
    "M187 750V0H95V739ZM490 527 296 294 512 0H402L193 288L387 527Z",
  ],
];
