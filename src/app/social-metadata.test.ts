// @vitest-environment node
import { readFileSync } from "node:fs";

import { describe, expect, it, vi } from "vitest";

import { cardFor, pageCards, socialImage, xHandle } from "@/config/social";
import { articleCard, learnArticles } from "@/content/learn/published";
import { footerSocialLinks } from "@/content/footer";

vi.mock("next/font/google", () => ({
  Inter: () => ({ variable: "font-inter", className: "font-inter" }),
  IBM_Plex_Mono: () => ({ variable: "font-plex-mono", className: "font-plex-mono" }),
}));

const { metadata: layout } = await import("./layout");
const pages = {
  "/": (await import("./(design)/(home)/page")).metadata,
  "/login": (await import("./(design)/login/page")).metadata,
  "/amoeba": (await import("./(classic)/amoeba/page")).metadata,
  "/coral": (await import("./(design)/(pages)/coral/page")).metadata,
};

/** A picture's size, from a PNG's header or a JPEG's frame marker. */
function pictureSize(file: Buffer): { width: number; height: number } {
  if (file.subarray(1, 4).toString("latin1") === "PNG")
    return { width: file.readUInt32BE(16), height: file.readUInt32BE(20) };
  let at = 2;
  while (file[at + 1]! < 0xc0 || file[at + 1]! > 0xc2) at += 2 + file.readUInt16BE(at + 2);
  return { width: file.readUInt16BE(at + 7), height: file.readUInt16BE(at + 5) };
}

describe("social cards", () => {
  it("keeps the layout's card free of anything one page owns", () => {
    expect(layout.openGraph).not.toHaveProperty("url");
    expect(layout.openGraph).not.toHaveProperty("title");
    expect(layout.openGraph).not.toHaveProperty("description");
  });

  it("gives every page its own og:url, title and description, on the shared base", () => {
    for (const [path, page] of Object.entries(pages)) {
      const og = page.openGraph as Record<string, unknown>;
      /* the home page draws its og:url itself, with the slash (src/design/pages.test.tsx) */
      expect(og.url, path).toBe(path === "/" ? undefined : path);
      expect(og.title, path).toBeTruthy();
      expect(og.description, path).toBeTruthy();
      expect(og.siteName, path).toBe("Zoorik");
    }
  });

  it("cards the home page with its title and its description", () => {
    /* The card repeats the page's head. */
    const home = pages["/"].openGraph as Record<string, unknown>;
    expect(home.title).toBe("Zoorik | Unified Kubernetes Infrastructure Optimization");
    expect(home.description).toBe(pages["/"].description);
  });

  it("cards each product page with its full title and its description", () => {
    const amoeba = pages["/amoeba"].openGraph as Record<string, unknown>;
    const coral = pages["/coral"].openGraph as Record<string, unknown>;
    expect(amoeba.title).toBe("Amoeba: Block storage optimization | Zoorik");
    expect(amoeba.description).toBe(
      "Amoeba rightsizes Azure managed disks and Amazon EBS volumes on Windows and Linux VMs to your data, autonomously and without any downtime.",
    );
    expect(coral.title).toBe("How Zoorik works: Kubernetes optimization | Zoorik");
    expect(coral.description).toBe(
      "Connect an AKS or EKS cluster once. From then on Zoorik reduces its cost and keeps it secure, autonomously without downtime.",
    );
    /* No page of its own: the X card is the layout's, filled from openGraph. */
    expect(pages["/amoeba"]).not.toHaveProperty("twitter");
    expect(pages["/coral"]).not.toHaveProperty("twitter");
  });

  it("ships every card at the size platforms ask for", () => {
    /* The articles' own cards with the rest. */
    for (const image of [
      socialImage,
      ...Object.values(pageCards),
      ...learnArticles.map(articleCard),
    ]) {
      const file = readFileSync(`public${image.url}`);
      expect(pictureSize(file), image.url).toEqual({ width: 1200, height: 630 });
      /* the size of a card platforms fetch quickly */
      expect(file.length, image.url).toBeLessThan(200 * 1024);
      expect(image.alt, image.url).toBeTruthy();
    }
  });

  it("gives every page in the sitemap its own card but the home page, which shows the brand card", async () => {
    const { default: sitemap } = await import("./sitemap");
    const paths = sitemap().map((entry) => new URL(entry.url).pathname);
    expect(paths.filter((path) => path !== "/" && !pageCards[path])).toEqual([]);
    expect(cardFor("/")).toBe(socialImage);
    /* An article drawn no card of its own yet shows the /learn card. */
    expect(cardFor("/learn/no-card-yet")).toBe(pageCards["/learn"]);
    for (const [path, card] of Object.entries(pageCards)) {
      expect(card.url, path).toMatch(/^\/og\/pages\/([a-z0-9-]+\.png|zoorik-[a-z0-9-]+\.jpg)$/);
      expect(card.alt, path).toMatch(/^Zoorik\. .+[.?!]$/);
    }
  });

  it("puts a page's own card on it, and the brand card on the home page", () => {
    /* A new card, a new name: platforms cache cards by URL. */
    expect(socialImage.url).toBe(
      "/og/zoorik-unified-kubernetes-infrastructure-optimization-1200x630.jpg",
    );
    expect(socialImage.alt).toBe("Zoorik. Unified Kubernetes Infrastructure Optimization.");
    const cardOf: Record<keyof typeof pages, unknown> = {
      "/": socialImage,
      "/login": socialImage,
      "/amoeba": pageCards["/amoeba"],
      "/coral": pageCards["/coral"],
    };
    expect((layout.openGraph as Record<string, unknown>).images).toEqual([socialImage]);
    for (const [path, page] of Object.entries(pages)) {
      expect((page.openGraph as Record<string, unknown>).images, path).toEqual([
        cardOf[path as keyof typeof pages],
      ]);
    }
    expect(layout.twitter).toEqual({
      card: "summary_large_image",
      site: xHandle,
      creator: xHandle,
    });
    expect(xHandle).toBe("@getzoorik");
  });

  it("names the X account the footer links to", () => {
    const x = footerSocialLinks.find((link) => link.platform === "x");
    expect(x?.href).toBe(`https://x.com/${xHandle.slice(1)}`);
  });
});
