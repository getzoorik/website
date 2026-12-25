import { Fragment, type ReactNode } from "react";

/**
 * The pieces of a document's prose that carry structure or ARIA of their own: a subhead, numbered steps, a callout,
 * inline code and a table that stacks below 640px. Plain elements inside `.doc-prose` (`<p>`, `<ul>`, `<ol>`, `<a>`,
 * `<code>`, `<b>`, `<h3>`) are styled by the sheet alone.
 */

/**
 * A group subhead between continuation tables: an h3 drawn at the h4 size
 * (`h3.doc-sub`). It sits under the section's h2, where an h4 would skip a level.
 */
export function DocSubhead({ children }: { readonly children: ReactNode }): React.JSX.Element {
  return <h3 className="doc-sub">{children}</h3>;
}

export interface DocStep {
  /** The step's title, set at 600. */
  readonly title: ReactNode;
  /** Its body: paragraphs, wells, lists. */
  readonly body: ReactNode;
}

/**
 * Numbered steps: "01", "02"… in the mono face and the accent, drawn from a
 * counter beside each step's title and body, with no box.
 */
export function DocSteps({ steps }: { readonly steps: readonly DocStep[] }): React.JSX.Element {
  return (
    <ol className="doc-steps" role="list">
      {steps.map((step, index) => (
        <li key={index}>
          <div>
            <p className="doc-st">{step.title}</p>
            {step.body}
          </div>
        </li>
      ))}
    </ol>
  );
}

/**
 * A callout: an `<aside>` inside its section, so it is not a page landmark.
 * One kind: an accent wash and a hairline, the title a plain
 * line of text with no glyph. A title is one run of text in a block, so a name
 * in it (`<span translate="no">`) spaces like any other word.
 */
export function DocCallout({
  title,
  children,
}: {
  readonly title: ReactNode;
  readonly children: ReactNode;
}): React.JSX.Element {
  return (
    <aside className="doc-call">
      <p className="doc-call-t">{title}</p>
      {children}
    </aside>
  );
}

/** After a dot or a slash that a word character follows: where a long name may part. */
const NAME_JOINT = /(?<=[/.])(?=\w)/;

/** Inline code in a guide or an FAQ, with `codeBreaks`' break points. */
export function DocCode({ children }: { readonly children: string }): React.JSX.Element {
  return <code>{codeBreaks(children)}</code>;
}

/**
 * A guide's inline code, broken where it may part and held where it may not:
 * each word is split after every dot or
 * slash a word character follows, with a `<wbr>` at each split, and each part
 * that holds a hyphen and is 20 characters or fewer sits in a `.nb` span that
 * does not wrap. So `zoorik.com/login` may part after its dot and its slash,
 * and `--kube-context` or `grant-node-deletion` never parts at its hyphens.
 * Copying the code still yields the plain text.
 */
export function codeBreaks(text: string): ReactNode {
  /* A capturing split: the runs of white space land at the odd indexes. */
  return text.split(/(\s+)/).map((word, index) => {
    if (!word.trim()) return <Fragment key={index}>{word}</Fragment>;
    return (
      <Fragment key={index}>
        {word.split(NAME_JOINT).map((part, at) => (
          <Fragment key={at}>
            {at > 0 ? <wbr /> : null}
            {part.includes("-") && part.length <= 20 ? <span className="nb">{part}</span> : part}
          </Fragment>
        ))}
      </Fragment>
    );
  });
}

export interface DocTableColumn {
  readonly label: string;
  /** The column's width, e.g. "24%". */
  readonly width?: string;
}

export interface DocTableProps {
  readonly columns: readonly DocTableColumn[];
  /** One array of cells per row, in column order. The first cell is the row's title. */
  readonly rows: readonly (readonly ReactNode[])[];
  /** A page's own class beside `doc-tbl`: `nw-tbl`. */
  readonly className?: string;
  /**
   * A continuation table: its header is visually hidden (still read), because
   * the subhead above it continues a table whose header is already on screen.
   */
  readonly continuation?: boolean;
}

/**
 * A table that stacks below 640px: each row becomes a block, the first cell its
 * title and every other cell labelled inline with its column name (CSS
 * generated content from `data-label`, with empty alt text so it is not read
 * twice).
 *
 * 🔴 THE ARIA TABLE ROLES ARE EXPLICIT. `display:block` drops a table's
 * semantics in some browsers; the roles keep it a table for a screen reader at
 * every width. They are in the markup, not added by a script.
 *
 * 🔴 AND EVERY CELL'S CONTENT SITS IN ONE `<div>`. Stacked, a cell is a
 * two-column grid, the label then the content, and in a grid every child
 * element and every run of text between them is a grid item of its own. A cell
 * that reads "Hosts <span>Coral</span> and <span>Amoeba</span>…" would be
 * dealt out across the label column and the content column, one fragment per
 * row. One wrapper is one item, so the content stays one block beside its label
 * at every width; it changes nothing in a table-cell.
 */
export function DocTable({
  columns,
  rows,
  continuation,
  className,
}: DocTableProps): React.JSX.Element {
  const classes = ["doc-tbl", className, continuation ? "is-cont" : null];
  return (
    <table className={classes.filter(Boolean).join(" ")} role="table">
      {columns.some((column) => column.width) ? (
        <colgroup>
          {columns.map((column) => (
            <col key={column.label} style={column.width ? { width: column.width } : undefined} />
          ))}
        </colgroup>
      ) : null}
      <thead role="rowgroup">
        <tr role="row">
          {columns.map((column) => (
            <th scope="col" role="columnheader" key={column.label}>
              {column.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody role="rowgroup">
        {rows.map((cells, row) => (
          <tr role="row" key={row}>
            {cells.map((cell, index) => (
              <td role="cell" data-label={columns[index]?.label} key={index}>
                <div>{cell}</div>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
