import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

/* The nav and the footer read the pathname. */
vi.mock("next/navigation", async (original) => ({
  ...(await original<typeof import("next/navigation")>()),
  usePathname: () => "/amoeba-troubleshooting",
}));

import AmoebaTroubleshooting, { metadata } from "@/app/(classic)/amoeba-troubleshooting/page";
import { keepsHash, navState } from "@/config/site";
import { troubleshootingGuides } from "@/content/troubleshooting";
import { sectionSlug } from "@/features/open-source/os-guide-page";

/**
 * `/amoeba-troubleshooting`, in the guides' article frame: its metadata and card, the top line with its own date, one
 * section per topic (its short answer, then each check as an h3), then Still stuck? with the contact routes, the foot
 * links, and the closing row on Amoeba.
 */

const text = (el: Element | null): string => (el?.textContent ?? "").replace(/[\s ]+/g, " ").trim();
const sections = (root: HTMLElement) =>
  [...root.querySelectorAll("article.ar-frame > section.fq-sec")].map((section) => [
    section.id,
    text(section.querySelector("h2")),
  ]);
/** A topic's checks: the h3s in its section, in order. */
const checks = (root: HTMLElement, id: string) =>
  [...root.querySelectorAll(`section#${id} .fq-sec-b > h3`)].map((h3) => text(h3));
/** What one check holds: the blocks after its h3, up to the next. */
function check(root: HTMLElement, title: string): Element[] {
  const h3 = [...root.querySelectorAll(".fq-sec-b > h3")].find((el) => text(el) === title)!;
  const blocks: Element[] = [];
  for (let el = h3.nextElementSibling; el && el.tagName !== "H3"; el = el.nextElementSibling) {
    blocks.push(el);
  }
  return blocks;
}

const guide = troubleshootingGuides.amoeba;
const topics = [
  ["amoeba-is-not-showing-my-vm", "VM not showing"],
  ["amoeba-has-not-rightsized-my-disks-yet", "Disks not rightsized"],
] as const;

const draw = () => render(<AmoebaTroubleshooting />).container;

describe("/amoeba-troubleshooting", () => {
  it("is titled, described and canonicalised, with its own card", () => {
    expect(guide.route).toBe("/amoeba-troubleshooting");
    expect(metadata.title).toBe("Amoeba troubleshooting");
    expect(String(metadata.description).length).toBeLessThanOrEqual(160);
    expect(metadata.alternates).toEqual({ canonical: guide.route });
    expect(metadata.openGraph).toMatchObject({
      url: guide.route,
      title: "Amoeba troubleshooting | Zoorik",
      images: [
        { url: "/og/pages/amoeba-troubleshooting.png", alt: "Zoorik. Amoeba troubleshooting." },
      ],
    });
  });

  it("has its h1, its own date and no page-level short answer, then the closing row", () => {
    const root = draw();
    expect(text(root.querySelector("h1"))).toBe("Amoeba troubleshooting");
    expect(text(root.querySelector(".doc-updated"))).toBe(
      "Updated 3 November 2026 · Published by Zoorik",
    );
    expect(guide.short).toBeUndefined();
    expect(root.querySelector(".ar-short")).toBeNull();
    const row = root.querySelector("section#assess")!;
    expect(row.querySelector("a.btn-ink")).toHaveAttribute("href", "/assessment");
    /* Docs is marked in the header; the page keeps its hash as the article frame does. */
    expect(navState(guide.route)).toEqual({ current: "docs" });
    expect(keepsHash(guide.route)).toBe(true);
  });

  it("has its two topics, then one Still stuck? with the only two contact routes", () => {
    const root = draw();
    const all = [...topics, ["still-stuck", "Still stuck?"]];
    expect(sections(root)).toEqual(all);
    expect(
      [...root.querySelectorAll("nav.fq-chips a")].map((a) => [
        a.getAttribute("href"),
        a.innerHTML,
      ]),
    ).toEqual(all.map(([id, title]) => [`#${id}`, title]));
    const stuck = root.querySelector("section#still-stuck")!;
    expect(stuck.querySelector("h3")).toBeNull();
    expect(stuck.querySelector('a[href="mailto:founders@zoorik.com"]')).not.toBeNull();
    const cal = stuck.querySelector('a[href="https://cal.com/zoorik/talk"]')!;
    expect(cal).toHaveAttribute("target", "_blank");
    expect(text(cal)).toBe("pick a time to talk (opens in a new tab)");
  });

  it("opens each topic on its short answer, then its checks as h3s", () => {
    const root = draw();
    for (const [id] of topics) {
      const body = root.querySelector(`section#${id} .fq-sec-b`)!;
      const first = body.firstElementChild!;
      expect(first.tagName, id).toBe("P");
      expect(first.querySelector("b:first-child"), id).toHaveTextContent(/^Short answer\.$/);
      expect(first.nextElementSibling!.tagName, id).toBe("H3");
    }
  });

  it("lands every in-page link on a section of the page", () => {
    const root = draw();
    for (const a of root.querySelectorAll<HTMLAnchorElement>("article.ar-frame a[href^='#']")) {
      expect(root.querySelector(a.getAttribute("href")!), a.getAttribute("href")!).not.toBeNull();
    }
  });

  it("addresses a section by its first seven words, apostrophes dropped", () => {
    expect(sectionSlug("Amoeba has not rightsized my disks yet")).toBe(
      "amoeba-has-not-rightsized-my-disks-yet",
    );
    expect(sectionSlug("Check the command points at the right cluster")).toBe(
      "check-the-command-points-at-the-right",
    );
    expect(sectionSlug("Read why a shrink can’t run")).toBe("read-why-a-shrink-cant-run");
    expect(sectionSlug("Still stuck?")).toBe("still-stuck");
    /* The guides' own sections keep their addresses. */
    expect(sectionSlug("With Argo CD or Flux")).toBe("with-argo-cd-or-flux");
  });

  it("has six checks for a VM not showing, seven for disks not rightsized, and a link from one to the other", () => {
    const root = draw();
    expect(checks(root, "amoeba-is-not-showing-my-vm")).toEqual([
      "Onboarding list",
      "Azure connection",
      "Subscription not included",
      "EC2 instances",
      "Waiting for the first report",
      "Failed install or stopped agent",
    ]);
    expect(checks(root, "amoeba-has-not-rightsized-my-disks-yet")).toEqual([
      "Agent not reporting",
      "Declined VM",
      "Paused move",
      "Linux requirements",
      "Shrink timing",
      "Shrink setting",
      "“Can’t shrink now”",
    ]);
    /* Where the agent has not reported, the second topic sends the reader up to the first. */
    const up = check(root, "Agent not reporting")
      .flatMap((el) => [...el.querySelectorAll("a")])
      .map((a) => [text(a), a.getAttribute("href")]);
    expect(up).toEqual([["VM not showing", "#amoeba-is-not-showing-my-vm"]]);
  });

  it("ends on its foot links, none to the page itself, each link's words in one span", () => {
    const links = [...draw().querySelectorAll(".ar-foot .nw-links a.alink")];
    expect(links.map((a) => [text(a), a.getAttribute("href")])).toEqual(
      guide.related.map((link) => [link.text, link.href]),
    );
    const hrefs = links.map((a) => a.getAttribute("href"));
    expect(new Set(hrefs).size).toBe(hrefs.length);
    expect(hrefs.filter((href) => href!.split("#")[0] === guide.route)).toEqual([]);
    for (const a of links) expect(a.firstElementChild!.tagName).toBe("SPAN");
  });

  it("prints no figure-like internals: no percentages, GiB or seconds, and no “bill” in our words", () => {
    /* Every word the page prints: its fields, its blocks and its links, not the tables' column widths. */
    const words = JSON.stringify(guide, (key, value: unknown) =>
      key === "widths" ? undefined : value,
    );
    expect(words).not.toMatch(/\d\s?%|\d\s?GiB|\d\s?(ms|s|min|seconds)\b/);
    expect(words).not.toMatch(/\b(bill|billed|billing)\b/i);
  });
});
