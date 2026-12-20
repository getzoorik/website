import {
  LOCKUP,
  MARK_VIEWBOX,
  SHIELD_MARK,
  SHIELD_PATH,
  WORDMARK,
} from "@/components/brand/mark-geometry";

/**
 * The Zoorik logo, the shield logo (20 Dec 2026): the lockup beside the bar's
 * links, in the footer and on /login (`BrandLogo`), and the mark alone on the
 * free assessment's card in What we offer (`BrandMark`). The numbers live in
 * `mark-geometry.ts`.
 *
 * ─── ONE COLOUR, AND THE GROUND SETS IT ────────────────────────────────────
 * The shields, the core and the word paint in `currentColor`: navy #050B3D on
 * light grounds, bone #FAF7F3 over the dark hero (`.nav:not(.solid)
 * .brand-logo`), white on the navy card. The sheets set the colour; the drawing
 * never names one.
 *
 * ─── THE RING TURNS; THE CORE AND THE WORD STAY STILL ──────────────────────
 * The sheet turns the ring of shields, `zs-r` (nav.css, only under
 * `prefers-reduced-motion: no-preference`): 45deg in 9.8s, one shield's step,
 * so every cycle ends on the drawing it began with. It turns about the canvas
 * centre (256, 256). The group round it, `zs-t`, stays still.
 *
 * Both are decoration (`aria-hidden`, `focusable="false"`): the link that holds
 * the lockup carries its name.
 */

/** The mark's groups: `zs-t`, and inside it the turning ring of shields round the core. */
function MarkGroups(): React.JSX.Element {
  const { count, ring, stroke, scale, core } = SHIELD_MARK;
  return (
    <g className="zs-t">
      <g
        className="zs-r"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth={stroke}
        strokeLinejoin="round"
      >
        <g transform={`translate(256 256) scale(${scale})`}>
          {Array.from({ length: count }, (_, i) => (
            <path
              key={i}
              d={SHIELD_PATH}
              transform={`rotate(${(360 / count) * i}) translate(0 -${ring})`}
            />
          ))}
        </g>
      </g>
      <circle cx={core.cx} cy={core.cy} r={core.r} fill="currentColor" />
    </g>
  );
}

/**
 * The lockup: the mark, then "zoorik" in outlines. `.brand-logo` sizes it
 * (nav.css: 50.6 × 189.6 at the widest bar, the box's ratio 3.7459); the mark's
 * own `svg` lets its shields overflow the square it is placed in.
 */
export function BrandLogo(): React.JSX.Element {
  const { mark } = LOCKUP;
  return (
    <svg className="brand-logo" viewBox={LOCKUP.viewBox} aria-hidden="true" focusable="false">
      <svg
        x={mark.x}
        y={mark.y}
        width={mark.width}
        height={mark.height}
        viewBox={mark.viewBox}
        overflow="visible"
      >
        <MarkGroups />
      </svg>
      <g fill="currentColor">
        {WORDMARK.map(([transform, d]) => (
          <path key={transform} transform={transform} d={d} />
        ))}
      </g>
    </svg>
  );
}

/** The mark alone, in the box the lockup gives it: its slot sizes it (`.ofx-free-i .zl-mark`). */
export function BrandMark(): React.JSX.Element {
  return (
    <svg
      className="zl-mark"
      viewBox={MARK_VIEWBOX}
      overflow="visible"
      aria-hidden="true"
      focusable="false"
    >
      <MarkGroups />
    </svg>
  );
}
