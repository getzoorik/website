/**
 * The shape of an FAQ page's content (`/amoeba-faq`). `Id` is the page's own list of question ids.
 *
 * Client answers only: a question has its h3 and its short answer and nothing
 * else. There is no field for a technical answer, and
 * `src/app/internal-docs.test.ts` fails if one comes back.
 */

/** A run of text: plain, inline code, or a link to another page of the site. */
export type FaqInline =
  string | { readonly code: string } | { readonly href: string; readonly text: string };

/** A line of text: one plain string, or a run of segments. */
export type FaqText = string | readonly FaqInline[];

export interface FaqQuestion<Id extends string> {
  readonly id: Id;
  /** The h3: the short FAQ's wording. */
  readonly question: string;
  /** The short answer, as bullets, shown when the question is opened. */
  readonly short: readonly FaqText[];
}

export interface FaqSection<Id extends string> {
  readonly id: string;
  /** The h2, and the group's chip on a phone. */
  readonly title: string;
  /** A callout above the group's questions. */
  readonly callout?: { readonly title: string; readonly text: FaqText };
  readonly questions: readonly FaqQuestion<Id>[];
}

/** The line after the last group. */
export const faqAsk = { lead: "Didn’t find your answer?", label: "Ask a question" } as const;
