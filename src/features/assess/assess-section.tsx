import { Fragment, type ReactNode } from "react";

import { Arrow } from "@/components/primitives/arrow";
import { ExternalArrow } from "@/components/primitives/external-arrow";
import { NewTabHint } from "@/components/primitives/new-tab-hint";
import { Reveal } from "@/components/primitives/reveal";
import { routes } from "@/config/site";
import { assessContent } from "@/content/assess";
import { products, type ProductId } from "@/content/products";
import { offSiteProps } from "@/lib/links";

/**
 * The closing row: "Find your own number" beside "Talk to the builders", on /amoeba, the cloud pages and the generated
 * pages.
 *
 * A server component. Two cards of equal width on one subgrid, so the two
 * labels, paragraphs and buttons line up across the cards; stacked below
 * 980px. The labels look like headings but are `div.as-h`, not h2: the same two
 * words close every page, so they stay out of each page's heading outline. The white card sends the reader to the
 * assessment, the dark card to the calendar, and the dark card's fine line to the one address.
 *
 * ─── `#contact` IS THE DARK CARD, NOT THE SECTION ──────────────────────────
 * The section is `#assess`. "Contact" in links from outside means the card with
 * the calendar and the address in it, so the id sits there and a jump lands on
 * it. It carries its own scroll margin (assess.css), because the rule that
 * clears the fixed bar is written for sections and this is a div.
 */

export interface AssessSectionProps {
  /** On a page that belongs to one product: the dark card names only that
   *  product. */
  readonly product?: ProductId;
  /** The cards rise as they arrive (`<Reveal>`): on by default. The generated pages draw nothing that rises. */
  readonly reveal?: boolean;
  /**
   * One line over the cards, in the row's own width (`p.calc-close`, the calculators' sheet): what the page was and
   * where the reader's own figure is. None on every other page.
   */
  readonly lead?: ReactNode;
}

/** One card: a `<Reveal>` where the page reveals, a plain div where it does not. */
function Card({
  reveal,
  order,
  className,
  id,
  children,
}: {
  readonly reveal: boolean;
  readonly order: number;
  readonly className: string;
  readonly id?: string;
  readonly children: ReactNode;
}): React.JSX.Element {
  return reveal ? (
    <Reveal className={className} order={order} id={id}>
      {children}
    </Reveal>
  ) : (
    <div className={className} id={id}>
      {children}
    </div>
  );
}

export function AssessSection({
  product,
  reveal = true,
  lead,
}: AssessSectionProps = {}): React.JSX.Element {
  const { assessment, contact } = assessContent;
  const builders: readonly ProductId[] = product ? [product] : contact.both;

  return (
    <section className="sec" id="assess">
      <div className="wrap">
        {lead ? <p className="calc-close">{lead}</p> : null}
        <div className="as-grid">
          <Card reveal={reveal} order={0} className="as-card as-mini">
            <div className="as-h">{assessment.title}</div>
            <p>{assessment.body}</p>
            <a className="btn-ink" href={routes.assessment}>
              {assessment.cta.label} <Arrow />
            </a>
          </Card>
          <Card reveal={reveal} order={1} className="as-cal" id="contact">
            <div className="as-h">{contact.title}</div>
            <p>
              {contact.body.before}
              {builders.map((id, index) => (
                <Fragment key={id}>
                  {index > 0 ? " and " : null}
                  <span translate="no">{products[id].name}</span>
                </Fragment>
              ))}
              {contact.body.after}
            </p>
            {/* One form on every page: the label and the hidden hint in
                one span, then the arrow, so the button's gap falls between the
                words and the arrow. */}
            <a className="cta-go" href={contact.cta.href} {...offSiteProps(contact.cta.href)}>
              <span>
                {contact.cta.label}
                <NewTabHint href={contact.cta.href} />
              </span>
              <ExternalArrow />
            </a>
            <p className="cta-fine">
              {contact.fine.before}
              <a href={`mailto:${contact.fine.email}`}>{contact.fine.email}</a>
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}
