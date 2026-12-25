import type { PricesFile } from "@/lib/cloud-cost-calc";

/**
 * The list prices the disk calculator reads (/ebs-and-azure-disk-pricing). Nothing is rounded or typed by hand.
 *
 *   Azure  the Azure Retail Prices API (https://prices.azure.com/api/retail/prices): Premium SSD and Standard SSD LRS
 *          managed disks per month, in East US, West Europe and Central India.
 *   AWS    the AWS Price List for Amazon EC2
 *          (https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AmazonEC2/current/region_index.json): EBS gp3 and
 *          gp2 per GB-month, in US East (N. Virginia), EU (Ireland) and Asia Pacific (Mumbai).
 *
 * All USD, list prices before any discount, reservation, savings plan or negotiated rate. The page prints the day
 * (`pricesRetrieved`) beside the figures it draws from here. Prices change: a refresh replaces this file whole, and
 * moves `pricesRetrieved` and the page's date in the same PR.
 */

/** The day the prices were read, as the page prints it. */
export const pricesRetrieved = "30 October 2026";

export const cloudPrices: PricesFile = {
  azure: {
    regions: ["eastus", "westeurope", "centralindia"],
    disk: {
      lrs_usd_per_month: {
        eastus: {
          "premium-ssd": {
            P1: { gib: 4, usd_per_month: 0.6 },
            P2: { gib: 8, usd_per_month: 1.2 },
            P3: { gib: 16, usd_per_month: 2.4 },
            P4: { gib: 32, usd_per_month: 5.2795 },
            P6: { gib: 64, usd_per_month: 10.207 },
            P10: { gib: 128, usd_per_month: 19.71 },
            P15: { gib: 256, usd_per_month: 38.012142 },
            P20: { gib: 512, usd_per_month: 73.22 },
            P30: { gib: 1024, usd_per_month: 135.17 },
            P40: { gib: 2048, usd_per_month: 259.0457 },
            P50: { gib: 4096, usd_per_month: 495.5657 },
            P60: { gib: 8192, usd_per_month: 946.08 },
            P70: { gib: 16384, usd_per_month: 1802.06 },
            P80: { gib: 32767, usd_per_month: 3604.11 },
          },
          "standard-ssd": {
            E1: { gib: 4, usd_per_month: 0.3 },
            E2: { gib: 8, usd_per_month: 0.6 },
            E3: { gib: 16, usd_per_month: 1.2 },
            E4: { gib: 32, usd_per_month: 2.4 },
            E6: { gib: 64, usd_per_month: 4.8 },
            E10: { gib: 128, usd_per_month: 9.6 },
            E15: { gib: 256, usd_per_month: 19.2 },
            E20: { gib: 512, usd_per_month: 38.4 },
            E30: { gib: 1024, usd_per_month: 76.8 },
            E40: { gib: 2048, usd_per_month: 153.6 },
            E50: { gib: 4096, usd_per_month: 307.2 },
            E60: { gib: 8192, usd_per_month: 614.4 },
            E70: { gib: 16384, usd_per_month: 1228.8 },
            E80: { gib: 32767, usd_per_month: 2457.6 },
          },
        },
        westeurope: {
          "premium-ssd": {
            P1: { gib: 4, usd_per_month: 0.78 },
            P2: { gib: 8, usd_per_month: 1.56 },
            P3: { gib: 16, usd_per_month: 3.12 },
            P4: { gib: 32, usd_per_month: 5.8072 },
            P6: { gib: 64, usd_per_month: 11.2272 },
            P10: { gib: 128, usd_per_month: 21.68 },
            P15: { gib: 256, usd_per_month: 41.811428 },
            P20: { gib: 512, usd_per_month: 80.54 },
            P30: { gib: 1024, usd_per_month: 148.68 },
            P40: { gib: 2048, usd_per_month: 284.9371 },
            P50: { gib: 4096, usd_per_month: 545.0971 },
            P60: { gib: 8192, usd_per_month: 1040.64 },
            P70: { gib: 16384, usd_per_month: 1982.17 },
            P80: { gib: 32767, usd_per_month: 3964.34 },
          },
          "standard-ssd": {
            E1: { gib: 4, usd_per_month: 0.3 },
            E2: { gib: 8, usd_per_month: 0.6 },
            E3: { gib: 16, usd_per_month: 1.2 },
            E4: { gib: 32, usd_per_month: 2.4 },
            E6: { gib: 64, usd_per_month: 4.8 },
            E10: { gib: 128, usd_per_month: 9.6 },
            E15: { gib: 256, usd_per_month: 19.2 },
            E20: { gib: 512, usd_per_month: 38.4 },
            E30: { gib: 1024, usd_per_month: 76.8 },
            E40: { gib: 2048, usd_per_month: 153.6 },
            E50: { gib: 4096, usd_per_month: 307.2 },
            E60: { gib: 8192, usd_per_month: 614.4 },
            E70: { gib: 16384, usd_per_month: 1228.8 },
            E80: { gib: 32767, usd_per_month: 2457.6 },
          },
        },
        centralindia: {
          "premium-ssd": {
            P1: { gib: 4, usd_per_month: 0.84 },
            P2: { gib: 8, usd_per_month: 1.68 },
            P3: { gib: 16, usd_per_month: 3.36 },
            P4: { gib: 32, usd_per_month: 5.2795 },
            P6: { gib: 64, usd_per_month: 10.207 },
            P10: { gib: 128, usd_per_month: 19.71 },
            P15: { gib: 256, usd_per_month: 38.012142 },
            P20: { gib: 512, usd_per_month: 73.22 },
            P30: { gib: 1024, usd_per_month: 135.17 },
            P40: { gib: 2048, usd_per_month: 259.0457 },
            P50: { gib: 4096, usd_per_month: 495.5657 },
            P60: { gib: 8192, usd_per_month: 946.08 },
            P70: { gib: 16384, usd_per_month: 1802.06 },
            P80: { gib: 32767, usd_per_month: 3604.11 },
          },
          "standard-ssd": {
            E1: { gib: 4, usd_per_month: 0.33 },
            E2: { gib: 8, usd_per_month: 0.66 },
            E3: { gib: 16, usd_per_month: 1.32 },
            E4: { gib: 32, usd_per_month: 2.64 },
            E6: { gib: 64, usd_per_month: 5.28 },
            E10: { gib: 128, usd_per_month: 10.56 },
            E15: { gib: 256, usd_per_month: 21.12 },
            E20: { gib: 512, usd_per_month: 42.24 },
            E30: { gib: 1024, usd_per_month: 84.48 },
            E40: { gib: 2048, usd_per_month: 168.96 },
            E50: { gib: 4096, usd_per_month: 337.92 },
            E60: { gib: 8192, usd_per_month: 675.84 },
            E70: { gib: 16384, usd_per_month: 1351.68 },
            E80: { gib: 32767, usd_per_month: 2703.36 },
          },
        },
      },
    },
  },
  aws: {
    regions: ["us-east-1", "eu-west-1", "ap-south-1"],
    ebs: {
      usd_per_gb_month: {
        "us-east-1": { gp3: { usd_per_gb_month: 0.08 }, gp2: { usd_per_gb_month: 0.1 } },
        "eu-west-1": { gp3: { usd_per_gb_month: 0.088 }, gp2: { usd_per_gb_month: 0.11 } },
        "ap-south-1": { gp3: { usd_per_gb_month: 0.0912 }, gp2: { usd_per_gb_month: 0.114 } },
      },
    },
  },
};

/** Each region's name, as the clouds' own pages write it. */
export const regionNames: Readonly<Record<string, string>> = {
  eastus: "East US",
  westeurope: "West Europe",
  centralindia: "Central India",
  "us-east-1": "US East (N. Virginia)",
  "eu-west-1": "EU (Ireland)",
  "ap-south-1": "Asia Pacific (Mumbai)",
};
