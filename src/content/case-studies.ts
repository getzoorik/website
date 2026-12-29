import { routes } from "@/config/site";
import { products } from "@/content/products";

/**
 * Value Lab: the hub (`/value-lab`). Every figure is the study's own.
 *
 * Product names are written plainly; the page keeps each one out of translation (`named()`).
 */

/**
 * The day the /value-lab hub's content last changed (its h1, deck, cards and Want to be next?), for the sitemap's
 * `lastmod` only: the page does not print it. Whoever changes the hub's content moves this to that day in the same PR;
 * never the build's date.
 */
export const caseStudiesHubLastUpdated = "30 December 2026";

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
  /** Under the bars: what they measure ("a month"). */
  readonly per: string;
  readonly href: string;
  /** Its way in, by the study's own name: "Read the Zoorik Value Lab study". */
  readonly read: string;
}

/**
 * Value Lab, the hub: what the study saved so far, its card with "Want to be next?" beside it, then the closing row.
 * The hub draws no client studies until the first one exists.
 */
export const caseStudiesHub = {
  /** The `<title>`'s own words, before " | Zoorik", and the description. */
  meta: {
    title: "Value Lab",
    description:
      "Zoorik case studies from our own AKS cluster: what it reduced, with every figure at list prices.",
  },
  hero: {
    title: "Value Lab",
    deck: "Zoorik case studies from our own AKS cluster, every figure at list prices.",
  },
  /** Beside the hero's words: what the Zoorik study saved, its bill before less its bill after, at Azure list prices. */
  total: {
    label: "Saved so far",
    asOf: "12 October 2026",
    asOfLabel: "As of 12 Oct 2026",
    amount: 213.89,
    unit: "a month",
    line: `About $2,567 a year, from the ${products.coral.name} study at Azure list prices.`,
  },
  /** The band, named for a screen reader: the study's card and "Want to be next?". */
  label: "Value Lab studies",
  /**
   * The study's card on the band, flagged by what it optimizes: our own cluster, its machine cost before and with Zoorik
   * on one scale. "Want to be next?" stands beside it.
   */
  cards: [
    {
      flag: "Kubernetes",
      title: "Our own AKS cluster",
      line: "Zoorik reduced its machine cost by 58% in eight days.",
      before: { value: 368.65, label: "$368.65", name: "Before" },
      after: { value: 154.76, label: "$154.76", name: "With Zoorik" },
      per: "a month",
      href: routes.caseStudyCoralDevCluster,
      read: `Read the ${products.coral.name} Value Lab study`,
    },
  ] satisfies readonly ValueLabCard[] as readonly ValueLabCard[],
  /**
   * The navy card beside the study: how to become the next study, the design partner program. The closing row under it
   * already offers the free assessment, so this card does not repeat it.
   */
  next: {
    title: "Want to be next?",
    body: "Design partners run Zoorik free on non-production clusters. If you agree, your results become a case study.",
    go: "Become a design partner",
    href: routes.designPartners,
  },
} as const;
