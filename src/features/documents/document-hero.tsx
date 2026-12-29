import type { ReactNode } from "react";

import { TurningMark } from "@/components/brand/turning-mark";

/**
 * The top of every document page, the utility hero: the dark `.hero` band
 * with no photograph, so the nav reads
 * white until it scrolls past it, as on every page. The turning Zoorik mark
 * (`TurningMark`) sits half past its right edge at the utility hero's size.
 *
 * The h1, then the deck. No breadcrumb, date line or second line in the h1, except on a page with a kicker over its
 * h1, and on a glossary term, whose kicker is its trail back to Learn and the glossary, with no deck under its h1
 * (`.gl-hero`).
 */

export interface DocumentHeroProps {
  /** Plain text, or text whose product names are kept out of translation (`named()`). */
  readonly title: ReactNode;
  /** The line under the h1; a glossary term's page has none, its definition leads the column. */
  readonly deck?: ReactNode;
  /** A small line over the h1: an alternatives page's check, a glossary term's trail (`.cs-kick`). */
  readonly kicker?: ReactNode;
  /** A page's own class on the hero, beside `hero doc-hero` (a glossary term's `gl-hero`). */
  readonly className?: string;
}

export function DocumentHero({
  title,
  deck,
  kicker,
  className,
}: DocumentHeroProps): React.JSX.Element {
  return (
    <header className={className ? `hero doc-hero ${className}` : "hero doc-hero"} id="top">
      <TurningMark />
      <div className="wrap hero-in">
        {kicker ? <p className="cs-kick">{kicker}</p> : null}
        <h1>{title}</h1>
        {deck ? <p className="doc-deck">{deck}</p> : null}
      </div>
    </header>
  );
}
