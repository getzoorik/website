import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";

import { describe, expect, it, vi } from "vitest";

import { amoebaDocs, comparePath, glossaryPath, learnPath, routes, site } from "@/config/site";
import { glossaryPage, glossaryTerms } from "@/content/learn/glossary";
import { articleRoute, learnArticles } from "@/content/learn/published";
import { versusPages, versusRoute } from "@/content/learn-compare";
import { designPages } from "@/design/pages";
import { isoDay } from "@/lib/content-date";

import sitemap from "./sitemap";

/** Every page.tsx under src/app, by its route (a dynamic one with its bracketed segment) and its file. A group's
 *  folder, "(classic)", is no part of the address. */
function pageRoutes(dir = "src/app", base = ""): (readonly [route: string, file: string])[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory())
      return pageRoutes(path, name.startsWith("(") ? base : `${base}/${name}`);
    return name === "page.tsx" ? [[base || "/", path] as const] : [];
  });
}

/** Every source module a file loads, following its "@/…" and "./…" imports. */
function importGraph(file: string, seen = new Set<string>()): Set<string> {
  if (seen.has(file)) return seen;
  seen.add(file);
  for (const [, spec] of readFileSync(file, "utf8").matchAll(/^import [^;]*? from "([^"]+)";/gm)) {
    const base = spec!.startsWith("@/")
      ? join("src", spec!.slice(2))
      : spec!.startsWith(".")
        ? join(dirname(file), spec!)
        : null;
    const found = base && [".ts", ".tsx"].map((ext) => base + ext).find(existsSync);
    if (found) importGraph(found, seen);
  }
  return seen;
}

describe("sitemap.xml", () => {
  it("lists the home page, the pages of the design, then every page of the first design, absolute, and nothing else", () => {
    expect(sitemap().map((entry) => entry.url)).toEqual([
      `${site.url}/`,
      ...Object.keys(designPages).map((path) => `${site.url}${path}`),
      /* Every article in the Learn index, A–Z by slug, each at its own address. */
      ...learnArticles.map((article) => `${site.url}${articleRoute(article)}`),
      `${site.url}/learn/glossary`,
      /* Every term in the glossary index, A–Z by slug. */
      ...glossaryTerms.map((term) => `${site.url}${glossaryPath(term.slug)}`),
      `${site.url}/azure-cost-optimization`,
      `${site.url}/aws-cost-optimization`,
      `${site.url}/docs/install-coral-with-helm`,
      `${site.url}/docs/install-coral-with-terraform`,
      `${site.url}/docs/contributing`,
      `${site.url}/cloud-cost-optimization-library/coral-alternatives`,
      `${site.url}/cloud-cost-optimization-library/amoeba-alternatives`,
      /* The live versus pages, read from their data: no test spells a competitor's name. */
      ...versusPages.map((page) => `${site.url}${versusRoute(page)}`),
      `${site.url}/value-lab`,
      `${site.url}/amoeba`,
      `${site.url}/azure-managed-disk-cost-optimization`,
      `${site.url}/ebs-cost-optimization`,
      /* Amoeba's troubleshooting is held with its guide and FAQ. */
      ...(amoebaDocs
        ? [
            `${site.url}/amoeba-guide`,
            `${site.url}/amoeba-faq`,
            `${site.url}/amoeba-troubleshooting`,
          ]
        : []),
      `${site.url}/amoeba-value-lab`,
      `${site.url}/ebs-and-azure-disk-pricing`,
      `${site.url}/status`,
    ]);
  });

  it("dates each page by the day it prints, and prints no frequency or priority", () => {
    const dates = Object.fromEntries(
      sitemap().map((entry) => [new URL(entry.url).pathname, entry.lastModified]),
    );
    expect(dates).toEqual({
      /* The home page and the pages of the design changed together; the two legal pages keep the day of their words. */
      "/": "2026-12-25",
      ...Object.fromEntries(Object.keys(designPages).map((path) => [path, "2026-12-25"])),
      "/privacy": "2026-11-06",
      "/terms": "2026-11-02",
      /* A page that prints no day: the day its content last changed. */
      "/amoeba": "2026-12-26",
      "/azure-cost-optimization": "2026-11-03",
      "/aws-cost-optimization": "2026-11-03",
      "/azure-managed-disk-cost-optimization": "2026-11-03",
      "/ebs-cost-optimization": "2026-11-03",
      /* The Amoeba guide prints "Updated 3 November 2026", its FAQ "Updated 8 November 2026". */
      ...(amoebaDocs
        ? {
            "/amoeba-guide": "2026-11-03",
            "/amoeba-faq": "2026-11-08",
            "/amoeba-troubleshooting": "2026-11-03",
          }
        : {}),
      /* The install guides and Contributing print "Updated 3 November 2026". */
      "/docs/install-coral-with-helm": "2026-11-03",
      "/docs/install-coral-with-terraform": "2026-11-03",
      "/docs/contributing": "2026-11-03",
      /* Each article: the day it last changed. */
      ...Object.fromEntries(
        learnArticles.map((article) => [articleRoute(article), article.updated]),
      ),
      /* The glossary's hub: its own day or its newest term's, whichever is later. Each term: the day it last
         changed. */
      "/learn/glossary": glossaryTerms.reduce(
        (day, term) => (term.updated > day ? term.updated : day),
        isoDay(glossaryPage.updated),
      ),
      ...Object.fromEntries(glossaryTerms.map((term) => [glossaryPath(term.slug), term.updated])),
      /* The comparison pages: the day their content last changed. */
      "/cloud-cost-optimization-library/coral-alternatives": "2026-11-03",
      "/cloud-cost-optimization-library/amoeba-alternatives": "2026-11-03",
      ...Object.fromEntries(versusPages.map((page) => [versusRoute(page), "2026-11-03"])),
      "/ebs-and-azure-disk-pricing": "2026-11-03",
      "/value-lab": "2026-11-03",
      "/amoeba-value-lab": "2026-11-03",
      /* /status prints "Updated 6 November 2026". */
      "/status": "2026-11-06",
    });
    for (const entry of sitemap()) {
      expect(Object.keys(entry).filter((key) => key !== "lastModified")).toEqual(["url"]);
    }
  });

  it("dates every page it lists, and none in the future", () => {
    /* The page's own printed date, or its content file's `lastUpdated`: a page
       without one is never told to recrawl. */
    const entries = sitemap();
    expect(entries.length).toBeGreaterThan(200);
    /* The latest calendar day anywhere on Earth (UTC+14), so a date set to today in any time zone is not "the
       future". */
    const latestToday = new Date(Date.now() + 14 * 3_600_000).toISOString().slice(0, 10);
    for (const entry of entries) {
      expect(entry.lastModified, entry.url).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(String(entry.lastModified) <= latestToday, entry.url).toBe(true);
    }
  });

  it("never dates a page by the build: the same dates on any day, none of them that day", () => {
    const at = (day: string) => {
      vi.useFakeTimers({ now: new Date(`${day}T09:30:00Z`) });
      try {
        return sitemap();
      } finally {
        vi.useRealTimers();
      }
    };
    const one = at("2031-03-04");
    expect(at("2029-11-20")).toEqual(one);
    for (const entry of one) expect(entry.lastModified, entry.url).not.toBe("2031-03-04");
    expect(readFileSync("src/app/sitemap.ts", "utf8")).not.toMatch(/new Date|Date\.now/);
  });

  it("covers every page that is not noindex, and none that is held", () => {
    const listed = sitemap().map((entry) => new URL(entry.url).pathname);
    /* A held page answers 404 (`amoebaDocs`). */
    const held: string[] = amoebaDocs
      ? []
      : [routes.amoebaGuide, routes.amoebaFaq, routes.amoebaTroubleshooting];
    /* A dynamic route stands for the pages it prerenders: /cloud-cost-optimization-library/[slug] for the live versus
       pages, /learn/[slug] for every article in the Learn index but the one at the root (a page of its own),
       /learn/glossary/[slug] for every term in the glossary index. */
    const pages = (route: string) =>
      route === `${comparePath}/[slug]`
        ? versusPages.map(versusRoute)
        : route === `${routes.learn}/[slug]`
          ? learnArticles
              .filter((article) => article.route === undefined)
              .map((article) => learnPath(article.slug))
          : route === `${routes.learnGlossary}/[slug]`
            ? glossaryTerms.map((term) => glossaryPath(term.slug))
            : [route];
    for (const [folder, file] of pageRoutes()) {
      const noindex = /robots:\s*\{\s*index:\s*false/.test(readFileSync(file, "utf8"));
      for (const route of pages(folder)) {
        if (held.includes(route)) expect(listed, route).not.toContain(route);
        else expect(listed.includes(route) || noindex, route).toBe(true);
      }
    }
  });

  it("lists no held page", () => {
    const listed = sitemap().map((entry) => new URL(entry.url).pathname);
    expect(listed.includes(routes.amoebaFaq)).toBe(amoebaDocs);
  });

  it("reads no file when it runs: the Worker answers /sitemap.xml itself, and has no files", () => {
    const graph = importGraph("src/app/sitemap.ts");
    expect(graph.size).toBeGreaterThan(5);
    for (const file of graph) {
      expect(readFileSync(file, "utf8"), file).not.toMatch(/node:fs|readFileSync/);
    }
  });

  it("uses the canonical host next.config redirects to", () => {
    const config = readFileSync("next.config.ts", "utf8");
    const host = /const CANONICAL_HOST = "([^"]+)"/.exec(config)?.[1];
    expect(site.url).toBe(`https://${host}`);
  });
});
