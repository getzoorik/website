/**
 * How it works — the words on Amoeba's three cards.
 *
 * The figures are a worked example, the one-pager's, at Azure list price, and the
 * marks beside them are drawn to those exact proportions: four 512 GiB disks holding
 * 1,000 GiB, moved onto one 1,208 GiB pool, and $292.88 a month becoming $97.00,
 * which is 66.88% removed. The page states no sizing rule: the pool is "sized to
 * your data, with room to grow".
 *
 * Edit a number here and the picture beside it becomes a lie — so a change to
 * any figure below is a change to the mark's proportion on the same card.
 *
 * 🔴 `description` IS NOT DEAD COPY. It renders in `.sr-only`, so a screen reader
 * gets the claim the picture makes; it is simply not painted.
 */

/**
 * Which dot the key row prints beside its label, named for the quantity rather
 * than the colour: the mark's own ink (`accent`), the neutral that stands for what
 * is not used (`line`), and the green that marks spend leaving (`good`).
 */
export type LegendTone = "accent" | "line" | "good";

/**
 * The mark a card carries. Three claims, three shapes: a COUNT is columns, a
 * SPLIT is one segmented rule, a RATIO of money is a donut.
 *
 *   `columns`  one bank of four disks, each filled to 48.83% (1,000 of 2,048 GiB);
 *   `rule`     the three segments' shares, as grid tracks;
 *   `donut`    the share of the cost that is kept, which the sheet reads as `--keep`.
 */
export type StepMark =
  | { readonly kind: "columns" }
  | { readonly kind: "rule"; readonly split: string }
  | { readonly kind: "donut"; readonly keep: string };

/** One row of the key at the foot of a card: dot, label left, figure right.
 *  It is also the text equivalent for the `aria-hidden` graphic above it. */
export interface LegendRow {
  readonly label: string;
  readonly value: string;
  readonly tone: LegendTone;
}

/** The one large light figure that leads the card, and its two captions. */
export interface StepKeyFigure {
  /** Above the figure — what the number is of. */
  readonly caption: string;
  /** The number itself, set at 400 weight and tabular. */
  readonly value: string;
  /** The unit, rendered inside the figure at 0.4em and muted. */
  readonly unit: string;
  /** Below the figure — the quantity it is measured against. */
  readonly sub: string;
}

export interface Step {
  /** The sequence index as it is printed: "01", not 1. `aria-hidden`, because
   *  the ordered reading of the cards comes from their order in the DOM. */
  readonly ordinal: string;
  /** No period: the mocks set every card title as a label. */
  readonly title: string;
  /** One muted line under the title, where a step has a catch the reader must
   *  see before the figure (02: "Services restart at the switch"). */
  readonly note?: string;
  /** The card's original prose lede, now screen-reader-only. */
  readonly description: string;
  readonly mark: StepMark;
  readonly figure: StepKeyFigure;
  /**
   * ONE row: the figure the step is about (one figure per step).
   * The key used to name every quantity the mark draws; the mocks cut it to the
   * one that is the step's point, and the `description` sentence still gives a
   * screen reader the rest. A one-tuple, so a second row cannot creep back in
   * through a content edit.
   */
  readonly legend: readonly [LegendRow];
}

export const howItWorksSteps: readonly Step[] = [
  {
    ordinal: "01",
    title: "Onboard a Windows or Linux VM",
    description:
      "You choose the VM and Amoeba installs its agent on it. The worked example has four 512 GiB data disks, 2,048 GiB provisioned, holding 1,000 GiB of data.",
    mark: { kind: "columns" },
    figure: {
      caption: "Data disks on the VM",
      value: "4",
      unit: "disks",
      /* The figure keeps its unit: a no-break space, as the mock writes it. */
      sub: "2,048 GiB provisioned",
    },
    legend: [{ label: "Data stored", value: "1,000 GiB", tone: "accent" }],
  },
  {
    ordinal: "02",
    title: "Move onto one pool",
    note: "Services restart at the switch",
    description:
      "The data mounts move onto one btrfs pool sized to your data, with room to grow. The services using those mounts restart at the switch. 1,000 GiB of data on a 1,208 GiB pool releases 840 GiB.",
    mark: { kind: "rule", split: "48.83fr 10.16fr 41.02fr" },
    figure: {
      caption: "Moved onto one pool",
      value: "1,208",
      unit: "GiB",
      sub: "down from 2,048 GiB",
    },
    legend: [{ label: "Released", value: "840 GiB", tone: "line" }],
  },
  {
    ordinal: "03",
    title: "Resize without any downtime",
    description:
      "The pool expands and shrinks while it stays mounted. At Azure list price in East US the worked example goes from $292.88 a month to $97.00, 66.88 percent less.",
    mark: { kind: "donut", keep: "33.12%" },
    figure: {
      caption: "Cost at list price",
      value: "$97.00",
      unit: "/mo",
      sub: "down from $292.88 /mo",
    },
    legend: [{ label: "Removed", value: "66.88%", tone: "good" }],
  },
];
