import { readFileSync, statSync } from "node:fs";

import { describe, expect, it } from "vitest";

/**
 * The tab icon is a FILE CONVENTION, not a line of code: Next serves
 * `src/app/icon.svg` at `/icon.svg` and injects the `<link rel="icon">` itself.
 * Nothing imports these files, so nothing breaks if they are moved or deleted —
 * the site just quietly goes back to the browser's default globe, which is what
 * it was showing before this test existed. That is the failure this guards.
 */
describe("the tab icon", () => {
  const svg = readFileSync("src/app/icon.svg", "utf8");

  it("ships an SVG icon where the App Router looks for it", () => {
    expect(svg).toContain("<svg");
    /* Square, or browsers letterbox it into the tab. */
    expect(svg).toContain('viewBox="0 0 176 176"');
    expect(svg).toContain('aria-label="Zoorik"');
  });

  it("is the logo's sign alone, with nothing behind it", () => {
    expect(svg).not.toContain("<rect");
    /* The two bands and the line of light on each, every one in its own gradient. */
    const parts = [...svg.matchAll(/<path fill="url\(#([^)]+)\)"/g)].map(([, id]) => id);
    expect(parts).toHaveLength(4);
    for (const id of parts) expect(svg).toMatch(new RegExp(`Gradient id="${id}"`));
  });

  it("takes the logo's colours for a dark ground in a dark browser", () => {
    const dark = svg.match(/@media \(prefers-color-scheme:dark\)\{(.*?)\}<\/style>/)?.[1] ?? "";
    /* Where the blue and the orange band end on a light tab they are almost black. */
    expect(dark).toContain("#113162");
    expect(dark).toContain("#27110A");
  });

  it("ships an apple-touch-icon at the size iOS asks for", () => {
    const png = readFileSync("src/app/apple-icon.png");
    /* 180×180 is what iOS requests; Next reads the real dimensions off the file
       and writes them into the tag, so a wrong-sized file ships a wrong `sizes`.
       A PNG states its width and height in bytes 16–23 of its header. */
    expect(statSync("src/app/apple-icon.png").size).toBeGreaterThan(1000);
    expect(png.readUInt32BE(16)).toBe(180);
    expect(png.readUInt32BE(20)).toBe(180);
  });
});

describe("favicon.ico", () => {
  /* Browsers and crawlers still ask for /favicon.ico by name; without the file it
     is a 404 on every first visit. The tab icon again: 16, 32 and 48
     PNG images in one ICO container. */
  const ico = readFileSync("src/app/favicon.ico");

  it("is an ICO holding the 16, 32 and 48 images, each a PNG", () => {
    expect(ico.readUInt16LE(2)).toBe(1);
    const count = ico.readUInt16LE(4);
    expect(count).toBe(3);
    const sizes = Array.from({ length: count }, (_, i) => ico.readUInt8(6 + 16 * i));
    expect(sizes).toEqual([16, 32, 48]);
    for (let i = 0; i < count; i++) {
      const offset = ico.readUInt32LE(6 + 16 * i + 12);
      expect(ico.subarray(offset, offset + 4).toString("latin1")).toBe("\u0089PNG");
    }
  });
});
