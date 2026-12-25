import assert from "node:assert/strict";

import { describe, expect, it } from "vitest";

import { cloudPrices as prices } from "@/content/cloud-prices";
import {
  AZURE_TIER_IOPS,
  amount,
  azureDiskCost,
  azureTierFor,
  azureTiers,
  ebsDiskCost,
  ebsIops,
  ebsPrice,
  parseNumberInput,
  share,
  unitPrice,
  usd,
} from "@/lib/cloud-cost-calc";

/**
 * The disk calculator's arithmetic against the clouds' own worked examples and hand-worked cases on the 30 Oct 2026
 * prices, then what the page needs on top: every tier priced, the next Azure tier, the clamp, blank and zero, and the
 * formats.
 */

const close = (a: number, b: number, eps = 1e-9): void =>
  assert.ok(Math.abs(a - b) < eps, `${a} ≠ ${b}`);

describe("the arithmetic", () => {
  it("parseNumberInput: blank is NaN, never 0", () => {
    assert.ok(Number.isNaN(parseNumberInput("")));
    assert.ok(Number.isNaN(parseNumberInput("   ")));
    assert.ok(Number.isNaN(parseNumberInput("12 GiB")));
    assert.equal(parseNumberInput(" 200 "), 200);
    assert.equal(parseNumberInput("0"), 0);
    assert.equal(parseNumberInput("50.5"), 50.5);
  });

  it("Azure disk: Microsoft's example, 200 GiB Standard SSD maps to E15 (256 GiB)", () => {
    const tiers = azureTiers(prices, "eastus", "standard-ssd");
    const t = azureTierFor(200, tiers);
    assert.equal(t?.name, "E15");
    assert.equal(t?.gib, 256);
  });

  it("Azure disk: 200 GiB Standard SSD in East US with 50 GiB used", () => {
    const r = azureDiskCost(
      { provisionedGib: 200, usedGib: 50 },
      azureTiers(prices, "eastus", "standard-ssd"),
    );
    assert.ok(!("error" in r));
    assert.equal(r.tier, "E15");
    assert.equal(r.pricedGib, 256);
    assert.equal(r.usdPerMonth, 19.2);
    assert.equal(r.emptyGib, 150);
    close(r.emptyShare, 0.75);
    close(r.emptyUsdPerMonth, 11.25);
    assert.equal(r.roundUpGib, 56);
    close(r.roundUpUsdPerMonth ?? NaN, 4.2);
  });

  it("Azure disk: a size between tiers takes the next tier up", () => {
    const tiers = azureTiers(prices, "eastus", "premium-ssd");
    assert.equal(azureTierFor(1, tiers)?.name, "P1");
    assert.equal(azureTierFor(4, tiers)?.name, "P1");
    assert.equal(azureTierFor(5, tiers)?.name, "P2");
    assert.equal(azureTierFor(129, tiers)?.name, "P15");
    assert.equal(azureTierFor(1025, tiers)?.name, "P40");
    assert.equal(azureTierFor(16385, tiers)?.name, "P80");
    assert.equal(azureTierFor(32767, tiers)?.name, "P80");
    assert.equal(azureTierFor(32768, tiers), undefined);
  });

  it("Azure disk: a size exactly on a tier has no round-up", () => {
    const r = azureDiskCost(
      { provisionedGib: 128, usedGib: 32 },
      azureTiers(prices, "eastus", "premium-ssd"),
    );
    assert.ok(!("error" in r));
    assert.equal(r.tier, "P10");
    assert.equal(r.usdPerMonth, 19.71);
    assert.equal(r.roundUpGib, 0);
    close(r.emptyUsdPerMonth, (19.71 * 96) / 128);
  });

  it("EBS: 500 GiB gp3 in us-east-1 with 120 GiB used", () => {
    const price = ebsPrice(prices, "us-east-1", "gp3");
    assert.equal(price, 0.08);
    const r = ebsDiskCost({ provisionedGib: 500, usedGib: 120 }, "gp3", price);
    assert.ok(!("error" in r));
    close(r.usdPerMonth, 40);
    assert.equal(r.emptyGib, 380);
    close(r.emptyShare, 0.76);
    close(r.emptyUsdPerMonth, 30.4);
    assert.equal(r.tier, undefined);
  });

  it("disk: used space above the disk size is clamped to 0 empty, with a flag for the message", () => {
    const tiers = azureTiers(prices, "eastus", "premium-ssd");
    const a = azureDiskCost({ provisionedGib: 100, usedGib: 101 }, tiers);
    assert.ok(!("error" in a));
    assert.equal(a.usedAboveSize, true);
    assert.equal(a.emptyGib, 0);
    assert.equal(a.emptyShare, 0);
    assert.equal(a.emptyUsdPerMonth, 0);
    assert.equal(a.usdPerMonth, 19.71);
    const e = ebsDiskCost({ provisionedGib: 100, usedGib: 250 }, "gp3", 0.08);
    assert.ok(!("error" in e));
    assert.equal(e.usedAboveSize, true);
    assert.equal(e.emptyGib, 0);
    assert.equal(e.emptyUsdPerMonth, 0);
    const ok = ebsDiskCost({ provisionedGib: 100, usedGib: 100 }, "gp3", 0.08);
    assert.ok(!("error" in ok));
    assert.equal(ok.usedAboveSize, false);
    assert.equal(ok.emptyGib, 0);
  });

  it("disk: zero used, and blank or negative inputs", () => {
    const tiers = azureTiers(prices, "eastus", "standard-ssd");
    const z = azureDiskCost({ provisionedGib: 200, usedGib: 0 }, tiers);
    assert.ok(!("error" in z));
    assert.equal(z.emptyGib, 200);
    assert.equal(z.emptyShare, 1);
    close(z.emptyUsdPerMonth, (19.2 * 200) / 256);
    for (const usedGib of [-1, parseNumberInput(""), Number.NaN, Infinity]) {
      assert.deepEqual(azureDiskCost({ provisionedGib: 200, usedGib }, tiers), {
        error: "used-must-be-a-number-from-0",
      });
      assert.deepEqual(ebsDiskCost({ provisionedGib: 200, usedGib }, "gp2", 0.1), {
        error: "used-must-be-a-number-from-0",
      });
    }
    assert.deepEqual(azureDiskCost({ provisionedGib: parseNumberInput(""), usedGib: 0 }, tiers), {
      error: "size-must-be-a-whole-number-of-gib",
    });
    assert.deepEqual(azureDiskCost({ provisionedGib: 0, usedGib: 0 }, tiers), {
      error: "size-out-of-range",
    });
    assert.deepEqual(ebsDiskCost({ provisionedGib: 0, usedGib: 0 }, "gp3", 0.08), {
      error: "size-out-of-range",
    });
  });

  it("disk input errors", () => {
    const tiers = azureTiers(prices, "eastus", "premium-ssd");
    assert.deepEqual(azureDiskCost({ provisionedGib: 32768, usedGib: 1 }, tiers), {
      error: "size-out-of-range",
    });
    assert.deepEqual(azureDiskCost({ provisionedGib: 10.5, usedGib: 1 }, tiers), {
      error: "size-must-be-a-whole-number-of-gib",
    });
    assert.deepEqual(ebsDiskCost({ provisionedGib: 16385, usedGib: 1 }, "gp2", 0.1), {
      error: "size-out-of-range",
    });
    assert.ok(!("error" in ebsDiskCost({ provisionedGib: 16385, usedGib: 1 }, "gp3", 0.08)));
  });

  it("disk page worked example: 200 GiB gp3 in us-east-1 with 50 GiB used", () => {
    const r = ebsDiskCost(
      { provisionedGib: 200, usedGib: 50 },
      "gp3",
      ebsPrice(prices, "us-east-1", "gp3"),
    );
    assert.ok(!("error" in r));
    close(r.usdPerMonth, 16);
    assert.equal(r.emptyGib, 150);
    close(r.emptyShare, 0.75);
    close(r.emptyUsdPerMonth, 12);
  });

  it("disk IOPS: every priced Azure tier has its figure, gp2 scales 3 per GiB from 100 to 16,000, gp3 includes 3,000", () => {
    for (const type of ["premium-ssd", "standard-ssd"] as const) {
      for (const region of prices.azure.regions) {
        const tiers = azureTiers(prices, region, type).map((tier) => tier.name);
        assert.deepEqual(tiers, Object.keys(AZURE_TIER_IOPS[type]), `${type} ${region}`);
      }
    }
    assert.equal(AZURE_TIER_IOPS["premium-ssd"].P15, 1100);
    assert.equal(AZURE_TIER_IOPS["standard-ssd"].E15, 500);
    assert.equal(ebsIops("gp2", 1), 100);
    assert.equal(ebsIops("gp2", 200), 600);
    assert.equal(ebsIops("gp2", 5334), 16000);
    assert.equal(ebsIops("gp2", 16384), 16000);
    assert.equal(ebsIops("gp3", 200), 3000);
  });
});

describe("what the page needs on top", () => {
  it("prices every Azure tier in every region and type, each the smallest that holds its own size", () => {
    for (const region of prices.azure.regions) {
      for (const type of ["premium-ssd", "standard-ssd"] as const) {
        const tiers = azureTiers(prices, region, type);
        expect(tiers, `${region} ${type}`).toHaveLength(14);
        expect(tiers.map((tier) => tier.gib)).toEqual([
          4, 8, 16, 32, 64, 128, 256, 512, 1024, 2048, 4096, 8192, 16384, 32767,
        ]);
        for (const [index, tier] of tiers.entries()) {
          expect(tier.usdPerMonth, tier.name).toBeGreaterThan(0);
          expect(azureTierFor(tier.gib, tiers)).toBe(tier);
          /* One GiB over a tier takes the next one up, and the GiB paid above the disk are counted. */
          const next = tiers[index + 1];
          if (next) {
            const over = azureDiskCost({ provisionedGib: tier.gib + 1, usedGib: 0 }, tiers);
            assert.ok(!("error" in over));
            expect(over.tier).toBe(next.name);
            expect(over.roundUpGib).toBe(next.gib - tier.gib - 1);
            expect(over.usdPerMonth).toBe(next.usdPerMonth);
          }
        }
      }
    }
    for (const region of prices.aws.regions) {
      for (const type of ["gp3", "gp2"] as const) {
        expect(ebsPrice(prices, region, type), `${region} ${type}`).toBeGreaterThan(0);
      }
    }
  });

  it("rounds a size up to the next Azure tier and prices the space above the disk on its own", () => {
    const tiers = azureTiers(prices, "eastus", "standard-ssd");
    const result = azureDiskCost({ provisionedGib: 1000, usedGib: 400 }, tiers);
    assert.ok(!("error" in result));
    expect(result.tier).toBe("E30");
    expect(result.pricedGib).toBe(1024);
    expect(result.roundUpGib).toBe(24);
    close(result.roundUpUsdPerMonth ?? NaN, (76.8 * 24) / 1024);
    close(result.emptyUsdPerMonth, (76.8 * 600) / 1024);
    /* The empty space and the space above the disk never overlap: together they are the tier's unused GiB. */
    expect(result.emptyGib + (result.roundUpGib ?? 0)).toBe(1024 - 400);
  });

  it("clamps the empty space at 0, never below, and keeps the figures", () => {
    for (const usedGib of [200.5, 201, 10_000]) {
      const azure = azureDiskCost(
        { provisionedGib: 200, usedGib },
        azureTiers(prices, "westeurope", "premium-ssd"),
      );
      const ebs = ebsDiskCost(
        { provisionedGib: 200, usedGib },
        "gp2",
        ebsPrice(prices, "eu-west-1", "gp2"),
      );
      for (const result of [azure, ebs]) {
        assert.ok(!("error" in result));
        expect(result.emptyGib).toBe(0);
        expect(result.emptyShare).toBe(0);
        expect(result.emptyUsdPerMonth).toBe(0);
        expect(result.usedAboveSize).toBe(true);
        expect(result.usdPerMonth).toBeGreaterThan(0);
      }
    }
  });

  it("reads a blank field as no figure and 0 as 0", () => {
    const tiers = azureTiers(prices, "eastus", "standard-ssd");
    expect(azureDiskCost({ provisionedGib: 200, usedGib: parseNumberInput("") }, tiers)).toEqual({
      error: "used-must-be-a-number-from-0",
    });
    const empty = azureDiskCost({ provisionedGib: 200, usedGib: parseNumberInput("0") }, tiers);
    assert.ok(!("error" in empty));
    expect(empty.emptyGib).toBe(200);
  });

  it("formats as the page prints: money to the cent, a unit price as listed, two places, one-place shares", () => {
    expect(usd(19.2)).toBe("$19.20");
    expect(usd(16)).toBe("$16.00");
    expect(usd(1040.64)).toBe("$1,040.64");
    expect(unitPrice(0.0912)).toBe("$0.0912");
    expect(unitPrice(0.08)).toBe("$0.08");
    expect(amount(149.55)).toBe("149.55");
    expect(amount(16)).toBe("16");
    expect(amount(4.1000000000000005)).toBe("4.1");
    expect(amount(1024)).toBe("1,024");
    expect(share(0.75)).toBe("75%");
    expect(share(149.5 / 200)).toBe("74.8%");
  });
});
