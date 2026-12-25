import { render } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import { describe, expect, it, vi } from "vitest";

import AzureManagedDiskCostOptimization, {
  metadata as azureManagedDiskCostOptimizationMeta,
} from "@/app/(classic)/azure-managed-disk-cost-optimization/page";
import EbsCostOptimization, {
  metadata as ebsCostOptimizationMeta,
} from "@/app/(classic)/ebs-cost-optimization/page";
import { amoebaDocs, keepsHash, navState, routes } from "@/config/site";
import { amoebaGuideSectionIds } from "@/content/amoeba-guide";
import {
  azureManagedDiskCostOptimizationPage,
  cloudPages,
  ebsCostOptimizationPage,
  type CloudPageContent,
} from "@/content/cloud-pages";
import { howItWorksSteps } from "@/content/how-it-works";
import { findTerm, glossarySlugOf } from "@/content/learn/glossary";
import { findArticle, learnSlugOf } from "@/content/learn/published";

/**
 * Amoeba's two per-cloud pages, `/azure-managed-disk-cost-optimization` and `/ebs-cost-optimization`: one template, two
 * contents. What is checked is what each page holds as a whole: the title and description, the hero, every section in
 * the template's order under its anchor, the cards, the setup table, the questions, Read more and the closing row; that
 * every link lands; and that nothing on the page is a figure or a price.
 */
let pathname = "/";
vi.mock("next/navigation", () => ({ usePathname: () => pathname }));

const text = (el: Element | null): string => (el?.textContent ?? "").replace(/\s+/g, " ").trim();

/** What `richText` prints for the drafts' markup: code bare, a link's words, straight quotes curled. */
const plain = (source: string): string =>
  source
    .replace(/`([^`]*)`/g, "$1")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\*\*([^*]*)\*\*/g, "$1")
    .replace(/"([^"]*)"/g, "“$1”")
    .replace(/'/g, "’");

interface Case {
  readonly Page: () => React.JSX.Element;
  readonly metadata: Metadata;
  readonly content: CloudPageContent;
  /** The page's facts, word for word. */
  readonly title: string;
  readonly description: string;
  readonly eyebrow: string;
  readonly chips: readonly string[];
  /** Every h2 in order, with the anchor of the section that holds it. */
  readonly h2s: readonly (readonly [string, string])[];
  readonly cards: readonly string[];
  readonly setupRows: number;
  /** Each question's id and its words. */
  readonly questions: readonly (readonly [string, string])[];
  readonly readMore: readonly string[];
}

const cases: readonly (readonly [string, Case])[] = [
  [
    "/azure-managed-disk-cost-optimization",
    {
      Page: AzureManagedDiskCostOptimization,
      metadata: azureManagedDiskCostOptimizationMeta,
      content: azureManagedDiskCostOptimizationPage,
      title: "Azure managed disk cost optimization",
      description:
        "Amoeba reduces Azure managed disk costs on Windows and Linux VMs. It moves data disks onto one btrfs pool, then rightsizes it without any downtime.",
      eyebrow: "Amoeba for Azure",
      chips: ["Azure", "Windows", "Linux"],
      h2s: [
        ["about", "How Amoeba reduces Azure disk costs"],
        ["how", "How it works"],
        ["setup", "What onboarding sets up"],
        ["needs", "What your VMs need"],
        ["questions", "Questions"],
        ["read-amoeba", "Amoeba docs and guides"],
      ],
      cards: ["Onboard a Windows or Linux VM", "Move onto one pool", "Rightsize the pool"],
      setupRows: 5,
      questions: [
        ["which-azure-disks-does-amoeba-work-on", "Which Azure disks does Amoeba work on?"],
        ["which-disk-type-does-the-pool-use", "Which disk type does the pool use?"],
        ["is-there-any-downtime", "Is there any downtime?"],
        ["do-shrinks-wait-for-me", "Do shrinks wait for me?"],
        ["do-i-pay-for-both-sets-of", "Do I pay for both sets of disks during the move?"],
        ["how-is-the-saving-worked-out", "How is the saving worked out?"],
      ],
      readMore: [
        "/amoeba-guide",
        "/amoeba-faq",
        "/learn/azure-disk-reservations",
        "/learn/shrink-azure-managed-disk",
        "/ebs-and-azure-disk-pricing",
      ],
    },
  ],
  [
    "/ebs-cost-optimization",
    {
      Page: EbsCostOptimization,
      metadata: ebsCostOptimizationMeta,
      content: ebsCostOptimizationPage,
      title: "EBS cost optimization",
      description:
        "Amoeba reduces Amazon EBS costs on Windows and Linux EC2 instances. It moves data volumes onto one gp3 pool, then rightsizes it without any downtime.",
      eyebrow: "Amoeba for AWS",
      chips: ["AWS", "Windows", "Linux"],
      h2s: [
        ["about", "How Amoeba reduces EBS costs"],
        ["how", "How it works"],
        ["setup", "What onboarding sets up"],
        ["needs", "What your instances need"],
        ["questions", "Questions"],
        ["read-amoeba", "Amoeba docs and guides"],
      ],
      cards: ["Onboard a Windows or Linux VM", "Move onto one pool", "Rightsize the pool"],
      setupRows: 4,
      questions: [
        ["which-ebs-volumes-does-amoeba-work-on", "Which EBS volumes does Amoeba work on?"],
        ["which-volume-type-does-the-pool-use", "Which volume type does the pool use?"],
        ["is-there-any-downtime", "Is there any downtime?"],
        ["do-shrinks-wait-for-me", "Do shrinks wait for me?"],
        ["do-i-pay-for-both-sets-of", "Do I pay for both sets of volumes during the move?"],
        ["how-is-the-saving-worked-out", "How is the saving worked out?"],
      ],
      readMore: [
        "/amoeba-guide",
        "/amoeba-faq",
        "/learn/check-ebs-volume-usage",
        "/learn/glossary/ebs-gp3",
        "/ebs-and-azure-disk-pricing",
      ],
    },
  ],
];

function renderPage(path: string, { Page }: Case): HTMLElement {
  pathname = path;
  return render(<Page />).container;
}

describe("the per-cloud pages", () => {
  it("are the two the footer names, in its order, each dated the day it last changed", () => {
    expect(cloudPages.map((page) => page.path)).toEqual([
      routes.azureManagedDiskCostOptimization,
      routes.ebsCostOptimization,
    ]);
    expect(cloudPages.map((page) => page.lastUpdated)).toEqual(Array(2).fill("3 November 2026"));
    /* Product pages, not documents: the header marks nothing, and an in-page link leaves the address clean, as on
       /amoeba. */
    for (const page of cloudPages) {
      expect(navState(page.path), page.path).toEqual({});
      expect(keepsHash(page.path), page.path).toBe(false);
    }
  });

  it("link the Amoeba guide inline (What your VMs need), so that link holds only while the guide is published", () => {
    /* Read more's guide and FAQ tiles are /amoeba's, behind this flag; the inline link has no flag of its own. */
    expect(amoebaDocs).toBe(true);
  });

  it("start every rule of their sheet at the page's own hero, so a visited page's sheet touches no other page", () => {
    const css = readFileSync(
      join(process.cwd(), "src", "styles", "cloud-page.css"),
      "utf8",
    ).replace(/\/\*[\s\S]*?\*\//g, "");
    const selectors = css
      .split("}")
      .filter((chunk) => chunk.includes("{"))
      .map((chunk) => chunk.slice(0, chunk.lastIndexOf("{")))
      .map((head) => head.slice(head.lastIndexOf("{") + 1).trim())
      .filter((prelude) => prelude !== "" && !prelude.startsWith("@"))
      .flatMap((prelude) => prelude.split(",").map((selector) => selector.trim()));
    expect(selectors.length).toBeGreaterThan(0);
    expect(selectors.filter((selector) => !selector.startsWith(".cl-hero "))).toEqual([]);
  });
});

describe.each(cases)("%s", (path, c) => {
  const { content } = c;

  it("is titled, described and canonicalised as written", () => {
    expect(content.path).toBe(path);
    expect(c.metadata.title).toBe(c.title);
    expect(`${c.title} | Zoorik`.length).toBeLessThanOrEqual(60);
    expect(c.metadata.description).toBe(c.description);
    expect(c.description.length).toBeLessThanOrEqual(160);
    expect(c.metadata.alternates).toEqual({ canonical: path });
    expect(c.metadata.openGraph).toMatchObject({
      url: path,
      title: `${c.title} | Zoorik`,
      description: c.description,
    });
  });

  it("leads with the eyebrow, the search phrase, one line, Estimate your saving and the Runs on chips", () => {
    const page = renderPage(path, c);
    const hero = page.querySelector("main > header")!;
    expect(hero).toHaveClass("hero", "pp-hero", "cl-hero");
    expect(hero.id).toBe("top");
    expect(page.querySelectorAll("h1")).toHaveLength(1);
    const [eyebrow, h1, line] = [...hero.querySelectorAll(".hero-in > *")];
    expect(eyebrow).toHaveClass("hero-ey");
    expect(text(eyebrow!)).toBe(c.eyebrow);
    expect(eyebrow!.querySelector('span[translate="no"]')).toHaveTextContent("Amoeba");
    expect(h1!.tagName).toBe("H1");
    expect(text(h1!)).toBe(c.title);
    expect(line).toHaveClass("hero-sub");
    expect(text(line!)).toBe(plain(content.hero.line));
    /* One button, same tab, to the assessment. */
    expect(
      [...hero.querySelectorAll("a")].map((a) => [text(a), a.getAttribute("href"), a.target]),
    ).toEqual([["Estimate your saving", "/assessment", ""]]);
    expect(text(hero.querySelector(".hero-chips .chips-l"))).toBe("Runs on");
    expect([...hero.querySelectorAll(".hero-chips .chip")].map(text)).toEqual(c.chips);
    /* The product hero's ground, all decorative: the glow, the turning mark and the racks photo. No film. */
    expect(hero.querySelector(":scope > .zk-glow")).toHaveAttribute("aria-hidden", "true");
    expect(hero.querySelector(":scope > svg.zk-art")).toHaveAttribute("aria-hidden", "true");
    expect(hero.querySelector(":scope > img.hero-photo")).toHaveAttribute("aria-hidden", "true");
    expect(hero.querySelector("video, .hx-mkt, .hero-film, .pp-min")).toBeNull();
  });

  it("runs in the template's order, How it works the one band, with every h2 under its anchor", () => {
    const main = renderPage(path, c).querySelector("main")!;
    /* The mock's <main> has no class. */
    expect(main.className).toBe("");
    const order = [...main.children].map((el) =>
      el.matches("div.sec.doc-body")
        ? `[${[...el.querySelectorAll(".fq-sec")].map((section) => section.id).join(" ")}]`
        : el.id,
    );
    /* A guides' frame as the ids of its sections, in brackets. */
    expect(order).toEqual([
      "top",
      "about",
      "how",
      "[setup needs questions]",
      "read-amoeba",
      "assess",
    ]);
    expect([...main.querySelectorAll(".sec-band")].map((el) => el.id)).toEqual(["how"]);
    expect(
      [...main.querySelectorAll("h2")].map((h2) => [
        h2.closest("section[id], header[id]")!.id,
        text(h2),
      ]),
    ).toEqual(c.h2s);
    /* No heading level is skipped. */
    const levels = [...main.querySelectorAll("h1, h2, h3, h4")].map((h) => Number(h.tagName[1]));
    levels.forEach((level, index) => {
      if (index > 0) expect(level - levels[index - 1]!).toBeLessThanOrEqual(1);
    });
    /* What it does, its paragraphs all in view. */
    expect([...main.querySelectorAll("#about .pp-prose > p")].map(text)).toEqual(
      content.about.paragraphs.map(plain),
    );
  });

  it("names its cards, each with one line and no figure, mark or key", () => {
    const how = renderPage(path, c).querySelector("#how")!;
    const cards = [...how.querySelectorAll(".steps > .stepc")];
    expect(cards.map((card) => text(card.querySelector("h3")))).toEqual(c.cards);
    expect(cards.map((card) => text(card.querySelector(".stepn")))).toEqual(["01", "02", "03"]);
    expect(cards.map((card) => text(card.querySelector(".step-l")))).toEqual(
      content.how.steps.map((step) => plain(step.line)),
    );
    expect(how.querySelector(".hw-lead, .hw-key, .hw-leg, .hw-num, .sr-only")).toBeNull();
    /* 01 and 02 have /amoeba's names, and 02 its note; 03 is these pages' own. */
    expect(c.cards.slice(0, 2)).toEqual(howItWorksSteps.slice(0, 2).map((step) => step.title));
    expect(cards.map((card) => text(card.querySelector(".step-note")))).toEqual([
      "",
      "Services restart at the switch",
      "",
    ]);
  });

  it("draws what onboarding sets up as the docs table, stacked on a phone, then what to know", () => {
    const setup = renderPage(path, c).querySelector("section.fq-sec#setup")!;
    expect(setup).toHaveAttribute("aria-labelledby", "setup-h");
    const table = setup.querySelector(".fq-sec-b.doc-prose > table.doc-tbl.nw-tbl")!;
    expect(table).not.toBeNull();
    expect(
      [...table.querySelectorAll("col")].map((col) => (col as HTMLElement).style.width),
    ).toEqual(["36%", "64%"]);
    expect([...table.querySelectorAll("thead th")].map(text)).toEqual(["What", "What it is for"]);
    const rows = [...table.querySelectorAll("tbody tr")];
    expect(rows).toHaveLength(c.setupRows);
    expect(rows.map((row) => [...row.querySelectorAll("td")].map(text))).toEqual(
      content.setup.table.rows.map((cells) => cells.map(plain)),
    );
    for (const row of rows) {
      expect([...row.querySelectorAll("td")].map((td) => td.getAttribute("data-label"))).toEqual([
        "What",
        "What it is for",
      ]);
    }
    expect([...setup.querySelectorAll(".fq-sec-b > ul > li")].map(text)).toEqual(
      content.setup.notes.map(plain),
    );
  });

  it("asks its questions in rows: closed, with no number column", () => {
    const section = renderPage(path, c).querySelector("section.fq-sec.pr-faq#questions")!;
    expect(section.querySelector(":scope > .fq-sec-b")).not.toHaveClass("doc-prose");
    const rows = [...section.querySelectorAll(".fq-list > details.fq")];
    expect(rows.map((row) => [row.id, text(row.querySelector("summary > h3"))])).toEqual(
      c.questions,
    );
    expect(rows.map((row) => text(row.querySelector(".fq-body.doc-prose > p")))).toEqual(
      content.questions.rows.map((row) => plain(row.answer)),
    );
    for (const row of rows) {
      expect(row).not.toHaveAttribute("open");
      expect(row.querySelector(".fq-n")).toBeNull();
      expect(row.querySelector("summary > svg.fq-chev")).toHaveAttribute("aria-hidden", "true");
    }
  });

  it("says what the VMs need, then where the full list is", () => {
    const { needs } = content;
    const section = renderPage(path, c).querySelector("section.fq-sec#needs")!;
    expect([...section.querySelectorAll(".fq-sec-b > ul > li")].map(text)).toEqual(
      needs.items.map(plain),
    );
    expect(text(section.querySelector(".fq-sec-b > p"))).toBe(plain(needs.after));
    expect(section.querySelector(".fq-sec-b > p > a")).toHaveAttribute(
      "href",
      `${routes.amoebaGuide}#before-you-start`,
    );
  });

  it("ends on Read more and the closing row, for its product alone", () => {
    const page = renderPage(path, c);
    const read = page.querySelector("section#read-amoeba")!;
    expect([...read.querySelectorAll("a.dt-a")].map((a) => a.getAttribute("href"))).toEqual(
      c.readMore,
    );
    expect(read.querySelector("a.alink")).toHaveTextContent("All docs");
    expect(read.querySelector("a.alink")).toHaveAttribute("href", "/amoeba-guide");
    const assess = page.querySelector("section#assess")!;
    expect(assess.querySelector("a.btn-ink")).toHaveAttribute("href", "/assessment");
    expect(text(assess.querySelector(".as-cal p"))).toBe(
      "Thirty minutes with the people who build Amoeba.",
    );
  });

  it("links only pages and anchors that exist", () => {
    const main = renderPage(path, c).querySelector("main")!;
    const live = new Set<string>(Object.values(routes));
    const anchors: Record<string, readonly string[]> = {
      [routes.amoebaGuide]: amoebaGuideSectionIds,
      [routes.docs]: ["coral", "amoeba"],
    };
    const own = [...main.querySelectorAll("a[href^='/']")].map((a) => a.getAttribute("href")!);
    expect(own.length).toBeGreaterThan(0);
    for (const href of own) {
      const [address, hash] = href.split("#") as [string, string | undefined];
      const where = address.split("?")[0]!;
      const article = learnSlugOf(where);
      const term = glossarySlugOf(where);
      if (article) expect(findArticle(article), href).toBeDefined();
      else if (term) expect(findTerm(term), href).toBeDefined();
      else expect(live.has(where), href).toBe(true);
      if (hash) expect(anchors[where], href).toContain(hash);
    }
  });

  it("prints no figure and no price, and keeps the site's words", () => {
    const main = renderPage(path, c).querySelector("main")!;
    /* The cards' numerals are their order, hidden from a screen reader. */
    for (const numeral of main.querySelectorAll(".stepn")) numeral.remove();
    const all = text(main);
    /* The only digits are in names: EC2, gp3 and Premium SSD v2, and the safety snapshots' 7 days, which /security and
       the terms print. */
    for (const token of all.replace(/\b7 days\b/g, "days").match(/\S*\d\S*/g) ?? []) {
      expect(token.replace(/[,.:;)]+$/, "")).toMatch(/^(EC2|gp3|v2)$/);
    }
    expect(all).not.toMatch(/[$€£₹%]|\b(USD|EUR|INR)\b/);
    /* The retired names spelled in halves, so this file does not itself contain what it forbids. */
    const retired = [
      ["storage", "tax"],
      ["s", "tx"],
      ["ex", "cel"],
    ].map(([head, tail]) => head! + tail!);
    expect(all).not.toMatch(
      new RegExp(`\\b(${[...retired, "bill", "cut", "lower", "online"].join("|")})\\b`, "i"),
    );
  });
});
