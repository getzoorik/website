import { Fragment, type ReactNode } from "react";

import { titleLink } from "@/content/learn/published";
import { ChevronGlyph } from "@/features/documents/document-glyphs";
import { DocumentFolds } from "@/features/documents/document-folds";
import { FaqChips, type FaqChip } from "@/features/documents/faq-chips";

/**
 * The rows in groups: the FAQ's layout, shared by the guide, the Learn articles, the glossary terms, the case study,
 * the calculator and the topic and versus pages:
 *
 *   .sec.doc-body > .wrap > nav.fq-chips (below 981px), article.doc-main.fq-main(.gd-main):
 *     div.fq-upd: what stays open over the groups (the Updated line, a summary, a short answer)
 *     section.fq-sec#<group> > h2, .fq-sec-b > the lede, the callouts, .fq-list > the rows, the Related line
 *     then what closes the column (the FAQ's ask line, an article's foot)
 *
 * From 981px each group's name stands sticky in the left column beside its
 * rows, and what stays open sits over the rows' column; below that the name
 * sits above its rows, and the row of group names stays under the bar.
 *
 * An article (`frame="article"`) is read through, so a group holds its section's
 * text, open, instead of rows: the column is `.ar-frame`, and the open block, each section's text and the closing block are `.doc-prose`. There is no "On
 * this page" list: the names in the left column, and the chips on a phone, are
 * the page's contents.
 *
 * A row is a closed `<details>` (`DocRow`): its numeral ("01", hidden from
 * screen readers), its h3 and a chevron, then its body. The numbers run on
 * across the groups. A link to a row, or an address that names it, opens it
 * (`DocumentFolds`); with scripting off every row is a working disclosure.
 *
 * Server components; the chips and the fold script are the client islands.
 */

export interface DocRowsGroup {
  readonly id: string;
  /** The h2. */
  readonly title: ReactNode;
  /** The group's chip on a phone: its name, as the h2 reads it (product names kept out of translation). */
  readonly chip: ReactNode;
  /** The muted line over the rows (a guide section's lede). */
  readonly lede?: ReactNode;
  /** Callouts that stay open over the rows. */
  readonly callouts?: ReactNode;
  /** The rows: `DocRow`s, or `UnnumberedRow`s. */
  readonly rows?: ReactNode;
  /**
   * The rows have no number column (`UnnumberedRow`s, in the article frame): the section takes `.pr-faq`, and its
   * column holds rows, so it is the rows' `fq-sec-b`, never prose.
   */
  readonly unnumbered?: boolean;
  /** An article's section: its text, open, in place of rows. */
  readonly body?: ReactNode;
  /** After the rows: a guide section's Related line. */
  readonly after?: ReactNode;
}

export interface DocRowsProps {
  readonly groups: readonly DocRowsGroup[];
  /** What stays open over the groups. */
  readonly top?: ReactNode;
  /** The guide's frame adds `gd-main` to the FAQ's; an article's is `.ar-frame`, every block of text `.doc-prose`. */
  readonly frame?: "faq" | "guide" | "article";
  /** After the last group, inside the column: the FAQ's ask line. */
  readonly end?: ReactNode;
  /** An article's closing block, in `div.fq-upd.ar-foot`: its help box and sources. */
  readonly foot?: ReactNode;
  /**
   * The row of names on a phone, where it is not the groups': a Topic page's first frame names the sections after it
   * too (its band and its questions), and its second frame, the questions alone, draws none (`[]`).
   */
  readonly chips?: readonly FaqChip[];
  /**
   * The fold script (`DocumentFolds`), which acts on the whole document and runs once a page: `false` on a Topic
   * page's first frame, whose second frame (the questions) runs it.
   */
  readonly folds?: boolean;
}

/** The column's classes, its open block's and its sections', by frame. */
const FRAME = {
  faq: { main: "doc-main fq-main", top: "fq-upd", body: "fq-sec-b" },
  guide: { main: "doc-main fq-main gd-main", top: "fq-upd", body: "fq-sec-b" },
  article: {
    main: "doc-main fq-main ar-frame",
    top: "fq-upd doc-prose",
    body: "fq-sec-b doc-prose",
  },
} as const;

export function DocRows({
  groups,
  top,
  frame = "faq",
  end,
  foot,
  chips = groups.map((group) => ({ id: group.id, label: group.chip })),
  folds = true,
}: DocRowsProps): React.JSX.Element {
  const classes = FRAME[frame];
  return (
    <div className="sec doc-body">
      <div className="wrap">
        {chips.length > 0 ? <FaqChips chips={chips} /> : null}
        <article className={classes.main}>
          {top ? <div className={classes.top}>{top}</div> : null}
          {groups.map((group) => (
            <section
              className={group.unnumbered ? "fq-sec pr-faq" : "fq-sec"}
              id={group.id}
              aria-labelledby={`${group.id}-h`}
              key={group.id}
            >
              <h2 id={`${group.id}-h`}>{group.title}</h2>
              <div className={group.unnumbered ? "fq-sec-b" : classes.body}>
                {group.lede ? <p className="gd-lede">{group.lede}</p> : null}
                {group.callouts}
                {group.rows ? <div className="fq-list">{group.rows}</div> : null}
                {group.body}
                {group.after}
              </div>
            </section>
          ))}
          {end}
          {foot ? <div className="fq-upd ar-foot doc-prose">{foot}</div> : null}
        </article>
      </div>
      {folds ? <DocumentFolds /> : null}
    </div>
  );
}

/** "01": a row's numeral, two digits. */
const numeral = (n: number): string => String(n).padStart(2, "0");

export interface DocRowProps {
  readonly id: string;
  /** Its place on the page, from 1; the numbers run on across the groups. */
  readonly n: number;
  readonly title: ReactNode;
  /**
   * A row that opens onto a document's prose (the guide's):
   * `.gd-row`, its body `.doc-prose`. An FAQ question is neither.
   */
  readonly prose?: boolean;
  readonly children: ReactNode;
}

/** One row that opens in place: a closed `<details>` carrying the row's id. */
export function DocRow({ id, n, title, prose, children }: DocRowProps): React.JSX.Element {
  return (
    <details className={prose ? "fq gd-row" : "fq"} id={id}>
      <summary>
        <span className="fq-n" aria-hidden="true">
          {numeral(n)}
        </span>
        <h3>{title}</h3>
        <ChevronGlyph className="fq-chev" />
      </summary>
      <div className={prose ? "fq-body doc-prose" : "fq-body"}>{children}</div>
    </details>
  );
}

export interface UnnumberedRowProps {
  readonly id: string;
  readonly title: ReactNode;
  /** The answer, set as prose. */
  readonly children: ReactNode;
}

/**
 * One question row with no numeral, closed: its h3 and a chevron, then the answer as
 * prose. Its section takes `.pr-faq`, whose rules drop the numeral's column.
 */
export function UnnumberedRow({ id, title, children }: UnnumberedRowProps): React.JSX.Element {
  return (
    <details className="fq" id={id}>
      <summary>
        <h3>{title}</h3>
        <ChevronGlyph className="fq-chev" />
      </summary>
      <div className="fq-body doc-prose">{children}</div>
    </details>
  );
}

/** The Updated line, first over the rows. */
export function DocUpdated({ children }: { readonly children: ReactNode }): React.JSX.Element {
  return <p className="doc-updated">{children}</p>;
}

/** "Related:" and its links, after a guide section's rows. */
export function DocRelated({
  links,
}: {
  readonly links: readonly { readonly text: string; readonly href: string }[];
}): React.JSX.Element {
  return (
    <p className="doc-related">
      Related:{" "}
      {links.map((stored, index) => {
        /* A Learn article is named by its h1, and stands as plain words until it is published. */
        const link = titleLink(stored);
        return (
          <Fragment key={stored.href}>
            {index > 0 ? " · " : null}
            {link.href ? <a href={link.href}>{link.text}</a> : link.text}
          </Fragment>
        );
      })}
    </p>
  );
}
