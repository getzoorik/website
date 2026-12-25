import type { JSX } from "react";

/**
 * The documents section's glyphs: the document, the download, the chevron and the forward arrow. Each is
 * `aria-hidden`: a name is always set in text beside it. Size and colour come from the surface's rule (`.dl-r svg`,
 * `.fq-chev`, `.dt-ic`).
 */

export interface GlyphProps {
  readonly className?: string;
}

const line = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

/** A page with a folded corner: a document. */
export function DocGlyph({ className }: GlyphProps): JSX.Element {
  return (
    <svg className={className} viewBox="0 0 24 24" {...line} strokeWidth={1.6} aria-hidden="true">
      <path d="M6 2.8h8l4.2 4.2V20a1.2 1.2 0 0 1-1.2 1.2H6A1.2 1.2 0 0 1 4.8 20V4A1.2 1.2 0 0 1 6 2.8z" />
      <path d="M14 2.8V7h4.2" />
    </svg>
  );
}

/** An arrow into a tray: download. */
export function DownloadGlyph({ className }: GlyphProps): JSX.Element {
  return (
    <svg className={className} viewBox="0 0 24 24" {...line} strokeWidth={2} aria-hidden="true">
      <path d="M12 4v11M7 10.5l5 5 5-5M5 20h14" />
    </svg>
  );
}

/** The chevron of a row; it turns 180° when open. */
export function ChevronGlyph({ className }: GlyphProps): JSX.Element {
  return (
    <svg className={className} viewBox="0 0 24 24" {...line} strokeWidth={2} aria-hidden="true">
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

/** The arrow a link ends on. */
export function ArrowGlyph({ className }: GlyphProps): JSX.Element {
  return (
    <svg className={className} viewBox="0 0 24 24" {...line} strokeWidth="2.2" aria-hidden="true">
      <path d="M5 12h14M13 5l7 7-7 7" />
    </svg>
  );
}
