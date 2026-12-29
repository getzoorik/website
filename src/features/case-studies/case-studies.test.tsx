import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { caseStudiesHub } from "@/content/case-studies";

/* The nav and the footer read the pathname. */
const pathname = vi.hoisted(() => ({ current: "/value-lab" }));
vi.mock("next/navigation", () => ({ usePathname: () => pathname.current }));

import ValueLabRoute, { metadata as hubMeta } from "@/app/(classic)/value-lab/page";

/**
 * Value Lab: the metadata, the hub (what the study saved so far, its card with "Want to be next?" beside it, the
 * closing row), no placeholder, and where the site links the study: in the footer's Resources column, never the
 * header.
 */

const text = (el: Element | null): string => (el?.textContent ?? "").replace(/[\s ]+/g, " ").trim();

const hub = () => {
  pathname.current = "/value-lab";
  return render(<ValueLabRoute />).container;
};

describe("the case studies' metadata", () => {
  it("titles, describes and canonicalises the hub", () => {
    expect(hubMeta.title).toBe("Value Lab");
    expect(hubMeta.description).toBe(
      "Zoorik case studies from our own AKS cluster: what it reduced, with every figure at list prices.",
    );
    expect(hubMeta.alternates).toEqual({ canonical: "/value-lab" });
    expect(hubMeta).not.toHaveProperty("robots");
    expect(hubMeta.openGraph).toMatchObject({
      url: "/value-lab",
      title: "Value Lab | Zoorik",
    });
  });
});

describe("/value-lab", () => {
  it("opens on its name and line, and beside them what the studies saved so far", () => {
    /* Reduced motion: the figure shows at once, with no count from $0.00 (`saved-so-far.test.tsx` counts it). */
    const reduce = vi.spyOn(window, "matchMedia").mockImplementation(
      (query: string) =>
        ({
          matches: query.includes("reduce"),
          media: query,
          addEventListener: vi.fn(),
          removeEventListener: vi.fn(),
          addListener: vi.fn(),
          removeListener: vi.fn(),
        }) as unknown as MediaQueryList,
    );
    const hero = hub().querySelector("main > header.hero.doc-hero#top")!;
    reduce.mockRestore();
    const [words, total] = [...hero.querySelectorAll(".doc-hero-grid > *")];
    expect(text(words!.querySelector("h1"))).toBe("Value Lab");
    expect(text(words!.querySelector(".doc-deck"))).toBe(
      "Zoorik case studies from our own AKS cluster, every figure at list prices.",
    );
    expect(total).toHaveClass("dl", "vl-total");
    expect(total!.querySelector(".vl-tk .vl-sig")).toHaveAttribute("aria-hidden", "true");
    /* The label, then the date pushed to the right edge by its own margin. */
    expect(text(total!.querySelector(".vl-tk"))).toBe("Saved so farAs of 12 Oct 2026");
    expect(text(total!.querySelector(".vl-tk time"))).toBe("As of 12 Oct 2026");
    expect(total!.querySelector(".vl-tk time")).toHaveAttribute("datetime", "2026-10-12");
    expect(text(total!.querySelector(".vl-tn"))).toBe("$213.89 a month");
    expect(text(total!.querySelector(".vl-tl"))).toBe(
      "About $2,567 a year, from the Zoorik study at Azure list prices.",
    );
  });

  it("prints the Zoorik card's bill before less its bill after as the total", () => {
    const [coral] = caseStudiesHub.cards;
    expect(caseStudiesHub.total.amount).toBeCloseTo(coral!.before.value - coral!.after.value, 6);
  });

  it("puts the study and Want to be next? (the design partner program) side by side on the band, rising as they arrive", () => {
    const section = hub().querySelector("main > section#studies.sec.sec-band")!;
    expect(section).toHaveAttribute("aria-label", "Value Lab studies");
    const grids = [...section.querySelectorAll(".wrap > .as-grid")];
    expect(grids).toHaveLength(1);
    const [featured, next] = [...grids[0]!.children];
    expect(grids[0]!.children).toHaveLength(2);
    expect(featured).toHaveClass("as-card", "as-mini", "vl-fc", "rise");
    expect(next).toHaveClass("as-cal", "rise");
    expect(text(featured!.querySelector(".vl-flag"))).toBe("Kubernetes");
    expect(featured!.querySelector("svg.vl-own")).toHaveAttribute("viewBox", "0 0 512 512");
    expect(featured!.querySelectorAll("svg.vl-own rect")).toHaveLength(15);
    expect(text(featured!.querySelector("h2.as-h"))).toBe("Our own AKS cluster");
    expect(text(featured!.querySelector("p"))).toBe(
      "Zoorik reduced its machine cost by 58% in eight days.",
    );
    const bars = featured!.querySelector(".vl-bars")!;
    expect(bars).toHaveAttribute("aria-hidden", "true");
    expect(
      [...bars.querySelectorAll(".vl-col")].map((col) => [
        text(col.querySelector("b")),
        (col.querySelector("i") as HTMLElement).style.getPropertyValue("--h"),
        text(col.querySelector("small")),
      ]),
    ).toEqual([
      ["$368.65", "1", "Before"],
      ["$154.76", "0.420", "With Zoorik"],
    ]);
    expect(text(bars.querySelector(".vl-per"))).toBe("a month");
    const read = featured!.querySelector("a.btn-ink")!;
    expect(read).toHaveAttribute("href", "/coral-value-lab");
    expect(text(read)).toBe("Read the Zoorik Value Lab study");
    expect(text(next!.querySelector("h2.as-h"))).toBe("Want to be next?");
    expect(text(next!.querySelector("p"))).toBe(
      "Design partners run Zoorik free on non-production clusters. If you agree, your results become a case study.",
    );
    const go = next!.querySelector("a.cta-go")!;
    expect(go).toHaveAttribute("href", "/design-partners");
    expect(text(go)).toBe("Become a design partner");
  });

  it("lists no client study until the first one exists, and ends on the closing row for Zoorik", () => {
    const container = hub();
    expect([...container.querySelectorAll("main > section")].map((s) => s.id)).toEqual([
      "studies",
      "assess",
    ]);
    const row = container.querySelector("main > section#assess:last-child")!;
    expect(row.querySelector("a.btn-ink")).toHaveAttribute("href", "/assessment");
    expect(text(row.querySelector("#contact p"))).toBe(
      "Thirty minutes with the people who build Zoorik.",
    );
  });
});

describe("the hub's place in the site", () => {
  it.each([["the hub", hub]])(
    "%s ships no placeholder; the footer's Resources column links the study after Research papers, never the header",
    (_, page) => {
      const container = page();
      expect(container.innerHTML).not.toMatch(/\[OWNER|ph-chip|To come/);
      /* Outside the page itself, only the footer leads to the studies, and nothing to the hub. */
      const outside = [
        ...container.querySelectorAll("a[href='/value-lab'], a[href='/coral-value-lab']"),
      ].filter((a) => !a.closest("main"));
      expect(outside.map((a) => [text(a), a.getAttribute("href")])).toEqual([
        ["Zoorik Value Lab", "/coral-value-lab"],
      ]);
      for (const link of outside) expect(link.closest("footer")).not.toBeNull();
      expect(text(outside[0]!.previousElementSibling)).toBe("Research papers");
      expect(container.querySelector(".nav [aria-current], .nav .is-cur")).toBeNull();
    },
  );
});
