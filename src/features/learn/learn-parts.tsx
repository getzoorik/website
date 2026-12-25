import type { ReactNode } from "react";

import { TurningMark } from "@/components/brand/turning-mark";
import { SiteNav } from "@/components/layout/site-nav";
import { AssessSection } from "@/features/assess/assess-section";
import { FooterSection } from "@/features/footer/footer-section";

/**
 * What the glossary's hub and the comparison pages share: the frame, the utility hero with its small line over the h1,
 * a section with its head, and the new-tab arrow drawn without the site's `.ext` class. Server components.
 */

/**
 * The mock's up-right arrow after a link that leaves the site, with no class, so the sheet's own rules size
 * it (`.mk-n a svg`, `.vx-src svg`, `.vp-out svg`) and the site's `.ext` margin does not move it. `aria-hidden`: the
 * link's hidden "(opens in a new tab)" says it for the ear.
 */
export function OutGlyph(): React.JSX.Element {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

interface LearnHeroProps {
  /** The small line over the h1 (`.vp-kick`) on a comparison page: what the page is and the day its facts were
   *  checked; on the glossary's hub, its link back to /learn. */
  readonly kicker: ReactNode;
  readonly title: ReactNode;
  /** The line under the h1. */
  readonly deck: ReactNode;
}

/**
 * Learn's utility hero: the dark band, its glow and the turning mark, then the kicker, the h1 and the deck. `lv-hero`
 * carries the `.doc-hero .hero-in` rule (learn.css).
 */
function LearnHero({ kicker, title, deck }: LearnHeroProps): React.JSX.Element {
  return (
    <header className="hero doc-hero lv-hero" id="top">
      <TurningMark />
      <div className="wrap hero-in">
        <p className="vp-kick">{kicker}</p>
        <h1>{title}</h1>
        <p className="doc-deck">{deck}</p>
      </div>
    </header>
  );
}

/**
 * A Learn page: the skip link, the nav, one `<main>` holding the hero, the page's sections and
 * the site's closing assessment row, then the footer. The row names both products and opens the assessment for either,
 * and nothing in it rises (`reveal={false}`).
 */
export function LearnFrame({
  hero,
  children,
}: {
  readonly hero: LearnHeroProps;
  readonly children: ReactNode;
}): React.JSX.Element {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteNav />
      <main id="main" tabIndex={-1}>
        <LearnHero {...hero} />
        {children}
        <AssessSection reveal={false} />
      </main>
      <FooterSection />
    </>
  );
}

/**
 * A section of a Learn page: any intro, its h2 in the head row, then its body; `band` lays it on the tinted band.
 */
export function LearnSection({
  id,
  title,
  intro,
  band = false,
  children,
}: {
  readonly id: string;
  readonly title: ReactNode;
  /** A paragraph before the head row, where the page opens on it (a versus page's short answer). */
  readonly intro?: ReactNode;
  readonly band?: boolean;
  readonly children: ReactNode;
}): React.JSX.Element {
  return (
    <section
      className={band ? "sec lv-sec sec-band" : "sec lv-sec"}
      id={id}
      aria-labelledby={`${id}-h`}
    >
      <div className="wrap">
        {intro ? <p className="lv-intro">{intro}</p> : null}
        <div className="lv-head">
          <h2 id={`${id}-h`}>{title}</h2>
        </div>
        {children}
      </div>
    </section>
  );
}
