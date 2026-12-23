import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { BrandLogo, BrandMark } from "@/components/brand/brand-mark";

/**
 * The Zoorik logo, the shield logo: the lockup and the mark alone.
 * jsdom applies no sheet, so the motion is read from nav.css in globals.test.ts
 * and watched in a browser; this file holds the drawing: the mark's two groups,
 * the ring the sheet turns and the still core, the shield geometry, one colour,
 * and the word in outlines.
 */

/** The mark's groups and shields, as any render of it draws them. */
function markOf(root: Element) {
  const still = root.querySelector(":scope > g.zs-t")!;
  const ring = still.querySelector(":scope > g.zs-r")!;
  return {
    parts: [...still.children].map((part) => part.getAttribute("class") ?? part.tagName),
    ring,
    shields: [...ring.querySelectorAll(":scope > g > path")],
    core: still.querySelector(":scope > circle")!,
  };
}

describe("the Zoorik mark, the shield logo", () => {
  it("is the still group, holding the turning ring and the core", () => {
    const { parts } = markOf(render(<BrandMark />).container.querySelector("svg")!);
    expect(parts).toEqual(["zs-r", "circle"]);
  });

  it("draws seven shields, one every seventh of a turn at radius 136.175, unstroked, round a core of 96.091", () => {
    const { ring, shields, core } = markOf(render(<BrandMark />).container.querySelector("svg")!);
    expect(ring).not.toHaveAttribute("stroke");
    expect(ring.querySelector(":scope > g")).toHaveAttribute(
      "transform",
      "translate(256 256) scale(1.31631)",
    );
    expect(shields.map((shield) => shield.getAttribute("transform"))).toEqual(
      ["0.0000", "51.4286", "102.8571", "154.2857", "205.7143", "257.1429", "308.5714"].map(
        (turn) => `rotate(${turn}) translate(0 -136.175)`,
      ),
    );
    expect(new Set(shields.map((shield) => shield.getAttribute("d")))).toEqual(
      new Set([
        "M0,-45.925 L36.208,-32.038 L36.208,2.432 Q36.208,32.727 0,45.925 Q-36.208,32.727 -36.208,2.432 L-36.208,-32.038 Z",
      ]),
    );
    expect(core).toHaveAttribute("r", "96.091");
  });

  it("paints in one colour, the ground's: no literal ink", () => {
    for (const element of [<BrandMark key="mark" />, <BrandLogo key="logo" />]) {
      const svg = render(element).container.querySelector("svg")!;
      const inks = new Set(
        [...svg.querySelectorAll("[fill], [stroke]")].flatMap((el) =>
          ["fill", "stroke"].map((name) => el.getAttribute(name)).filter(Boolean),
        ),
      );
      expect(inks).toEqual(new Set(["currentColor"]));
    }
  });

  it("is the mark alone in the box the lockup gives it, hidden from assistive tech", () => {
    const mark = render(<BrandMark />).container.querySelector("svg")!;
    expect(mark).toHaveAttribute("class", "zl-mark");
    expect(mark).toHaveAttribute("viewBox", "16.302 16.302 479.397 479.397");
    expect(mark).toHaveAttribute("overflow", "visible");
    expect(mark).toHaveAttribute("aria-hidden", "true");
    expect(mark).toHaveAttribute("focusable", "false");
  });
});

describe("the Zoorik lockup, the shield logo", () => {
  it("is the mark, then the word in six outlined glyphs, hidden from assistive tech", () => {
    const logo = render(<BrandLogo />).container.querySelector("svg")!;
    expect(logo).toHaveAttribute("class", "brand-logo");
    expect(logo).toHaveAttribute("viewBox", "45.125 12.125 1692.212 451.750");
    expect(logo).toHaveAttribute("aria-hidden", "true");
    expect(logo).toHaveAttribute("focusable", "false");
    const [mark, word] = [...logo.children];
    expect(mark!.tagName.toLowerCase()).toBe("svg");
    expect(mark).toHaveAttribute("viewBox", "16.302 16.302 479.397 479.397");
    expect(mark).toHaveAttribute("overflow", "visible");
    expect(markOf(mark!).parts).toEqual(["zs-r", "circle"]);
    /* "zoorik", no font needed: one path per glyph, and no text node anywhere. */
    expect(word!.querySelectorAll(":scope > path")).toHaveLength(6);
    expect(logo.textContent).toBe("");
  });

  it("sets the letters 4.5% of an em closer than the font: each step 0.045 × 463 shorter", () => {
    const logo = render(<BrandLogo />).container.querySelector("svg")!;
    const pens = [...logo.querySelectorAll(":scope > g > path")].map((glyph) =>
      Number(/translate\(([\d.]+) /.exec(glyph.getAttribute("transform")!)![1]),
    );
    /* The browser's own pen positions for "zoorik" at 463px, from the z. */
    const kerned = [608, 807.078, 1077.469, 1347.859, 1526.578, 1657.156];
    pens.forEach((pen, i) => {
      expect(pen - pens[0]!).toBeCloseTo(kerned[i]! - kerned[0]! - i * 0.045 * 463, 2);
    });
  });
});
