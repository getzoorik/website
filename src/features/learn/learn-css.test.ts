import { readFileSync } from "node:fs";

import { describe, expect, it } from "vitest";

const css = readFileSync("src/styles/learn.css", "utf8");

/** Selectors from the sheet, with comments and at-rule preludes removed. */
function selectors(sheet: string): string[] {
  const bare = sheet.replace(/\/\*[\s\S]*?\*\//g, "");
  const out: string[] = [];
  for (const chunk of bare.split("}")) {
    if (chunk.indexOf("{") === -1) continue;
    for (const part of chunk.slice(0, chunk.indexOf("{")).split(",")) {
      const s = part
        .trim()
        .replace(/^[\s\S]*\{/, "")
        .trim();
      if (s && !s.startsWith("@")) out.push(s);
    }
  }
  return out;
}

/**
 * Learn's sheet shares one cascade with every page (the App Router keeps a visited route's sheet), so it may reach only
 * what the pages built on it draw (the glossary's hub and the comparison pages): every selector names one of their own
 * classes.
 */
const OWN = /\.(?:(?:lv|lr|sj|fx|cm|pt|mk|vp|vx|ap|wr)(?:-[\w-]+)?|pb|pp)(?![\w-])/;

describe("the Learn sheet", () => {
  it("reaches only Learn's own classes", () => {
    const found = selectors(css);
    expect(found.length).toBeGreaterThan(50);
    const stray = found.filter((s) => !OWN.test(s));
    expect(stray, `selector(s) in learn.css without a Learn class: ${stray.join(", ")}`).toEqual(
      [],
    );
    expect(css).not.toMatch(/\.pp-|\.pb-/);
    expect(found.filter((s) => /\.nw(?![\w])|\.nw-/.test(s))).toEqual([]);
  });

  it("writes its hero rule on the Learn hero only", () => {
    expect(css).toContain(".lv-hero .hero-in{position:relative;z-index:2}");
    expect(selectors(css)).not.toContain(".doc-hero .hero-in");
  });

  it("leaves the shared tokens and the page-wide [hidden] rule alone", () => {
    expect(css).not.toMatch(/--sans\s*:/);
    expect(css).not.toMatch(/--code\s*:/);
    expect(css).not.toMatch(/"Inter"|IBM Plex Mono/);
    expect(selectors(css)).not.toContain("[hidden]");
  });

  it("stills its arrows under reduced motion", () => {
    expect(css).toMatch(
      /@media\(prefers-reduced-motion:reduce\)\{[^@{}]*\.fx-read svg\{transition:none\}/,
    );
  });
});
