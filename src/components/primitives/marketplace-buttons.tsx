import type { JSX } from "react";

import { AwsMark, AzureMark } from "@/components/brand/cloud-marks";
import { ExternalArrow } from "@/components/primitives/external-arrow";
import { NewTabHint } from "@/components/primitives/new-tab-hint";
import { marketplaceListing, marketplaces, type MarketplaceId } from "@/config/marketplaces";
import { isOffSite, offSiteProps } from "@/lib/links";

/**
 * The two stores as buttons, each its mark, its name and the new-tab arrow
 * (text links read as links and logos alone don't, so both together).
 *
 * The footer draws them under the badge with the lead-in "Available in"
 * (`foot-mb`). They name no product, so each opens Zoorik's own page in that
 * store, which lists every product it sells there (`marketplaces.ts`). `idSuffix` keeps the
 * Azure mark's gradient ids apart from the page's other copies.
 */
export function MarketplaceButtons({
  className,
  idSuffix,
  label,
}: {
  readonly className: string;
  readonly idSuffix: string;
  /** The lead-in: "Available in". */
  readonly label: string;
}): JSX.Element {
  return (
    <div className={`mkt-btns ${className}`}>
      <span className="mkt-on">{label}</span>
      {marketplaces.map((marketplace) => {
        const href = marketplaceListing(marketplace);
        return (
          <a className="mkt-b" key={marketplace.id} href={href} {...offSiteProps(href)}>
            <StoreMark store={marketplace.id} idSuffix={idSuffix} />
            <span>{marketplace.name}</span>
            <NewTabHint href={href} />
            {isOffSite(href) ? <ExternalArrow /> : null}
          </a>
        );
      })}
    </div>
  );
}

function StoreMark({
  store,
  idSuffix,
}: {
  readonly store: MarketplaceId;
  readonly idSuffix: string;
}): JSX.Element {
  return store === "aws" ? (
    <AwsMark crop="badge" className="mkt-mk mkt-aws" />
  ) : (
    <AzureMark idSuffix={`mkt-${idSuffix}`} className="mkt-mk mkt-az" />
  );
}
