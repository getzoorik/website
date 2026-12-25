import { amoebaOnePager, routes } from "@/config/site";

/**
 * The PDFs the site serves, each written down once: where it is served, the page that is its web version, and the
 * name a download's accessible name uses. `public/_headers` gives each one its canonical Link header.
 *
 * A held document (`amoebaOnePager`) has no file in `public/docs/`, and no page offers it.
 *
 * No figure is typed here: pages, size and paper are read from each file at build
 * (`src/features/documents/document-facts.ts`).
 */

export type DocumentId =
  | "coral-guide"
  | "coral-faq"
  | "coral-one-pager"
  | "amoeba-guide"
  | "amoeba-one-pager"
  | "coral-case-study"
  | "assessment-example"
  | "coral-dpa";

export interface PublishedDocument {
  /** Served from `public/`, so this is also the file under `public/`. */
  readonly pdf: `/docs/${string}.pdf`;
  /** The page the PDF's canonical Link header names. */
  readonly canonical: string;
  /**
   * Whether the file ships. A held document is not copied to `public/docs/`,
   * has no `_headers` rule, and no page offers it.
   */
  readonly released: boolean;
  /** The document inside a download's accessible name: "Download <spokenName>, PDF, 5 pages, 0.1 MB, A4". */
  readonly spokenName: string;
}

/**
 * The internal FAQ for Zoorik's own team is never one of these, nor a file, a link or a fact
 * (`src/app/internal-docs.test.ts`). Neither is the full security overview: /trust is its public summary.
 */
export const documents: Readonly<Record<DocumentId, PublishedDocument>> = {
  "coral-guide": {
    pdf: "/docs/coral-product-guide.pdf",
    canonical: routes.coralGuide,
    released: true,
    spokenName: "the Coral product guide",
  },
  "coral-faq": {
    pdf: "/docs/coral-faq.pdf",
    canonical: routes.coralFaq,
    released: true,
    spokenName: "the Coral FAQ",
  },
  "coral-one-pager": {
    pdf: "/docs/coral-one-pager.pdf",
    canonical: routes.coral,
    released: true,
    spokenName: "the Coral one-pager",
  },
  "amoeba-guide": {
    pdf: "/docs/amoeba-product-guide.pdf",
    canonical: routes.amoebaGuide,
    released: true,
    spokenName: "the Amoeba product guide",
  },
  "amoeba-one-pager": {
    pdf: "/docs/amoeba-one-pager.pdf",
    canonical: routes.amoeba,
    released: amoebaOnePager,
    spokenName: "the Amoeba one-pager",
  },
  "coral-case-study": {
    pdf: "/docs/coral-case-study-dev-cluster.pdf",
    canonical: routes.caseStudyCoralDevCluster,
    released: true,
    spokenName: "the case study",
  },
  "assessment-example": {
    pdf: "/docs/assessment-example.pdf",
    canonical: routes.assessment,
    released: true,
    spokenName: "the example report",
  },
  /* A Pilot Schedule names a version, and a named version never changes, so the version is in the address: a later one
     gets a file and an address of its own, and this one stays. */
  "coral-dpa": {
    pdf: "/docs/coral-data-processing-agreement-v1.0.pdf",
    canonical: routes.trust,
    released: true,
    spokenName: "the data processing agreement, version 1.0",
  },
};

/**
 * A command well's copy button.
 * The visible label changes with its state; its accessible name ("Copy the
 * command") does not. "Copied" is announced once in the polite live region.
 * When copying is blocked the command is selected in its well and the label
 * stays "Copy", with no announcement.
 */
export const documentCopyButton = {
  idle: "Copy",
  done: "Copied",
  doneAnnouncement: "Copied",
} as const;
