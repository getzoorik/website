import { Fragment } from "react";

import { ExternalArrow } from "@/components/primitives/external-arrow";
import { NewTabHint } from "@/components/primitives/new-tab-hint";
import { support } from "@/config/site";
import { faqAsk, type FaqSection, type FaqText } from "@/content/faq";
import { titleLink } from "@/content/learn/published";
import { DocRow, DocRows, DocUpdated } from "@/features/doc-rows/doc-rows";
import { DocCallout, DocCode } from "@/features/documents/prose";
import { offSiteProps } from "@/lib/links";

/**
 * The body of an FAQ page (`/amoeba-faq`): a page of questions
 * that open in place, all closed on load,
 * in the numbered rows' frame (`DocRows`).
 *
 *   the Updated line over the questions' column;
 *   section.fq-sec#<group> > h2, .fq-sec-b > the callout (if any), .fq-list > details.fq#<question>
 *   then p.fq-ask, the line that opens the help center's question form
 *
 * A question's summary is its numeral ("01", hidden from screen readers; the
 * numbers run on across the groups), the h3 and a chevron; its body is the
 * short answer's bullets.
 */

export interface FaqProps<Id extends string> {
  readonly updated: string;
  readonly sections: readonly FaqSection<Id>[];
}

/** A line of FAQ text. */
function FaqLine({ text }: { readonly text: FaqText }): React.JSX.Element {
  if (typeof text === "string") return <>{text}</>;
  return (
    <>
      {text.map((part, index) => {
        if (typeof part === "string") return <Fragment key={index}>{part}</Fragment>;
        if ("code" in part) return <DocCode key={index}>{part.code}</DocCode>;
        /* A Learn article is named by its h1, and stands as plain words until it is published. */
        const link = titleLink(part);
        if (!link.href) return <Fragment key={index}>{link.text}</Fragment>;
        return (
          <a href={link.href} key={index}>
            {link.text}
          </a>
        );
      })}
    </>
  );
}

/** "Didn’t find your answer?", then the help center's question form, in a new tab. */
function FaqAskLine(): React.JSX.Element {
  return (
    <p className="fq-ask">
      <span>{faqAsk.lead}</span>
      <a className="fq-ask-a" href={support.question} {...offSiteProps(support.question)}>
        <span>
          {faqAsk.label}
          <NewTabHint href={support.question} />
        </span>
        <ExternalArrow />
      </a>
    </p>
  );
}

export function Faq<Id extends string>({ updated, sections }: FaqProps<Id>): React.JSX.Element {
  /* The numbers run on across the groups. */
  let n = 0;
  return (
    <DocRows
      top={<DocUpdated>{updated}</DocUpdated>}
      groups={sections.map((section) => ({
        id: section.id,
        title: section.title,
        chip: section.title,
        callouts: section.callout ? (
          <DocCallout title={section.callout.title}>
            <p>
              <FaqLine text={section.callout.text} />
            </p>
          </DocCallout>
        ) : null,
        rows: section.questions.map((question) => (
          <DocRow id={question.id} n={++n} title={question.question} key={question.id}>
            <ul className="fq-a">
              {question.short.map((line, index) => (
                <li key={index}>
                  <FaqLine text={line} />
                </li>
              ))}
            </ul>
          </DocRow>
        )),
      }))}
      end={<FaqAskLine />}
    />
  );
}
