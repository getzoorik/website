import { Arrow } from "@/components/primitives/arrow";
import { NamedText } from "@/components/primitives/named-text";
import { documents } from "@/content/documents";
import { products } from "@/content/products";
import type { ProductPageContent, ReadMoreTile } from "@/content/product-page";
import { documentFacts } from "@/features/documents/document-facts";
import { ArrowGlyph, DocGlyph, DownloadGlyph } from "@/features/documents/document-glyphs";
import { formatSize, pageCount } from "@/lib/pdf-facts";

/**
 * Read more (`#read-amoeba`), on /amoeba and the per-cloud pages: the product's
 * documents as doc tiles, before the closing row.
 *
 * A heading row (the product's docs and guides, and "All docs" into this product's group on the hub), then the tiles,
 * two by two from 981px (`.dt-2x2`): a page ends on an arrow, a download on the download glyph. A product's name in a
 * tile is kept out of translation. Nothing here rises: the row is reference, not a reveal.
 *
 * ─── THE ONE-PAGER'S LINE IS MEASURED, NEVER TYPED ─────────────────────────
 * "1 page · 83 KB" and the tile's name, "Download the Amoeba one-pager, PDF,
 * 1 page, 83 KB, A4", are read at build from the file the site serves
 * (`documentFacts`).
 *
 * Only what is published is drawn: a product with no tile gets no row at all
 * (see `amoeba-page.ts`).
 */

/** Inside each figure, so "1 page" and "83 KB" never break across a line. */
const NBSP = " ";

function Tile({
  tile,
  name,
}: {
  readonly tile: ReadMoreTile;
  readonly name: string;
}): React.JSX.Element {
  if (tile.kind === "page") {
    return (
      <article className="dt">
        <a className="dt-a" href={tile.href}>
          <DocGlyph className="dt-ic" />
          <span>
            <span className="dt-t">
              <NamedText text={tile.title} name={name} />
            </span>{" "}
            <span className="dt-l">
              <NamedText text={tile.line} name={name} />
            </span>
          </span>
          <ArrowGlyph className="dt-go" />
        </a>
      </article>
    );
  }

  const file = documents[tile.document];
  const facts = documentFacts(tile.document);
  return (
    <article className="dt">
      {/* Same tab: `download` saves the file and leaves the reader on the page. */}
      <a
        className="dt-a"
        href={file.pdf}
        download
        aria-label={`Download ${file.spokenName}, ${facts.spoken}`}
      >
        <DocGlyph className="dt-ic" />
        <span>
          <span className="dt-t">{tile.title}</span>{" "}
          <span className="dt-l">
            {pageCount(facts.pages, NBSP)} · {formatSize(facts.bytes, NBSP)}
          </span>
        </span>
        <DownloadGlyph className="dt-go is-down" />
      </a>
    </article>
  );
}

export function ReadMore({
  content,
}: {
  content: Pick<ProductPageContent, "product" | "readMore">;
}): React.JSX.Element | null {
  const { readMore, product } = content;
  if (readMore.tiles.length === 0) return null;
  const headingId = `read-${product}-h`;
  const name = products[product].name;

  return (
    <section className="sec" id={`read-${product}`} aria-labelledby={headingId}>
      <div className="wrap">
        <div className="sec-hrow">
          <h2 id={headingId}>
            <NamedText text={readMore.title} name={name} />
          </h2>
          <a className="alink" href={readMore.allDocs.href}>
            {readMore.allDocs.label}
            <Arrow />
          </a>
        </div>
        <div className="dt-grid dt-2x2">
          {readMore.tiles.map((tile) => (
            <Tile tile={tile} name={name} key={tile.title} />
          ))}
        </div>
      </div>
    </section>
  );
}
