import { routes } from "@/config/site";
import { products } from "@/content/products";

/**
 * Value Lab: the hub (`/value-lab`) and the Amoeba study (`/amoeba-value-lab`). Every figure is the run's own.
 *
 * Product names are written plainly; the pages keep each one out of translation (`named()`). The minus signs
 * (U+2212), the curly apostrophes and the no-break space between a figure and its unit are meant.
 */

/** A run of text: one string, or pieces where a piece may be bold. */
export type CaseStudyText = string | readonly (string | { readonly b: string })[];

/** The studies' marks: one stroke icon each for the features, the steps and the safety cards. */
export type CaseStudyIcon = "node" | "wl" | "rb" | "safe";

/** One column of the steps: a bar on the scale of where it started. */
export interface CaseStudyCostStep {
  readonly kind: "start" | "drop" | "end";
  /** Where the bar starts: 0 for a bar that stands on the axis. */
  readonly from: number;
  readonly amount: number;
  readonly label: string;
  readonly name: string;
  readonly date: string;
}

/** One step of what the product did: its mark, its title and date, its text, its picture and what it saved. */
export interface CaseStudyStep {
  readonly id: string;
  readonly icon: CaseStudyIcon;
  readonly title: string;
  readonly date: string;
  readonly text: CaseStudyText;
  readonly pill: string;
}

/**
 * The day the /value-lab hub's content last changed (its h1, deck, cards and Want to be next?), for the sitemap's
 * `lastmod` only: the page does not print it. Whoever changes the hub's content moves this to that day in the same PR;
 * never the build's date.
 */
export const caseStudiesHubLastUpdated = "3 November 2026";

/**
 * The day the Amoeba study's content last changed, for the sitemap's `lastmod` only: the page prints the day its result
 * was published (`band.date`), which a later edit does not move. Whoever changes the study moves this in the same PR.
 */
export const amoebaStudyLastUpdated = "3 November 2026";

/**
 * One disk card: its badge, its name, what it is, its disks as runs of
 * squares (one square per 8 GiB, a run per disk), its size, and a note.
 */
export interface CaseStudyDiskCard {
  readonly badge: string;
  readonly name: string;
  readonly kind?: string;
  /** Each disk's size in GiB, one run of squares each; none draws no squares (the pool the folders moved to). */
  readonly disks: readonly number[];
  /** The size ("96 GiB"); none draws none. */
  readonly size?: string;
  readonly tone: "keep" | "old" | "gone" | "new";
  readonly note?: string;
}

/** One cell of a study's table: its words, and the good green or the muted grey. */
export interface CaseStudyCell {
  readonly text: string;
  readonly tone?: "good" | "muted";
}

/** One stage of "What the test app felt": its name, the time 99 in 100 writes took, and the slowest, in ms. */
interface CaseStudyStage {
  readonly name: string;
  readonly p99: number;
  readonly slowest: number;
}

/** The Amoeba study's six numbered sections; their ids are the page's addresses. */
export type AmoebaStudySectionId =
  | "the-starting-point"
  | "connecting-amoeba"
  | "what-amoeba-did"
  | "how-the-apps-and-data-came-through"
  | "how-they-stayed-safe"
  | "the-result";

/** One square of a disk run stands for this many GiB. */
export const GIB_PER_SQUARE = 8;

/**
 * `/amoeba-value-lab`: Amoeba on two of our own lab VMs on Azure, 19 October 2026.
 *
 * 🔴 NOTHING THAT NAMES A VM. The study names no VM, disk, resource, ID, subscription, region, size code, version or
 * time of day: the VMs are "Lab VM A" and "Lab VM B", the folders "folders". Money is Amoeba's own figure at
 * Azure list prices.
 */
export const amoebaStudy = {
  route: routes.caseStudyAmoebaLabVms,
  meta: {
    title: "How Amoeba rightsized our btrfs pool by 25%",
    description:
      "Amoeba case study: on our own Azure lab VM, a btrfs pool went from 96 GiB to 72 GiB while it stayed mounted, with 0 app errors.",
  },
  hero: {
    kicker: "Value Lab · Amoeba on Azure VMs · October 2026",
    /** The h1, its second half on a line of its own in the good green. */
    title: "How Amoeba rightsized our own lab VM’s",
    titleGreen: "btrfs pool by 25%",
    deck: [
      "On an Azure lab VM, Amoeba shrank the pool from ",
      { b: "96 GiB to 72 GiB" },
      " while it stayed mounted. Our test app logged 0 errors.",
    ] satisfies CaseStudyText,
  },
  /** The result, under the hero: the date and who publishes it, the four figures in one line, what Amoeba is. */
  band: {
    label: "The result",
    date: "19 October 2026",
    by: " · Published by ",
    publisher: { text: "Zoorik", href: routes.about },
    stats: [
      { value: "−25%", label: "pool size on Lab VM A", good: true },
      { value: "96 → 72 GiB", label: "holding the same 60.07 GiB of data", good: false },
      { value: "0", label: "lost mounts or test app errors", good: true },
      { value: "8 min 14 s", label: "from our click to the smaller pool", good: false },
    ],
    about: [
      { b: "Amoeba" },
      " is Zoorik’s block storage optimization for Windows and Linux VMs on Azure and AWS. It moves a VM’s data disks onto one btrfs pool sized to the data, with room to grow. Then it rightsizes the pool as the data changes, without any downtime.",
    ] satisfies CaseStudyText,
  },
  sections: [
    { id: "the-starting-point", title: "Starting point" },
    { id: "connecting-amoeba", title: "Connecting Amoeba" },
    { id: "what-amoeba-did", title: "What Amoeba did" },
    { id: "how-the-apps-and-data-came-through", title: "Effect on the apps and data" },
    { id: "how-they-stayed-safe", title: "Safeguards" },
    { id: "the-result", title: "Result" },
  ] satisfies readonly { id: AmoebaStudySectionId; title: string }[],
  start: {
    text: "This study follows two of our own lab VMs on Azure on 19 October 2026. On each, a test app of ours keeps writing to the data folders.",
    label:
      "Lab VM A: a btrfs pool of 64 and 32 GiB disks, 96 GiB, holding 60.07 GiB, on Manual. Lab VM B: new, two 32 GiB disks, about 10 GiB of data on each.",
    vms: [
      {
        badge: "Manual",
        name: "Lab VM A",
        kind: "Data on a btrfs pool",
        disks: [64, 32],
        size: "96 GiB",
        tone: "keep",
        note: "60.07 GiB of data",
      },
      {
        badge: "New",
        name: "Lab VM B",
        kind: "Two disks, not yet onboarded",
        disks: [32, 32],
        size: "64 GiB",
        tone: "old",
        note: "About 10 GiB of data on each disk",
      },
    ] satisfies readonly CaseStudyDiskCard[] as readonly CaseStudyDiskCard[],
    /** The line under the VMs, its two halves at either end. */
    when: "On 19 October 2026, as each VM’s step began",
    total: "2 lab VMs on Azure · 1 on a btrfs pool, 1 new",
  },
  connect: {
    text: [
      "One click in the Amoeba console onboarded the new Lab VM B. Amoeba installed its agent on the VM by itself, and the agent was running in under a minute and a half. Amoeba then watched the VM’s data and started the move on its own.",
      "Lab VM A was onboarded before 19 October.",
    ],
    features: [
      {
        icon: "rb",
        title: "Move onto a pool",
        text: "Copies a VM’s data onto one btrfs pool while its apps run, then switches each folder to the pool.",
      },
      {
        icon: "node",
        title: "Shrink, one disk at a time",
        text: "When the data goes down, moves it off one disk, then removes that disk. The pool stays mounted.",
      },
      {
        icon: "wl",
        title: "Auto or Manual",
        text: "Per VM, shrinks start on their own or wait for your click.",
      },
    ] satisfies readonly { icon: CaseStudyIcon; title: string; text: string }[],
  },
  /** "What Amoeba did": two steps, each its head, its text, its picture and a pill. */
  did: {
    move: {
      id: "move-onto-a-pool",
      icon: "rb",
      title: "Move onto a pool",
      date: "19 Oct",
      text: [
        "On Lab VM B, Amoeba built a btrfs pool beside the two source disks. It copied both folders while our test app kept writing, then copied what had changed and switched both folders to the pool. ",
        { b: "No write failed" },
        " at the switch, and writing never paused for more than 1.5 seconds. Amoeba then took a safety snapshot of each source disk and deleted the disk.",
      ],
      pill: "2 folders moved · 0 failed writes at the switch",
    } satisfies CaseStudyStep,
    swap: {
      label:
        "Lab VM B: both folders moved from two 32 GiB source disks onto a btrfs pool; each source disk was snapshotted, then deleted.",
      before: {
        badge: "Before",
        name: "Source disks",
        kind: "2 × 32 GiB, both folders",
        disks: [32, 32],
        tone: "old",
      } satisfies CaseStudyDiskCard as CaseStudyDiskCard,
      after: {
        badge: "After",
        name: "btrfs pool",
        kind: "both folders",
        disks: [],
        tone: "new",
        note: "Source disks: a safety snapshot each, then deleted",
      } satisfies CaseStudyDiskCard as CaseStudyDiskCard,
    },
    shrink: {
      id: "shrink-on-a-click",
      icon: "node",
      title: "Shrink on our click",
      date: "19 Oct",
      text: [
        "Lab VM A is set to Manual, so its shrinks wait for us. First, Amoeba packed the pool’s data more tightly, freeing 5.00 GiB inside the pool at no extra cost. Then it planned a shrink and waited for our click. It added an 8 GiB disk, moved 16.06 GiB off the 32 GiB disk in 2 minutes 55 seconds, then removed and deleted that disk. ",
        { b: "8 minutes 14 seconds" },
        " from our click to done.",
      ],
      pill: "−24 GiB of disk",
    } satisfies CaseStudyStep,
    /** The shrink's disks: each card is named by its badge. */
    shrinkDisks: {
      label:
        "Lab VM A: the 64 GiB disk stays. The 32 GiB disk is removed after 16.06 GiB moved off it. An 8 GiB disk is added. 96 GiB becomes 72 GiB.",
      disks: [
        { badge: "Stays", name: "Disk", disks: [64], size: "64 GiB", tone: "keep" },
        {
          badge: "Removed",
          name: "Disk",
          disks: [32],
          size: "32 GiB",
          tone: "gone",
          note: "16.06 GiB moved off",
        },
        { badge: "Added", name: "Disk", disks: [8], size: "8 GiB", tone: "new" },
      ] satisfies readonly CaseStudyDiskCard[] as readonly CaseStudyDiskCard[],
    },
  },
  through: {
    text: "The move is the big step for an app: its folders switch from the source disks to the pool. On Lab VM B, our test app wrote to both folders every second. A write counted only once it was saved to disk.",
    felt: {
      caption: "Write times on Lab VM B",
      unit: "milliseconds: 99 in 100 writes, and the slowest",
      alt: "Write times on Lab VM B, in milliseconds, for 99 in 100 writes and for the slowest write: Before the move, 18 and 198; Copying folder 1, 26 and 270; Copying folder 2, with our 1.5 GiB burst, 28 and 2,420; Last copy and switch, 20 and 68.",
      /** Each stage's bar is the time 99 in 100 writes took, the longest at 78% of the row; the slowest write after it. */
      stages: [
        { name: "Before the move", p99: 18, slowest: 198 },
        { name: "Copying folder 1", p99: 26, slowest: 270 },
        { name: "Copying folder 2, with our 1.5 GiB burst", p99: 28, slowest: 2420 },
        { name: "Last copy and switch", p99: 20, slowest: 68 },
      ] satisfies readonly CaseStudyStage[] as readonly CaseStudyStage[],
      up: "At the switch: 0 failed writes, no pause over 1.5 seconds and 0 lost mounts.",
    },
    checked: {
      caption: "What we checked",
      /** The rows' column, named for a screen reader only. */
      measure: "Check",
      columns: ["Lab VM A", "Lab VM B, through the move"],
      rows: [
        {
          name: "Test app",
          cells: [
            { text: "0 errors", tone: "good" },
            { text: "No write failed", tone: "good" },
          ],
        },
        {
          name: "Folders mounted",
          cells: [
            {
              text: "5,677 of 5,677 checks before the shrink, and 118 of 118 during it",
              tone: "good",
            },
            { text: "Every check", tone: "good" },
          ],
        },
        {
          name: "Checksums matched",
          cells: [
            { text: "not checked", tone: "muted" },
            { text: "Every test file, before and after the switch", tone: "good" },
          ],
        },
      ] satisfies readonly { name: string; cells: readonly CaseStudyCell[] }[],
    },
    means: [
      { b: "What this means:" },
      " through the move, 99 in 100 writes took 28 ms or less. The slowest, 2,420 ms, came during our own 1.5 GiB burst. In every other stage, no write took over 270 ms. A service that keeps its data open, like a database, gets a short restart at the switch. Our test app was not restarted. Lab VM A’s test app records no timings, so its speed during the shrink was not measured.",
    ] satisfies CaseStudyText,
  },
  safe: [
    {
      title: "Snapshot first",
      text: "After the move, Amoeba took a safety snapshot of each source disk before deleting it.",
    },
    {
      title: "Data off first",
      text: "The 32 GiB disk left the pool only after its 16.06 GiB of data moved to the other disks. The folders stayed mounted.",
    },
    {
      title: "Manual waits for you",
      text: "On Manual, Amoeba planned Lab VM A’s shrink, then waited for our click before it changed any disk.",
    },
  ],
  result: {
    pool: {
      caption: "Lab VM A’s btrfs pool",
      unit: "GiB",
      alt: "Lab VM A’s btrfs pool: 96 GiB before; minus 24 GiB from the shrink on 19 Oct; 72 GiB after.",
      /** The scale's top: the pool before the shrink. */
      top: 96,
      steps: [
        { kind: "start", from: 0, amount: 96, label: "96 GiB", name: "Before", date: "19 Oct" },
        {
          kind: "drop",
          from: 72,
          amount: 24,
          label: "−24 GiB",
          name: "The shrink",
          date: "19 Oct",
        },
        { kind: "end", from: 0, amount: 72, label: "72 GiB", name: "After", date: "19 Oct" },
      ] satisfies readonly CaseStudyCostStep[] as readonly CaseStudyCostStep[],
    },
    table: {
      caption: "Before and after",
      columns: ["Lab VM", "Before", "After", "Difference", "Each month"],
      rows: [
        {
          name: "Lab VM A, Manual",
          cells: [
            { text: "96 GiB" },
            { text: "72 GiB" },
            { text: "24 GiB less", tone: "good" },
            { text: "$3.60 less", tone: "good" },
          ],
        },
      ] satisfies readonly { name: string; cells: readonly CaseStudyCell[] }[],
      /** Under the table: where the money figure comes from. */
      cap: "Each month: Amoeba’s own figure, at Azure list prices.",
    },
    share: {
      caption: "Share of Lab VM A’s pool removed",
      alt: "25% less",
      value: "25%",
      word: "less",
      /** The ring's green arc: what the shrink removed of the pool before it. */
      removed: 24,
      of: 96,
      line: "24 of 96 GiB, holding the same 60.07 GiB of data",
    },
  },
  fine: "Zoorik’s own lab VMs on Azure, on 19 October 2026. The figures show Amoeba as it ran that day. Each VM ran Linux and a test app of ours, not a customer’s workload. In the lab, Amoeba read a shorter history of each VM’s data than it does for a customer. So its timing differed, and it sized each pool more tightly. A pool’s size is the total of its disks. Results depend on each VM’s data.",
} as const;

/** One bar of a study's card: the value it is drawn to, how that is printed, and its name. */
interface ValueLabBar {
  readonly value: number;
  readonly label: string;
  readonly name: string;
}

/** A study's card on the hub's band: its flag, the mark, its name and line, its two bars on one scale, its link. */
export interface ValueLabCard {
  readonly flag: string;
  readonly title: string;
  readonly line: string;
  readonly before: ValueLabBar;
  readonly after: ValueLabBar;
  /** Under the bars: what they measure ("a month", "btrfs pool"). */
  readonly per: string;
  readonly href: string;
  /** Its way in, by the study's own name: "Read the Coral Value Lab study". */
  readonly read: string;
}

const amoebaPool = amoebaStudy.result.pool;
const amoebaBefore = amoebaPool.steps[0]!;
const amoebaAfter = amoebaPool.steps[amoebaPool.steps.length - 1]!;

/**
 * Value Lab, the hub: what the studies saved so far, the two studies' cards, "Want to be next?" under them, then the
 * closing row. The Amoeba study's figures are read from its content above. The hub draws no client studies until the
 * first one exists.
 */
export const caseStudiesHub = {
  /** The `<title>`'s own words, before " | Zoorik", and the description. */
  meta: {
    title: "Value Lab",
    description:
      "Coral and Amoeba case studies from our own AKS cluster and Azure lab VMs: what each reduced, with every figure at list prices.",
  },
  hero: {
    title: "Value Lab",
    deck: "Coral and Amoeba case studies from our own AKS cluster and Azure lab VMs, every figure at list prices.",
  },
  /** Beside the hero's words: what the Coral study saved, its bill before less its bill after, at Azure list prices. */
  total: {
    label: "Saved so far",
    asOf: "12 October 2026",
    asOfLabel: "As of 12 Oct 2026",
    amount: 213.89,
    unit: "a month",
    line: `About $2,567 a year, from the ${products.coral.name} study at Azure list prices.`,
  },
  /** The band, named for a screen reader: the studies' cards and "Want to be next?". */
  label: "Value Lab studies",
  /**
   * The studies' cards, side by side on the band, each flagged by what it optimizes: our own cluster, its machine cost
   * before and with Coral on one scale; then our own lab VM, its btrfs pool before and with Amoeba. "Want to be next?"
   * takes its own row under the pair. Only the Coral study counts towards "Saved so far".
   */
  cards: [
    {
      flag: "Kubernetes",
      title: "Our own AKS cluster",
      line: "Coral reduced its machine cost by 58% in eight days.",
      before: { value: 368.65, label: "$368.65", name: "Before" },
      after: { value: 154.76, label: "$154.76", name: "With Coral" },
      per: "a month",
      href: routes.caseStudyCoralDevCluster,
      read: `Read the ${products.coral.name} Value Lab study`,
    },
    {
      flag: "Block storage",
      title: "Our own Azure lab VM",
      /* "25%" is the study's own "−25%" (`band.stats[0]`); "stayed mounted" its "0 lost mounts" (`band.stats[2]`). */
      line: `Amoeba rightsized its btrfs pool by ${amoebaStudy.band.stats[0].value.replace("−", "")} while it stayed mounted.`,
      before: { value: amoebaBefore.amount, label: amoebaBefore.label, name: "Before" },
      after: { value: amoebaAfter.amount, label: amoebaAfter.label, name: "With Amoeba" },
      per: "btrfs pool",
      href: amoebaStudy.route,
      read: `Read the ${products.amoeba.name} Value Lab study`,
    },
  ] satisfies readonly ValueLabCard[] as readonly ValueLabCard[],
  /**
   * The navy card under the pair: how to become the next study, the design partner program. The closing row under it
   * already offers the free assessment, so this card does not repeat it.
   */
  next: {
    title: "Want to be next?",
    body: "Design partners run Coral and Amoeba free on non-production clusters and disks. If you agree, your results become a case study.",
    go: "Become a design partner",
    href: routes.designPartners,
  },
} as const;
