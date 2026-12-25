/**
 * `/ebs-and-azure-disk-pricing`: every string the page prints.
 *
 * The figures the calculator works out are not here: they come from `@/content/cloud-prices` through
 * `@/lib/cloud-cost-calc`, so the page can never print a price its data does not hold. The text is a small markup, drawn
 * by `RichText`: `code`, **bold**, [text](href).
 */

/** One block of a section's text. */
export type CalculatorBlock =
  | { readonly kind: "p"; readonly text: string }
  | { readonly kind: "ul"; readonly items: readonly string[] }
  | { readonly kind: "h3"; readonly text: string };

/** A section under the calculator: its text, or (Related reading) its links. */
export interface CalculatorSection {
  /**
   * The section's address where its title no longer gives it (`sectionSlug`): a renamed section keeps the id it had,
   * as an anchor is an address. "sources" is the section that carries the reference tables' fold.
   */
  readonly id?: string;
  readonly title: string;
  readonly blocks?: readonly CalculatorBlock[];
  readonly related?: readonly { readonly text: string; readonly href: string }[];
}

export interface CalculatorCopy {
  /** The page's `<title>` (through the site's "%s | Zoorik" template) and its description. */
  readonly meta: { readonly title: string; readonly description: string };
  readonly hero: { readonly title: string; readonly deck: string };
  /** The paragraph over the calculator. */
  readonly intro: readonly string[];
  /** Worked example, How it works, Disk IOPS, Sources and Related reading. */
  readonly frame: readonly CalculatorSection[];
  /** The line over the closing row. */
  readonly close: string;
  /** The price sources and their day: the line under the calculator. */
  readonly sourceFirst: string;
  /** The input messages, in the order the calculator reads them. */
  readonly messages: readonly string[];
}

/**
 * The day the page's content last changed, for the sitemap's `lastmod`. Whoever changes the page, or refreshes its
 * prices, moves it.
 */
export const calculatorsLastUpdated = "3 November 2026";

export const diskCalculator = {
  meta: {
    title: "Amazon EBS and Azure disk pricing calculator",
    description:
      "Amazon EBS pricing and Azure disk pricing at list price: what a volume or managed disk costs a month, and what its empty space costs.",
  },
  hero: {
    title: "EBS and Azure disk pricing calculator",
    deck: "What an EBS volume or Azure managed disk costs a month at list price, and what its empty space costs.",
  },
  intro: [
    "Amazon EBS pricing and Azure disk pricing follow a disk's full size, however little data it holds. Empty space costs as much as used space.",
  ],
  frame: [
    {
      title: "Worked example",
      blocks: [
        { kind: "h3", text: "Azure: a 200 GiB Standard SSD" },
        { kind: "p", text: "In East US, with 50 GiB used:" },
        {
          kind: "ul",
          items: [
            "**Priced as:** E15, a 256 GiB tier, at $19.20 a month.",
            "**Empty space:** 200 − 50 = 150 GiB, or 75% of the disk.",
            "**Empty space cost:** $19.20 × 150 ÷ 256 = **$11.25 a month**.",
            "**Tier space above the disk:** 256 − 200 = 56 GiB, or $4.20 a month.",
          ],
        },
        { kind: "h3", text: "AWS: a 200 GiB gp3 volume" },
        { kind: "p", text: "In US East (N. Virginia), with 50 GiB used:" },
        {
          kind: "ul",
          items: [
            "**Monthly cost:** $0.08 per GB-month × 200 = $16.00.",
            "**Empty space:** 150 GiB, or 75% of the volume.",
            "**Empty space cost:** $0.08 × 150 = **$12.00 a month**.",
          ],
        },
      ],
    },
    {
      id: "how-the-calculator-works",
      title: "How it works",
      blocks: [
        {
          kind: "p",
          text: "Prices are list prices in USD, before any discount, reservation or negotiated rate. On Azure they're pay-as-you-go with locally redundant storage (LRS). On AWS they're on-demand.",
        },
        {
          kind: "p",
          text: "The figure is storage only. Transactions, bursting and snapshots aren't in it.",
        },
        { kind: "h3", text: "Azure: priced by tier" },
        {
          kind: "p",
          text: "Azure Disk Storage pricing rounds a managed disk's size up to the nearest tier. The disk costs that tier's monthly price, whatever data it holds.",
        },
        { kind: "h3", text: "AWS: priced per GB" },
        {
          kind: "p",
          text: "EBS volume pricing is per GB you provision, per month. AWS's EBS pricing page defines a GB as 1024³ bytes, so the calculator treats it as a GiB.",
        },
        {
          kind: "p",
          text: "For gp3, the calculator counts only the 3,000 IOPS (input/output operations per second) and 125 MiB/s included in the price.",
        },
        { kind: "h3", text: "Empty space" },
        {
          kind: "ul",
          items: [
            "**Empty space** = disk size − used space, never below 0.",
            "**Share** = empty space ÷ disk size.",
            "**Cost on Azure** = the tier's monthly price × empty GiB ÷ the tier's GiB.",
            "**Cost on AWS** = price per GB-month × empty GiB.",
          ],
        },
        {
          kind: "p",
          text: "On Azure the tier can be larger than the disk. The calculator shows that extra space on its own line.",
        },
        { kind: "h3", text: "Why empty space stays" },
        {
          kind: "p",
          text: "Azure managed disks and EBS volumes can grow, but neither can shrink in place. Microsoft's guides to expanding a disk on [Linux](https://learn.microsoft.com/en-us/azure/virtual-machines/linux/expand-disks) and [Windows](https://learn.microsoft.com/en-us/azure/virtual-machines/windows/expand-disks) VMs say shrinking isn't supported. AWS's guide to [modifying an EBS volume](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-modify-volume.html) says you can't decrease its size.",
        },
        {
          kind: "p",
          text: "So a disk that grows keeps its larger cost, even after its data shrinks.",
        },
      ],
    },
    /* Each type's IOPS, from Microsoft Learn's Azure managed disk types and AWS's General Purpose SSD volumes; the
       calculator's IOPS row shows the chosen disk's. */
    {
      id: "disk-iops-calculator-the-iops-each-size",
      title: "Disk IOPS",
      blocks: [
        {
          kind: "ul",
          items: [
            "**Azure Premium SSD:** fixed by tier, from 120 IOPS on P1 to P4, through 500 on P10 and 5,000 on P30, to 20,000 on P80.",
            "**Azure Standard SSD:** up to 500 IOPS on E1 to E50, then up to 2,000 on E60, 4,000 on E70 and 6,000 on E80.",
            "**gp3:** 3,000 IOPS at any size, included in the price. You can buy more, up to 500 IOPS per GiB and 80,000 in all.",
            "**gp2:** 3 IOPS per GiB, from 100 to 16,000. A volume under 1 TiB can burst to 3,000.",
          ],
        },
        {
          kind: "p",
          text: "So a 200 GiB disk gets 1,100 IOPS on Premium SSD (P15), up to 500 on Standard SSD, 600 on gp2 and 3,000 on gp3.",
        },
      ],
    },
    {
      id: "sources",
      title: "Sources",
      blocks: [
        {
          kind: "ul",
          items: [
            "Azure prices: the [Azure Retail Prices API](https://prices.azure.com/api/retail/prices), retrieved 30 October 2026.",
            "EBS prices: the [AWS Price List for Amazon EC2](https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AmazonEC2/current/region_index.json), which carries EBS, retrieved 30 October 2026.",
            "Azure tier sizes, tier IOPS and the round-up rule: Microsoft Learn's [Azure managed disk types](https://learn.microsoft.com/en-us/azure/virtual-machines/disks-types), checked 2 November 2026.",
            "EBS terms: [Amazon EBS pricing](https://aws.amazon.com/ebs/pricing/), checked 30 October 2026.",
            "EBS IOPS: AWS's [General Purpose SSD volumes](https://docs.aws.amazon.com/ebs/latest/userguide/general-purpose.html), checked 2 November 2026.",
          ],
        },
        { kind: "p", text: "Prices change. Check your cloud's price list before you buy." },
      ],
    },
    {
      title: "Related reading",
      related: [
        { text: "Azure disk reservations", href: "/learn/azure-disk-reservations" },
        { text: "Shrink an Azure managed disk", href: "/learn/shrink-azure-managed-disk" },
        { text: "Check EBS volume usage", href: "/learn/check-ebs-volume-usage" },
        { text: "Azure disk sizes", href: "/learn/glossary/azure-disk-sizes" },
        { text: "EBS gp3 volumes", href: "/learn/glossary/ebs-gp3" },
      ],
    },
  ],
  /* "without any downtime" is the products' positioning. */
  close:
    "Amoeba rightsizes block storage on Azure and AWS, for Windows and Linux VMs, without any downtime. You pay for close to the space your data uses.",
  sourceFirst:
    "Prices from the [Azure Retail Prices API](https://prices.azure.com/api/retail/prices) and the [AWS Price List for Amazon EC2](https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AmazonEC2/current/region_index.json), which carries EBS, retrieved 30 October 2026.",
  help: {
    azure: "Azure prices the disk at the smallest tier that holds this size.",
    aws: "AWS prices every GB you provision.",
    used: "The space your files use, as the VM reports it. Check it [on an Azure VM](/learn/azure-vm-disk-usage) or [on an EBS volume](/learn/check-ebs-volume-usage).",
  },
  overLine: "Used space is more than the disk size, so empty space shows as 0. Check both figures.",
  messages: [
    "Enter the disk size as a whole number of GiB.",
    "Enter a size from 1 to 32,767 GiB.",
    "A gp3 volume can be 1 GiB to 64 TiB (65,536 GiB).",
    "A gp2 volume can be 1 GiB to 16 TiB (16,384 GiB).",
    "Enter the used space in GiB, 0 or more.",
  ],
} as const satisfies CalculatorCopy & {
  /** Under Disk size, by cloud, and under Used space. */
  readonly help: { readonly azure: string; readonly aws: string; readonly used: string };
  /** Under Used space when it is more than the disk size. */
  readonly overLine: string;
};

/** The disk calculator's controls and result, in the order the page draws them. */
export const diskCalculatorUi = {
  cloud: { label: "Cloud", azure: "Azure", aws: "AWS" },
  region: "Region",
  type: {
    label: "Disk type",
    azure: { "premium-ssd": "Premium SSD", "standard-ssd": "Standard SSD" },
    aws: { gp3: "gp3", gp2: "gp2" },
  },
  size: { label: "Disk size", unit: "GiB", start: "200" },
  used: { label: "Used space", unit: "GiB", start: "50" },
  cost: "Monthly cost of the disk",
  emptyCost: "Monthly cost of the empty space",
  aMonth: " a month",
  pricedAs: "Priced as",
  priceUsed: "Price used",
  empty: "Empty space",
  up: "Tier space above the disk’s size",
  /** The disk's IOPS: the tier's on Azure (Standard SSD's "up to"), gp2's baseline, gp3's included 3,000. */
  iops: { label: "IOPS", upTo: "Up to ", included: ", included in the price" },
  /** The reference tables' fold. */
  tables: "List prices",
  /** The h3 over each price table in the fold. */
  tableHeadings: {
    "premium-ssd": "Azure Premium SSD pricing",
    "standard-ssd": "Azure Standard SSD pricing",
    ebs: "Amazon EBS pricing",
  },
} as const;
