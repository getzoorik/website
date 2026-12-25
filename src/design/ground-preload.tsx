import type { JSX } from "react";

/** A Retina screen on a desk gets the colour grounds twice as fine (`base.css` picks them by the same words). */
const RETINA = "(min-width:1200px) and (min-resolution:1.5dppx)";

/** The ground behind a page's first screen, asked for before the styles that name it are read. */
export function GroundPreload(): JSX.Element {
  return (
    <>
      <link
        rel="preload"
        as="image"
        href="/design/grounds/hero.jpg"
        media={`not all and ${RETINA}`}
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="image"
        href="/design/grounds/hero-large.jpg"
        media={RETINA}
        fetchPriority="high"
      />
    </>
  );
}
