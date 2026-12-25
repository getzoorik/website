/**
 * The two products, as the site names them.
 *
 * Each product has a name and one exact descriptor, and the same two appear in
 * the header's Docs menu and on the guides and the FAQs:
 *
 *   Coral is "Kubernetes optimization on AKS and EKS".
 *   Amoeba is "Block storage optimization on Azure and AWS".
 *
 * The site says "optimization" for both, without "cost": "Kubernetes cost
 * optimization" is the pillar page's search. The words are here so that every
 * surface reads one sentence.
 */

export type ProductId = "amoeba" | "coral";

export interface Product {
  readonly id: ProductId;
  readonly name: string;
  /** The one line under the name. Exact: a paraphrase is a different claim.
   *  Its cloud pair is tied with no-break spaces, so a narrow menu or tile never
   *  ends a line on "AKS" or "Azure". */
  readonly descriptor: string;
  /** What the product is, as a search names it: the descriptor without its
   *  platforms. The structured data's sub-category and the site's `knowsAbout`. */
  readonly category: string;
  /** What the product works on, in a word or two: the product switch's line under each name. */
  readonly kind: string;
}

export const products: Readonly<Record<ProductId, Product>> = {
  amoeba: {
    id: "amoeba",
    name: "Amoeba",
    descriptor: "Block storage optimization on Azure\u00a0and\u00a0AWS",
    category: "Block storage optimization",
    kind: "Block storage",
  },
  coral: {
    id: "coral",
    name: "Coral",
    descriptor: "Kubernetes optimization on AKS\u00a0and\u00a0EKS",
    category: "Kubernetes optimization",
    kind: "Kubernetes",
  },
};

/**
 * What a product runs on, and the mark each chip carries.
 *
 * A platform is a claim, so the list is closed: a chip cannot be added by typing
 * a new label into a content file without also saying which mark it draws.
 */
export type Platform = "azure" | "aws" | "aks" | "windows" | "linux";

export const platformLabel: Readonly<Record<Platform, string>> = {
  azure: "Azure",
  aws: "AWS",
  aks: "AKS",
  windows: "Windows",
  linux: "Linux",
};
