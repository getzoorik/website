import { render } from "@testing-library/react";
import type { Metadata } from "next";
import { describe, expect, it, vi } from "vitest";

import { routes } from "@/config/site";
import { pageCards } from "@/config/social";
import { pageStructuredData } from "@/config/structured-data";
import {
  alternativesCopy,
  alternativesPages,
  versusPages,
  versusRoute,
  type AlternativesPage,
} from "@/content/learn-compare";
import { alternativesFacts, marketActs, marketGroups, versusFacts } from "@/content/learn-market";
import { products } from "@/content/products";

/* The nav and the footer read the pathname. */
const pathname = vi.hoisted(() => ({
  current: "/cloud-cost-optimization-library/coral-alternatives",
}));
vi.mock("next/navigation", async (original) => ({
  ...(await original<typeof import("next/navigation")>()),
  usePathname: () => pathname.current,
}));

import * as coralRoute from "@/app/(classic)/cloud-cost-optimization-library/coral-alternatives/page";
import * as amoebaRoute from "@/app/(classic)/cloud-cost-optimization-library/amoeba-alternatives/page";

import { marketTool } from "./market-rows";

/**
 * The two alternatives pages: the hero with the checked day, four questions, then the options, our
 * product first, every tool from the market data in the page's order, linked to its own page, and the one live versus
 * page per product against a listed tool linked from its tool; then the page's own sections and questions, in the
 * Learn frame (2 Nov 2026). Names are read from the data, never typed here.
 */

const text = (el: Element | null): string => (el?.textContent ?? "").replace(/[\s ]+/g, " ").trim();

const modules: Readonly<
  Record<string, { readonly metadata: Metadata; readonly default: () => React.JSX.Element }>
> = {
  [routes.compareCoralAlternatives]: coralRoute,
  [routes.compareAmoebaAlternatives]: amoebaRoute,
};

describe("the alternatives pages", () => {
  it("are one per product, Coral first", () => {
    expect(alternativesPages.map((entry) => [entry.route, entry.product])).toEqual([
      ["/cloud-cost-optimization-library/coral-alternatives", "coral"],
      ["/cloud-cost-optimization-library/amoeba-alternatives", "amoeba"],
    ]);
    expect(alternativesFacts.map((facts) => facts.product)).toEqual(["coral", "amoeba"]);
  });
});

describe.each(alternativesPages.map((entry) => [entry.route, entry] as const))(
  "%s",
  (route, entry: AlternativesPage) => {
    const routeModule = modules[route]!;
    const facts = alternativesFacts.find((f) => f.product === entry.product)!;
    const ours = products[entry.product].name;
    const page = (): HTMLElement => {
      pathname.current = route;
      return render(<routeModule.default />).container;
    };

    it("is titled, described and canonicalised as its mock, with its own card", () => {
      expect(routeModule.metadata.title).toBe(entry.meta.title);
      expect(routeModule.metadata.description).toBe(entry.meta.description);
      expect(routeModule.metadata.alternates).toEqual({ canonical: route });
      expect(routeModule.metadata.openGraph).toMatchObject({
        url: route,
        title: `${entry.meta.title} | Zoorik`,
        /* the product's comparison card, the same as its versus page's */
        images: [pageCards[route]],
      });
      expect(routeModule.metadata.openGraph).toMatchObject({
        images: [
          {
            url: `/og/pages/${entry.product === "coral" ? "kubernetes-cost-tools" : "block-storage-tools"}.png`,
          },
        ],
      });
    });

    it("draws the hero, the structured data, then the two sections and the closing row", () => {
      const root = page();
      expect(text(root.querySelector(".vp-kick"))).toBe("Alternatives · checked 19 October 2026");
      expect(text(root.querySelector("h1"))).toBe(entry.h1);
      /* The deck is the page's own where it has one; the description carries the searches (1 Nov 2026). */
      expect(text(root.querySelector(".doc-deck"))).toBe(entry.deck ?? entry.meta.description);
      const blocks = root.querySelectorAll('script[type="application/ld+json"]');
      expect(blocks).toHaveLength(1);
      expect(JSON.parse(blocks[0]!.textContent!)).toEqual(
        JSON.parse(JSON.stringify(pageStructuredData(route))),
      );
      expect([...root.querySelectorAll("main > section")].map((s) => s.id)).toEqual([
        "choose",
        "options",
        "assess",
      ]);
      /* Each section under the page's own name where it has one. */
      expect(
        ["choose", "options"].map((id) => text(root.querySelector(`section#${id} h2`))),
      ).toEqual([
        entry.titles?.choose ?? alternativesCopy.choose.title,
        entry.titles?.options ?? alternativesCopy.options.title,
      ]);
    });

    it("asks the four questions, numbered", () => {
      const root = page();
      const cards = [...root.querySelectorAll(".ap-q > article")];
      expect(facts.questions).toHaveLength(4);
      expect(
        cards.map((card) => [
          text(card.querySelector(".ap-n")),
          text(card.querySelector("h3")),
          text(card.querySelector("p")),
        ]),
      ).toEqual(facts.questions.map((q, i) => [String(i + 1), q.q, q.a]));
    });

    it("lists our product first, then every tool in the page's order, each from the market data", () => {
      const root = page();
      const rows = [...root.querySelectorAll(".mk-list > li.mk-row")];
      expect(rows).toHaveLength(facts.tools.length + 1);
      const [mine, ...theirs] = rows;
      const group = marketGroups.find((g) => g.ours?.product === entry.product)!;
      expect(mine).toHaveClass("mk-ours");
      expect(mine!.querySelector("a.mk-l")).toHaveAttribute("href", `/${entry.product}`);
      expect(mine!.querySelector("a.mk-l")).not.toHaveAttribute("target");
      expect(text(mine!.querySelector("a.mk-l"))).toBe(group.ours!.name);
      expect(text(mine!.querySelector(".mk-w"))).toBe(group.ours!.line);
      theirs.forEach((row, index) => {
        const tool = marketTool(facts.tools[index]!);
        const link = row.querySelector("a.mk-l")!;
        expect(text(link)).toBe(`${tool.name} (opens in a new tab)`);
        expect(link).toHaveAttribute("href", tool.url);
        expect(link).toHaveAttribute("target", "_blank");
        expect(link).toHaveAttribute("rel", "noopener noreferrer");
        expect(text(row.querySelector(".mk-n small"))).toBe(tool.company);
        expect(text(row.querySelector(".mk-w"))).toBe(tool.line);
        expect(text(row.querySelector(".mk-acts"))).toBe(marketActs[tool.acts].label);
        expect(row.querySelector(".mk-acts")).toHaveClass(`mk-${marketActs[tool.acts].key}`);
        expect([...row.querySelectorAll(".mk-cl")].map(text)).toEqual(tool.clouds);
      });
      expect(root.querySelectorAll("main img")).toHaveLength(0);
    });

    it("links a tool to its versus page only where that page is live", () => {
      const root = page();
      /* The live versus pages against a tool this page lists: not the clouds' own tools, which it does not list. */
      const listed = alternativesFacts.find((f) => f.product === entry.product)!.tools;
      const live = versusPages.filter(
        (v) =>
          v.product === entry.product &&
          listed.includes(versusFacts.find((f) => f.slug === v.slug)!.tool),
      );
      expect(live).toHaveLength(1);
      const links = [...root.querySelectorAll("a.ap-vs")];
      expect(links.map((a) => a.getAttribute("href"))).toEqual(live.map(versusRoute));
      for (const [index, a] of links.entries()) {
        expect(text(a)).toBe(`Compare with ${ours}`);
        const compared = versusFacts.find((f) => f.slug === live[index]!.slug)!.tool;
        expect(text(a.closest("li")!.querySelector("a.mk-l"))).toBe(
          `${compared} (opens in a new tab)`,
        );
      }
    });

    it("ends the list on the note: where the facts come from, the checked day and the address", () => {
      const root = page();
      const note = root.querySelector(".mk-note")!;
      expect(text(note)).toBe(
        "Names, owners and descriptions come from each company’s own pages, checked 19 October 2026. Names are their owners’ trademarks. Something changed? Write to founders@zoorik.com.",
      );
      expect(note.querySelector("a")).toHaveAttribute("href", "mailto:founders@zoorik.com");
    });

    it("sets its own sections, then its questions, in the Learn frame after the options", () => {
      const root = page();
      const frame = root.querySelector("main > div.sec.doc-body")!;
      expect(frame.previousElementSibling).toHaveAttribute("id", "options");
      expect(
        [...frame.querySelectorAll("nav.fq-chips a")].map((a) => [a.getAttribute("href"), text(a)]),
      ).toEqual([
        ...(entry.sections ?? []).map((section) => [`#${section.id}`, section.title]),
        ...(entry.questions ? [["#questions", entry.questions.title]] : []),
      ]);
      for (const section of entry.sections ?? [])
        expect(text(frame.querySelector(`section.fq-sec#${section.id} h2`))).toBe(section.title);
      const rows = [...frame.querySelectorAll("section.fq-sec#questions .fq-list > details.fq")];
      expect(rows.map((row) => text(row.querySelector("summary > h3")))).toEqual(
        (entry.questions?.rows ?? []).map((row) => row.question),
      );
    });
  },
);
