import { readdirSync, statSync } from "node:fs";
import { join } from "node:path";

import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({ usePathname: () => "/value-lab" }));

import { footerColumns } from "@/content/footer";
import { FooterSection } from "@/features/footer/footer-section";

/**
 * Every line the footer draws leads to a page this app builds, and each of the
 * per-cloud and Works with pages sits at the site's root.
 */

/** Every page.tsx under src/app, as its route: a folder in brackets, `(classic)`, is not part of it. */
function pageRoutes(dir = "src/app", base = ""): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory())
      return pageRoutes(path, name.startsWith("(") ? base : `${base}/${name}`);
    return name === "page.tsx" ? [base === "" ? "/" : base] : [];
  });
}

const text = (el: Element | null) => (el?.textContent ?? "").replace(/\s+/g, " ").trim();

describe("the footer's per-cloud and Works with pages", () => {
  it("lead every line to a page that is built, and put each of the eight at the site's root", () => {
    const built = new Set(pageRoutes());
    const own = footerColumns
      .flatMap((list) => list.links.map((link) => link.href))
      .filter((href) => href.startsWith("/"));
    for (const href of own) expect(built, href).toContain(href);
    /* The product on each cloud, and every Works with line. */
    const eight = [
      ...footerColumns[0]!.links.filter((link) => link.named),
      ...footerColumns.find((list) => list.heading === "Works with")!.links,
    ].map((link) => link.href);
    expect(eight).toHaveLength(8);
    for (const href of eight) {
      expect(built, href).toContain(href);
      expect(href, href).toMatch(/^\/[a-z0-9-]+$/);
    }
  });

  it("put the product on each cloud after the product, and Works with under Products, in the first column", () => {
    const footer = render(<FooterSection />).container;
    const columns = [...footer.querySelectorAll(".foot-col")];
    expect(columns.map((col) => [...col.querySelectorAll(":scope > .foot-h")].map(text))).toEqual([
      ["Products", "Works with"],
      ["Resources"],
      ["Company"],
    ]);
    /* Works with's title follows Marketplaces, the last line of Products. */
    const works = columns[0]!.querySelectorAll(":scope > .foot-h")[1]!;
    expect(text(works.previousElementSibling)).toBe("Marketplaces");
    expect(
      [...columns[0]!.querySelectorAll<HTMLAnchorElement>(":scope > a")].map((a) => [
        text(a),
        a.getAttribute("href"),
      ]),
    ).toEqual([
      ["Zoorik", "/how-zoorik-works"],
      ["Zoorik for AKS", "/aks-cost-optimization"],
      ["Zoorik for EKS", "/eks-cost-optimization"],
      ["Assessment", "/assessment"],
      ["Pricing", "/pricing"],
      ["Marketplaces", "/marketplaces"],
      ["Cluster Autoscaler", "/works-with-cluster-autoscaler"],
      ["Karpenter", "/works-with-karpenter"],
      ["AKS node auto provisioning", "/works-with-aks-node-auto-provisioning"],
      ["KEDA", "/works-with-keda"],
      ["Helm", "/works-with-helm"],
      ["Terraform", "/works-with-terraform"],
    ]);
    /* The product name in each cloud page's line stays out of translation, as in "Zoorik guide". */
    expect(
      [...columns[0]!.querySelectorAll("a > span > span[translate='no']")].map(
        (el) => el.textContent,
      ),
    ).toEqual(["Zoorik", "Zoorik"]);
  });
});
