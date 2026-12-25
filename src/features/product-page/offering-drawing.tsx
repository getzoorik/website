import type { JSX } from "react";

import type { OfferingDrawing as OfferingDrawingKey } from "@/content/product-page";

/**
 * The offerings' drawings under What <product> does, one per row in its 88×52
 * slot: thin strokes, squares, the accent, and no figures.
 *
 * Each is drawn in its "before" state; the row being read plays it to its
 * "after" in the tour's 4.8 s (product-tour.css, keyed on the row's
 * `aria-selected`), and under reduced motion every drawing holds its "after".
 * The sheet draws the classes (`.mv-*`).
 *
 *   disks     Monitoring: used space filling three disks;
 *   saving    Savings insights: the cost, and its unused tail turned saved;
 *   pool      Rightsizing: a pool of four disks loses one.
 *
 * Decorative: the slot that holds it is `aria-hidden`, and the row's title and
 * line say what it shows.
 */
const DRAWINGS: Record<OfferingDrawingKey, JSX.Element> = {
  disks: (
    <>
      <rect className="mv-disk" x="4.5" y="8.5" width="79" height="9" rx="1" />
      <rect className="mv-fill f1" x="5" y="9" width="40" height="8" />
      <rect className="mv-disk" x="4.5" y="21.5" width="79" height="9" rx="1" />
      <rect className="mv-fill f2" x="5" y="22" width="22" height="8" />
      <rect className="mv-disk" x="4.5" y="34.5" width="79" height="9" rx="1" />
      <rect className="mv-fill f3" x="5" y="35" width="56" height="8" />
    </>
  ),
  saving: (
    <>
      <line x1="4" y1="44.5" x2="84" y2="44.5" className="mv-base" />
      <rect className="mv-use" x="4" y="18" width="46" height="14" />
      <rect className="mv-req mv-tail" x="51" y="18" width="33" height="14" />
      <rect className="mv-ok mv-save" x="51" y="18" width="33" height="14" />
    </>
  ),
  pool: (
    <>
      <line x1="4" y1="44.5" x2="84" y2="44.5" className="mv-base" />
      <rect className="mv-fill" x="6" y="18" width="40" height="18" />
      <rect className="mv-disk" x="5.5" y="17.5" width="18" height="19" rx="1" />
      <rect className="mv-disk" x="25.5" y="17.5" width="18" height="19" rx="1" />
      <rect className="mv-disk" x="45.5" y="17.5" width="18" height="19" rx="1" />
      <g className="mv-gone">
        <rect className="mv-disk" x="65.5" y="17.5" width="18" height="19" rx="1" />
      </g>
    </>
  ),
};

export function OfferingDrawing({
  drawing,
}: {
  readonly drawing: OfferingDrawingKey;
}): JSX.Element {
  return (
    <svg className="mv-svg" viewBox="0 0 88 52" focusable="false">
      {DRAWINGS[drawing]}
    </svg>
  );
}
