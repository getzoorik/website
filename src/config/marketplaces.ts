import { routes } from "@/config/site";
import type { ProductId } from "@/content/products";

/**
 * The two cloud marketplaces Zoorik is listed in, and the product's listing in
 * them.
 *
 * 🔴 THE STORES' OWN WORDS. "AWS Marketplace" and "Microsoft Marketplace" in
 * full, "in" for both, text only: no store logo, whose licence is the store's,
 * and no trademark line.
 *
 * 🔴 A STORE THAT DOES NOT LIST THE PRODUCT HOLDS `null` FOR IT. The product's
 * line names only the stores that list it. Buttons that
 * name no product (the footer's) open Zoorik's own page in each store; the
 * structured data claims only the listings that exist. Put each URL here when
 * it is live; nothing else changes.
 *
 * AWS shows none of our listings to everyone at the moment, so its button leads
 * to /marketplaces, which says how to buy there.
 */

export type MarketplaceId = "aws" | "microsoft";

export interface Marketplace {
  readonly id: MarketplaceId;
  readonly name: string;
  /** The product's listing, or `null` in a store that does not list it. */
  readonly listings: Readonly<Record<ProductId, string | null>>;
  /** Zoorik's own page in the store, which lists every product it sells there. */
  readonly profile: string;
}

/** AWS first. */
export const marketplaces: readonly Marketplace[] = [
  {
    id: "aws",
    name: "AWS Marketplace",
    listings: { coral: null },
    profile: routes.marketplaces,
  },
  {
    id: "microsoft",
    name: "Microsoft Marketplace",
    listings: { coral: "https://marketplace.microsoft.com/en-us/product/zoorik.coral" },
    profile:
      "https://marketplace.microsoft.com/en-us/partners/04f64eb0-8878-4f14-9578-bc5d104737e7/overview",
  },
];

/** Zoorik's own page in each store, which its structured data lists among its profiles. */
export const storeProfiles: readonly string[] = marketplaces
  .map((marketplace) => marketplace.profile)
  .filter((profile) => profile.startsWith("https://"));

/** Where a link to one store goes: the product's listing, or Zoorik's page there when it names no product. */
export function marketplaceListing(marketplace: Marketplace, product?: ProductId): string {
  return (product && marketplace.listings[product]) ?? marketplace.profile;
}

/** The listings a product really has, for its structured data's `sameAs`. */
export function liveListings(product: ProductId): readonly string[] {
  return marketplaces
    .map((marketplace) => marketplace.listings[product])
    .filter((listing): listing is string => listing !== null);
}
