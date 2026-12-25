import type { JSX } from "react";

/**
 * The two faces of the command wells' copy button: two sheets, then a tick.
 * Each paints in `currentColor` and is `aria-hidden`: the button names itself.
 */

interface GlyphProps {
  readonly className?: string;
}

/** A copied command. */
export function TickGlyph({ className }: GlyphProps): JSX.Element {
  return (
    <svg
      className={className}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m3.5 8.3 2.9 2.9 6.1-6.4" />
    </svg>
  );
}

export function CopyGlyph({ className }: GlyphProps): JSX.Element {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15V5a2 2 0 0 1 2-2h10" />
    </svg>
  );
}
