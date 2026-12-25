import type { ReactNode } from "react";

import { ArrowGlyph, DocGlyph } from "@/features/documents/document-glyphs";

/**
 * A doc tile that is one link to a page of the site (`article.dt > a.dt-a`): the document glyph, a title and the
 * line under it, and the forward arrow. The title and line may name a product, so they are nodes (`named()`) rather
 * than strings.
 */
export interface LinkTileProps {
  /** Where it leads; null draws the same tile as words alone, with no link and no arrow. */
  readonly href: string | null;
  readonly title: ReactNode;
  readonly line: ReactNode;
}

export function LinkTile({ href, title, line }: LinkTileProps): React.JSX.Element {
  const inside = (
    <>
      <DocGlyph className="dt-ic" />
      {/* A space between the spans, which draws nothing between blocks, so the link's text reads "<title> Learn"
          rather than "<title>Learn". */}
      <span>
        <span className="dt-t">{title}</span> <span className="dt-l">{line}</span>
      </span>
    </>
  );
  return (
    <article className="dt">
      {href === null ? (
        <div className="dt-a">{inside}</div>
      ) : (
        <a className="dt-a" href={href}>
          {inside}
          <ArrowGlyph className="dt-go" />
        </a>
      )}
    </article>
  );
}
