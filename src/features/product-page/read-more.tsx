import { Arrow } from "@/components/primitives/arrow";
import { NamedText } from "@/components/primitives/named-text";
import { products } from "@/content/products";
import type { ProductPageContent, ReadMoreTile } from "@/content/product-page";
import { ArrowGlyph, DocGlyph } from "@/features/documents/document-glyphs";

/**
 * Read more (`#read-amoeba`), on /amoeba and the per-cloud pages: the product's
 * documents as doc tiles, before the closing row.
 *
 * A heading row (the product's docs and guides, and "All docs" into this product's group on the hub), then the tiles,
 * two by two from 981px (`.dt-2x2`), each ending on an arrow. A product's name in a tile is kept out of translation.
 * Nothing here rises: the row is reference, not a reveal.
 *
 * Only what is published is drawn: a product with no tile gets no row at all
 * (see `amoeba-page.ts`).
 */

function Tile({
  tile,
  name,
}: {
  readonly tile: ReadMoreTile;
  readonly name: string;
}): React.JSX.Element {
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
