import type { DocumentId } from "@/content/documents";
import type { Step } from "@/content/how-it-works";
import type { ArticleText } from "@/content/learn/article";
import type { ProductFilm } from "@/content/product-films";
import type { Platform, ProductId } from "@/content/products";

/**
 * The shape of `/amoeba`'s words, which live in `amoeba-page.ts`.
 *
 * ─── THE ORDER ─────────────────────────────────────────────────────────────
 * Hero (one screen over the data grid film: the product's mark and name, its
 * name for search, its own line, one button and the stores that
 * list it) → What is <product>?, beside What <product> does → the film band,
 * once the film is on YouTube → How it works (the page's one band) → Read more
 * → the closing row.
 */

/** The words the template itself prints around a product's name. */
export const productPageWords = {
  /** "Amoeba is available in AWS Marketplace and Microsoft Marketplace": after the name. */
  available: " is available in",
} as const;

/**
 * Each offering's 88×52 drawing under What <product> does: used space per
 * disk, the cost with its saved part, and a pool losing a disk.
 */
export type OfferingDrawing = "disks" | "saving" | "pool";

/**
 * One offering: a row under "What <product> does", its drawing, its title and
 * one line under it (the same lines as the GitHub org page). The row's id is
 * an address: a link to `/amoeba#savings-insights` lands on it and holds it.
 */
export interface Offering {
  /** The row's id. */
  readonly id: string;
  /** The row's h3, and the app's feature in the structured data. */
  readonly label: string;
  readonly drawing: OfferingDrawing;
  /** The row's line, under its title. */
  readonly line: string;
}

/**
 * A tile in the Read more row: a page (the guide, the FAQ) with an arrow, or a
 * download (the one-pager) that prints its file's facts, measured at build,
 * where a page prints its line.
 */
export type ReadMoreTile =
  | {
      readonly kind: "page";
      /** A product's name in it is kept out of translation. */
      readonly title: string;
      readonly line: string;
      readonly href: string;
    }
  | {
      readonly kind: "download";
      readonly title: string;
      /** The published file; its path, its facts and its spoken name come from `documents.ts`. */
      readonly document: DocumentId;
    };

export interface ProductPageContent {
  readonly product: ProductId;
  readonly meta: {
    /** Goes through the layout's "%s | Zoorik" template; the card repeats it in full. */
    readonly title: string;
    /** The meta description, and the card's. */
    readonly description: string;
    /** The app's description in the structured data, left as the mocks have
     *  it. */
    readonly appDescription: string;
  };
  readonly hero: {
    /** The h1: the product's search term, and nothing else. */
    readonly title: string;
    /** The line under the h1. */
    readonly line: string;
    /** One button, same tab, to this product's assessment. */
    readonly cta: { readonly label: string; readonly href: string };
  };
  /** What is <product>? (`#about-<product>`): the lead paragraph, then the
   *  others behind "More about <product>"; beside them What <product> does. */
  readonly about: {
    readonly title: string;
    /** The first is the lead; the rest stay in the page, folded. Each is an article's run of text, so it can link a
     *  page on words already in it. */
    readonly paragraphs: readonly [ArticleText, ...ArticleText[]];
    /** The opener's words: "More about Amoeba". */
    readonly more: string;
  };
  /** The rows under What <product> does, top to bottom. */
  readonly offerings: readonly Offering[];
  readonly what: {
    /** The h2 over the rows. */
    readonly heading: string;
    /** The "Runs on" chips under the rows. */
    readonly runsOn: { readonly label: string; readonly platforms: readonly Platform[] };
  };
  /** The product's 2-minute film: the band after What is <product>?, drawn
   *  only once the film is on YouTube. */
  readonly film: ProductFilm;
  readonly how: {
    readonly title: string;
    readonly steps: readonly Step[];
    /** Under the cards: what their figures are . */
    readonly example: string;
  };
  readonly readMore: {
    readonly title: string;
    readonly allDocs: { readonly label: string; readonly href: string };
    /** Only what is published. Empty, and the page draws no Read more row at all. */
    readonly tiles: readonly ReadMoreTile[];
  };
}
