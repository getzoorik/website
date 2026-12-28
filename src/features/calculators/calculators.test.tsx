import { readFileSync } from "node:fs";

import { fireEvent, render, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

/* The nav and the footer read the pathname. */
vi.mock("next/navigation", async (original) => ({
  ...(await original<typeof import("next/navigation")>()),
  usePathname: () => "/ebs-and-azure-disk-pricing",
}));

import DiskPage, {
  metadata as diskMetadata,
} from "@/app/(classic)/ebs-and-azure-disk-pricing/page";
import { calculatorsLastUpdated, diskCalculator, type CalculatorCopy } from "@/content/calculators";
import { pricesRetrieved } from "@/content/cloud-prices";
import { glossaryTerms, termRoute } from "@/content/learn/glossary";
import { articleRoute, learnArticles } from "@/content/learn/published";
import { diskReferenceTables } from "@/features/calculators/reference-tables";

import checked from "./checked-tables.json";

/**
 * The disk calculator: its metadata and card, the reference tables against the checked figures (every tier), the
 * calculator as the server draws it and as a reader drives it, the dated sources beside the prices, the links, and the
 * sheet.
 */

const text = (el: Element | null): string => (el?.textContent ?? "").replace(/[\s ]+/g, " ").trim();
describe("the calculator's metadata", () => {
  it("titles, describes and canonicalises it at the site's root, with its own card", () => {
    expect(diskMetadata.title).toBe("Amazon EBS and Azure disk pricing calculator");
    expect(diskMetadata.description).toBe(
      "Amazon EBS pricing and Azure disk pricing at list price: what a volume or managed disk costs a month, and what its empty space costs.",
    );
    expect(diskMetadata.alternates).toEqual({ canonical: "/ebs-and-azure-disk-pricing" });
    expect(diskMetadata.openGraph).toMatchObject({
      title: "Amazon EBS and Azure disk pricing calculator | Zoorik",
      images: [{ url: "/og/pages/amazon-ebs-pricing-and-azure-disk-cost-calculator.png" }],
    });
    expect(`${String(diskMetadata.title)} | Zoorik`.length).toBeLessThanOrEqual(60);
    expect(String(diskMetadata.description).length).toBeLessThanOrEqual(158);
  });

  it("dates it by the day its content last changed, its prices still those of 30 October", () => {
    expect(pricesRetrieved).toBe("30 October 2026");
    expect(calculatorsLastUpdated).toBe("28 December 2026");
  });

  it("opens on its h1 and first paragraph", () => {
    expect(diskCalculator.hero.title).toBe("EBS and Azure disk pricing calculator");
    expect(diskCalculator.intro[0]).toBe(
      "Amazon EBS pricing and Azure disk pricing follow a disk's full size, however little data it holds. Empty space costs as much as used space.",
    );
  });
});

describe("the reference tables", () => {
  it("print every Azure tier and both EBS types, as the checked tables do", () => {
    const tables = diskReferenceTables();
    expect(tables.map((table) => table.title)).toEqual(checked.map((table) => table.title));
    tables.forEach((table, index) => {
      expect(table.head).toEqual(checked[index]!.head);
      expect(table.rows).toEqual(checked[index]!.rows);
    });
  });
});

describe("/ebs-and-azure-disk-pricing", () => {
  it("draws the calculator at its defaults on the server: 200 GiB Standard SSD in East US, 50 GiB used", () => {
    const root = render(<DiskPage />).container;
    const result = root.querySelector("#calc-result")!;
    expect(text(result.querySelector("#o-cost"))).toBe("$19.20");
    expect(text(result.querySelector("#o-ecost"))).toBe("$11.25");
    expect(text(result.querySelector("#o-tier"))).toBe("E15 · 256 GiB");
    expect(text(result.querySelector("#o-empty"))).toBe("150 GiB (75%)");
    expect(text(result.querySelector("#o-up"))).toBe("56 GiB, $4.20 a month");
    expect(text(result.querySelector("#o-iops"))).toBe("Up to 500");
    /* The size is whole GiB, the used space can carry a fraction. */
    expect(root.querySelector("#size")).toHaveAttribute("inputmode", "numeric");
    expect(root.querySelector("#used")).toHaveAttribute("inputmode", "decimal");
  });

  it("prices EBS per GB, clamps the empty space at 0 and says why, and shows each range's message", () => {
    const root = render(<DiskPage />).container;
    fireEvent.click(within(root.querySelector("[data-sw=cloud]")!).getByText("AWS"));
    expect(text(root.querySelector("#o-cost"))).toBe("$16.00");
    expect(text(root.querySelector("#o-price"))).toBe("$0.08 per GB-month");
    expect(text(root.querySelector("#o-iops"))).toBe("3,000, included in the price");
    expect(root.querySelector("#o-tier-row")).toHaveAttribute("hidden");
    expect(root.querySelector("#o-up-row")).toHaveAttribute("hidden");
    expect(text(root.querySelector("#size-h"))).toBe("AWS prices every GB you provision.");
    fireEvent.change(root.querySelector("#used")!, { target: { value: "250" } });
    expect(text(root.querySelector("#o-empty"))).toBe("0 GiB (0%)");
    expect(text(root.querySelector("#o-ecost"))).toBe("$0.00");
    expect(text(root.querySelector("#used-m"))).toBe(diskCalculator.overLine);
    fireEvent.click(within(root.querySelector("[data-sw=type]")!).getByText("gp2"));
    expect(text(root.querySelector("#o-iops"))).toBe("600");
    fireEvent.change(root.querySelector("#size")!, { target: { value: "16385" } });
    expect(text(root.querySelector("#calc-stop"))).toBe(
      "A gp2 volume can be 1 GiB to 16 TiB (16,384 GiB).",
    );
    fireEvent.change(root.querySelector("#size")!, { target: { value: "" } });
    expect(text(root.querySelector("#calc-stop"))).toBe(
      "Enter the disk size as a whole number of GiB.",
    );
  });

  it("shows the chosen disk's IOPS: the Premium SSD tier's own figure", () => {
    const root = render(<DiskPage />).container;
    fireEvent.click(within(root.querySelector("[data-sw=type]")!).getByText("Premium SSD"));
    expect(text(root.querySelector("#o-tier"))).toBe("P15 · 256 GiB");
    expect(text(root.querySelector("#o-iops"))).toBe("1,100");
  });

  it("keeps the outline in order", () => {
    const root = render(<DiskPage />).container;
    const levels = [...root.querySelectorAll("main h1, main h2, main h3, main h4")].map((h) =>
      Number(h.tagName[1]),
    );
    levels.forEach((level, index) => {
      if (index > 0) expect(level).toBeLessThanOrEqual(levels[index - 1]! + 1);
    });
    expect(root.querySelector("#calculator")).toHaveAttribute("aria-labelledby", "calculator-h");
    expect(text(root.querySelector("#calculator-h"))).toBe("Calculator");
  });

  it("names its prices' sources and day under the calculator, and in its sources", () => {
    const root = render(<DiskPage />).container;
    expect(text(root.querySelector("#calculator .calc-src"))).toBe(
      "Prices from the Azure Retail Prices API (opens in a new tab) and the AWS Price List for Amazon EC2 (opens in a new tab), which carries EBS, retrieved 30 October 2026.",
    );
    for (const href of [
      "https://prices.azure.com/api/retail/prices",
      "https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AmazonEC2/current/region_index.json",
    ]) {
      expect(root.querySelector(`.calc-src a[href="${href}"]`)).not.toBeNull();
    }
    expect(text(root.querySelector("#sources h3"))).toBe("List prices, 30 October 2026");
    expect(root.querySelector("#sources details#list-prices")).not.toHaveAttribute("open");
    expect(root.querySelectorAll("#list-prices table.doc-tbl")).toHaveLength(3);
    expect([...root.querySelectorAll("#list-prices .fq-body > h3")].map(text)).toEqual([
      "Azure Premium SSD pricing",
      "Azure Standard SSD pricing",
      "Amazon EBS pricing",
    ]);
  });

  it("links only published Learn articles and glossary terms", () => {
    const live = new Set<string>([
      ...learnArticles.map(articleRoute),
      ...glossaryTerms.map(termRoute),
    ]);
    const copy: CalculatorCopy = diskCalculator;
    const hrefs = copy.frame.flatMap((section) => section.related ?? []).map((link) => link.href);
    hrefs.push(...[...diskCalculator.help.used.matchAll(/\]\((\/[^)]+)\)/g)].map((m) => m[1]!));
    expect(hrefs).toHaveLength(7);
    expect(hrefs.filter((href) => !live.has(href))).toEqual([]);
  });

  it("ends on the site's closing row, which names Zoorik", () => {
    const row = render(<DiskPage />).container.querySelector("main > section#assess")!;
    expect(row.querySelector("p.calc-close")).toBeNull();
    expect(row.querySelector("a.btn-ink")).toHaveAttribute("href", "/assessment");
    expect(text(row.querySelector("#contact p"))).toBe(
      "Thirty minutes with the people who build Zoorik.",
    );
  });
});

describe("the calculator's sheet", () => {
  const css = readFileSync("src/styles/calculators.css", "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
  it("starts every selector at a class only the calculator draws, or at its own section", () => {
    const selectors: string[] = [];
    for (const chunk of css.split("}")) {
      if (!chunk.includes("{")) continue;
      const head = chunk.slice(0, chunk.lastIndexOf("{"));
      const prelude = head.slice(head.lastIndexOf("{") + 1).trim();
      if (!prelude || prelude.startsWith("@")) continue;
      selectors.push(...prelude.split(",").map((part) => part.trim()));
    }
    expect(selectors.length).toBeGreaterThan(50);
    expect(selectors.filter((s) => !/^(\.calc-|#calculator ~ \.doc-body )/.test(s))).toEqual([]);
  });
});
