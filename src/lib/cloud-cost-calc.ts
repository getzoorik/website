/**
 * The arithmetic behind /ebs-and-azure-disk-pricing. Pure functions: no React, no fetch, no clock. The data is
 * `@/content/cloud-prices`; the page's formats are at the end of this file.
 *
 * A field that is blank or out of range is an error the page shows in place of every figure.
 */

export type Cloud = "azure" | "aws";

/**
 * Reads a number field's text. Blank (or only spaces) is NaN, never 0, so a cleared field shows its message instead of
 * a figure. `Number("")` is 0 in JavaScript, which is why the page must parse through this.
 */
export function parseNumberInput(raw: string): number {
  const t = raw.trim();
  return t === "" ? Number.NaN : Number(t);
}

export type AzureDiskType = "premium-ssd" | "standard-ssd";
export type EbsVolumeType = "gp3" | "gp2";

export interface AzureDiskTier {
  /** P10, E15. */
  readonly name: string;
  readonly gib: number;
  /** LRS, pay-as-you-go, per month. */
  readonly usdPerMonth: number;
}

/** EBS volume sizes (Amazon EBS User Guide, General Purpose SSD volumes): gp3 1 GiB to 64 TiB, gp2 1 GiB to 16 TiB. */
export const EBS_SIZE_GIB: Readonly<
  Record<EbsVolumeType, { readonly min: number; readonly max: number }>
> = {
  gp3: { min: 1, max: 64 * 1024 },
  gp2: { min: 1, max: 16 * 1024 },
};

/**
 * Each Azure tier's IOPS (Microsoft Learn, Azure managed disk types, checked 2 Nov 2026): Premium SSD's base
 * provisioned IOPS, and Standard SSD's base IOPS, which Microsoft gives as "up to".
 */
export const AZURE_TIER_IOPS: Readonly<Record<AzureDiskType, Readonly<Record<string, number>>>> = {
  "premium-ssd": {
    P1: 120,
    P2: 120,
    P3: 120,
    P4: 120,
    P6: 240,
    P10: 500,
    P15: 1100,
    P20: 2300,
    P30: 5000,
    P40: 7500,
    P50: 7500,
    P60: 16000,
    P70: 18000,
    P80: 20000,
  },
  "standard-ssd": {
    E1: 500,
    E2: 500,
    E3: 500,
    E4: 500,
    E6: 500,
    E10: 500,
    E15: 500,
    E20: 500,
    E30: 500,
    E40: 500,
    E50: 500,
    E60: 2000,
    E70: 4000,
    E80: 6000,
  },
};

/**
 * An EBS volume's IOPS (Amazon EBS User Guide, General Purpose SSD volumes): gp3's 3,000 included at any size, gp2's
 * baseline of 3 per GiB, at least 100 and at most 16,000.
 */
export function ebsIops(type: EbsVolumeType, provisionedGib: number): number {
  return type === "gp3" ? 3000 : Math.min(16000, Math.max(100, 3 * provisionedGib));
}

export interface DiskInput {
  /** The size the disk was created or last grown to. */
  readonly provisionedGib: number;
  /** The space its files take, as the VM reports it. */
  readonly usedGib: number;
}

export interface DiskResult {
  /** The size the price is for: the tier's size on Azure, the provisioned size on EBS. */
  readonly pricedGib: number;
  /** Azure only: the tier Azure maps the disk to. */
  readonly tier?: string;
  readonly usdPerMonth: number;
  /** Provisioned minus used, and never below 0. */
  readonly emptyGib: number;
  /**
   * True when the used space entered is more than the disk size. Empty space is then 0 (never negative), and the page
   * says so beside the figures.
   */
  readonly usedAboveSize: boolean;
  /** Empty ÷ provisioned. */
  readonly emptyShare: number;
  /** What the empty space costs a month: Azure, the tier's price × empty ÷ the tier's size; EBS, the GB price × empty. */
  readonly emptyUsdPerMonth: number;
  /** Azure only, when the tier is larger than the disk: the extra GiB paid for, and their share of the price. */
  readonly roundUpGib?: number;
  readonly roundUpUsdPerMonth?: number;
}

export type DiskInputError =
  "size-must-be-a-whole-number-of-gib" | "size-out-of-range" | "used-must-be-a-number-from-0";

function checkDisk(input: DiskInput, min: number, max: number): DiskInputError | undefined {
  const { provisionedGib: p, usedGib: u } = input;
  if (!Number.isInteger(p)) return "size-must-be-a-whole-number-of-gib";
  if (p < min || p > max) return "size-out-of-range";
  if (!Number.isFinite(u) || u < 0) return "used-must-be-a-number-from-0";
  return undefined;
}

/** Empty space, clamped at 0 when the used space entered is more than the disk size. */
function emptySpace(input: DiskInput): {
  readonly emptyGib: number;
  readonly usedAboveSize: boolean;
} {
  const usedAboveSize = input.usedGib > input.provisionedGib;
  return { emptyGib: usedAboveSize ? 0 : input.provisionedGib - input.usedGib, usedAboveSize };
}

/** The smallest tier that holds the size: "Azure maps the provisioned size (rounded up) to the nearest offered disk size." */
export function azureTierFor(
  provisionedGib: number,
  tiers: readonly AzureDiskTier[],
): AzureDiskTier | undefined {
  return [...tiers].sort((a, b) => a.gib - b.gib).find((t) => t.gib >= provisionedGib);
}

export function azureDiskCost(
  input: DiskInput,
  tiers: readonly AzureDiskTier[],
): DiskResult | { readonly error: DiskInputError } {
  const largest = Math.max(...tiers.map((t) => t.gib));
  const err = checkDisk(input, 1, largest);
  if (err) return { error: err };
  const tier = azureTierFor(input.provisionedGib, tiers);
  if (!tier) return { error: "size-out-of-range" };
  const { emptyGib, usedAboveSize } = emptySpace(input);
  const roundUpGib = tier.gib - input.provisionedGib;
  return {
    pricedGib: tier.gib,
    tier: tier.name,
    usdPerMonth: tier.usdPerMonth,
    emptyGib,
    usedAboveSize,
    emptyShare: emptyGib / input.provisionedGib,
    emptyUsdPerMonth: (tier.usdPerMonth * emptyGib) / tier.gib,
    roundUpGib,
    roundUpUsdPerMonth: (tier.usdPerMonth * roundUpGib) / tier.gib,
  };
}

/** EBS storage only: gp3's included baseline IOPS and throughput are assumed; extra IOPS or throughput isn't counted. */
export function ebsDiskCost(
  input: DiskInput,
  type: EbsVolumeType,
  usdPerGbMonth: number,
): DiskResult | { readonly error: DiskInputError } {
  const err = checkDisk(input, EBS_SIZE_GIB[type].min, EBS_SIZE_GIB[type].max);
  if (err) return { error: err };
  const { emptyGib, usedAboveSize } = emptySpace(input);
  return {
    pricedGib: input.provisionedGib,
    usdPerMonth: usdPerGbMonth * input.provisionedGib,
    emptyGib,
    usedAboveSize,
    emptyShare: emptyGib / input.provisionedGib,
    emptyUsdPerMonth: usdPerGbMonth * emptyGib,
  };
}

/** The price data the calculator reads (`@/content/cloud-prices`). */
export interface PricesFile {
  readonly azure: {
    readonly regions: readonly string[];
    readonly disk: {
      readonly lrs_usd_per_month: Readonly<
        Record<
          string,
          Readonly<
            Record<
              AzureDiskType,
              Readonly<Record<string, { readonly gib: number; readonly usd_per_month: number }>>
            >
          >
        >
      >;
    };
  };
  readonly aws: {
    readonly regions: readonly string[];
    readonly ebs: {
      readonly usd_per_gb_month: Readonly<
        Record<string, Readonly<Record<EbsVolumeType, { readonly usd_per_gb_month: number }>>>
      >;
    };
  };
}

export function azureTiers(
  prices: PricesFile,
  region: string,
  type: AzureDiskType,
): readonly AzureDiskTier[] {
  return Object.entries(prices.azure.disk.lrs_usd_per_month[region][type]).map(([name, t]) => ({
    name,
    gib: t.gib,
    usdPerMonth: t.usd_per_month,
  }));
}

export function ebsPrice(prices: PricesFile, region: string, type: EbsVolumeType): number {
  return prices.aws.ebs.usd_per_gb_month[region][type].usd_per_gb_month;
}

/** Money to the cent: "$19.20", "$1,040.64". */
export const usd = (n: number): string =>
  "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** A unit price as the price list gives it, to at most four places: "$0.0912", "$0.08". */
export const unitPrice = (n: number): string =>
  "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 4 });

/** GiB and IOPS: at most two places, trailing zeros dropped ("149.5", "16", "1,024"). */
export const amount = (n: number): string =>
  n.toLocaleString("en-US", { maximumFractionDigits: 2 });

/** A share to one place: "74.8%", "75%". */
export const share = (n: number): string =>
  (n * 100).toLocaleString("en-US", { maximumFractionDigits: 1 }) + "%";
