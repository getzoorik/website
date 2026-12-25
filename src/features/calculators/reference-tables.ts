import { diskCalculatorUi } from "@/content/calculators";
import { cloudPrices, regionNames } from "@/content/cloud-prices";
import { amount, azureTiers, ebsPrice, unitPrice, usd } from "@/lib/cloud-cost-calc";

/**
 * The reference tables under the calculator ("List prices, 30 October 2026", closed), worked out from the same data
 * through the same functions as the calculator, so the page's static figures never drift from its live ones.
 */

export interface ReferenceTable {
  /** An h3 over the table, named for its search. */
  readonly heading: string;
  readonly title: string;
  readonly head: readonly string[];
  /** The columns' widths. */
  readonly widths: readonly string[];
  readonly rows: readonly (readonly string[])[];
}

/** Each Azure disk type's tiers and monthly list prices, then EBS's price per GB-month. */
export function diskReferenceTables(): readonly ReferenceTable[] {
  const azure = cloudPrices.azure.regions;
  const aws = cloudPrices.aws.regions;
  const tiers = (["premium-ssd", "standard-ssd"] as const).map((type): ReferenceTable => ({
    heading: diskCalculatorUi.tableHeadings[type],
    title: `Azure ${type === "premium-ssd" ? "Premium SSD" : "Standard SSD"} (LRS): monthly list price per disk`,
    head: ["Tier", "Size", ...azure.map((region) => regionNames[region]!)],
    widths: ["16%", "18%", "22%", "22%", "22%"],
    rows: azureTiers(cloudPrices, azure[0]!, type).map((tier) => [
      tier.name,
      `${amount(tier.gib)} GiB`,
      ...azure.map((region) => {
        const priced = azureTiers(cloudPrices, region, type).find(
          (each) => each.name === tier.name,
        );
        if (!priced) throw new Error(`${tier.name} is not listed in ${region}`);
        return usd(priced.usdPerMonth);
      }),
    ]),
  }));
  return [
    ...tiers,
    {
      heading: diskCalculatorUi.tableHeadings.ebs,
      title: "Amazon EBS: storage list price per GB-month",
      head: ["Volume type", ...aws.map((region) => regionNames[region]!)],
      widths: ["28%", "24%", "24%", "24%"],
      rows: (["gp3", "gp2"] as const).map((type) => [
        type,
        ...aws.map((region) => unitPrice(ebsPrice(cloudPrices, region, type))),
      ]),
    },
  ];
}
