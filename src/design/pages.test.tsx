import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

import type { Metadata } from "next";
import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeAll, describe, expect, it, vi } from "vitest";

import { pageTitle, routes } from "@/config/site";

import { pageMetadata } from "./metadata";
import { designPage, designPages, type DesignPath } from "./pages";

vi.mock("next/font/google", () => ({
  Inter: () => ({ variable: "font-inter", className: "font-inter" }),
  IBM_Plex_Mono: () => ({ variable: "font-plex-mono", className: "font-plex-mono" }),
  Barlow: () => ({ variable: "font-barlow", className: "font-barlow" }),
}));
/* The drawings' outlines are made as their modules load, and jsdom has no canvas. */
vi.hoisted(() => vi.stubGlobal("Path2D", class {}));

interface PageModule {
  readonly metadata?: Metadata;
  readonly generateStaticParams?: () => readonly { readonly slug: string }[];
  readonly default: (props: object) => ReactNode | Promise<ReactNode>;
}

const app = join(process.cwd(), "src/app");
const load = (file: string): Promise<PageModule> => import(/* @vite-ignore */ file);

/** Every page.tsx in a folder of src/app by its route: a group's folder, "(classic)", is no part of the address. */
function pagesIn(folder: string, route = ""): (readonly [route: string, file: string])[] {
  return readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
    const path = join(folder, entry.name);
    if (entry.isDirectory())
      return pagesIn(path, entry.name.startsWith("(") ? route : `${route}/${entry.name}`);
    return entry.name === "page.tsx" ? [[route || "/", path] as const] : [];
  });
}

const designFiles = new Map(pagesIn(join(app, "(design)")));
const classicFiles = new Map(pagesIn(join(app, "(classic)")));
const listed = Object.keys(designPages) as DesignPath[];
const signIns = [routes.login, routes.signup];

const words = (node: Element): string => node.textContent!.replace(/\s+/g, " ").trim();

/** Each page of the design as a document, by its route. */
const documents = new Map<string, Document>();
/** Every address of the first design, the ones its dynamic routes list among them. */
const classicRoutes = new Set<string>();

async function draw(file: string): Promise<Document> {
  const { default: Page } = await load(file);
  return new DOMParser().parseFromString(renderToStaticMarkup(await Page({})), "text/html");
}

beforeAll(async () => {
  for (const [route, file] of designFiles) documents.set(route, await draw(file));
  for (const [route, file] of classicFiles) {
    if (!route.endsWith("/[slug]")) classicRoutes.add(route);
    else
      for (const { slug } of (await load(file)).generateStaticParams!())
        classicRoutes.add(route.replace("[slug]", slug));
  }
}, 60_000);

/** What a check finds wrong, page by page. */
const faults = (check: (page: Document, route: string) => readonly string[]): string[] =>
  [...documents].flatMap(([route, page]) =>
    check(page, route).map((fault) => `${route}: ${fault}`),
  );

describe("the list of pages", () => {
  it("names every page of the design but the home page and the two sign-in pages, and no other", () => {
    expect([...listed, "/", ...signIns].sort()).toEqual([...designFiles.keys()].sort());
    for (const path of listed) {
      expect(designFiles.get(path)).toBe(join(app, "(design)/(pages)", path, "page.tsx"));
      expect(classicFiles.has(path), path).toBe(false);
    }
  });

  it("is what each page's metadata says", async () => {
    for (const path of listed)
      expect((await load(designFiles.get(path)!)).metadata, path).toEqual(pageMetadata(path));
  });

  it("keeps each title within 60 characters and each description between 50 and 165", () => {
    for (const path of listed) {
      const { title, description } = designPage(path);
      expect(pageTitle(title).length, `${path}: ${title}`).toBeLessThanOrEqual(60);
      expect(description.length, `${path}: ${description}`).toBeGreaterThanOrEqual(50);
      expect(description.length, `${path}: ${description}`).toBeLessThanOrEqual(165);
    }
  });

  it("gives no two pages one title or one description", () => {
    for (const field of ["title", "description"] as const) {
      const all = listed.map((path) => designPage(path)[field]);
      expect(all.filter((text, i) => all.indexOf(text) !== i)).toEqual([]);
    }
  });

  it("gives each page a share card of 1200 × 630", () => {
    for (const path of listed) {
      const card = readFileSync(`public/og/pages/zoorik-${designPage(path).card}.jpg`);
      /* A JPEG states its height and width in its frame, the block marked C0 to C2. */
      let at = 2;
      while (card[at + 1]! < 0xc0 || card[at + 1]! > 0xc2) at += 2 + card.readUInt16BE(at + 2);
      expect([card.readUInt16BE(at + 7), card.readUInt16BE(at + 5)], path).toEqual([1200, 630]);
    }
  });
});

describe("every page of the design", () => {
  it("has a space after every link: the build drops it from a text with an &nbsp; that runs over two lines", () => {
    const sources = [...designFiles.values(), "src/design/home.tsx", "src/design/sign-in.tsx"];
    for (const file of sources)
      expect(readFileSync(file, "utf8"), file).not.toMatch(/<\/\w+> [^<{]*\n[^<{]*&nbsp;/);
  });

  it("has one h1, and it says the page's heading", () => {
    expect(
      faults((page, route) => {
        const found = [...page.querySelectorAll("h1")].map(words);
        if (found.length !== 1) return [`${found.length} h1`];
        const heading = route in designPages ? designPage(route as DesignPath).heading : found[0]!;
        return found[0] === heading ? [] : [`"${found[0]}", not "${heading}"`];
      }),
    ).toEqual([]);
  });

  it("uses no id twice", () => {
    expect(
      faults((page) => {
        const ids = [...page.querySelectorAll("[id]")].map((node) => node.id);
        return ids.filter((id, i) => ids.indexOf(id) !== i);
      }),
    ).toEqual([]);
  });

  it("links only to pages and files of the site, and to parts those pages have", async () => {
    const targets = new Map(documents);
    const broken: string[] = [];
    for (const [route, page] of documents) {
      for (const link of page.querySelectorAll("a[href]")) {
        const href = link.getAttribute("href")!.replace(/^https:\/\/zoorik\.com(?=\/|$)/, "");
        if (!/^[/#?]|^$/.test(href)) continue;
        const { pathname, hash } = new URL(href, `https://zoorik.com${route}`);
        if (!documents.has(pathname) && !classicRoutes.has(pathname)) {
          if (!existsSync(join("public", pathname))) broken.push(`${route}: ${href}`);
          continue;
        }
        if (!hash) continue;
        if (!targets.has(pathname)) targets.set(pathname, await draw(classicFiles.get(pathname)!));
        if (!targets.get(pathname)!.getElementById(decodeURIComponent(hash.slice(1))))
          broken.push(`${route}: ${href}`);
      }
    }
    expect(broken).toEqual([]);
  });

  it("shows only pictures that are in public/", () => {
    expect(
      faults((page) =>
        [...page.querySelectorAll("[src], [srcset], [poster], [style*='url(']")]
          .flatMap((node) => [
            node.getAttribute("src"),
            node.getAttribute("poster"),
            ...(node.getAttribute("srcset") ?? "")
              .split(",")
              .map((one) => one.trim().split(" ")[0]),
            ...[...(node.getAttribute("style") ?? "").matchAll(/url\(["']?([^"')]+)/g)].map(
              ([, url]) => url,
            ),
          ])
          .filter((url) => url?.startsWith("/") && !existsSync(join("public", url)))
          .map(String),
      ),
    ).toEqual([]);
  });

  it("names the product Zoorik: no older product name but in code and in links to the pages that keep it", () => {
    expect(
      faults((page) => {
        const body = page.body.cloneNode(true) as HTMLElement;
        for (const node of body.querySelectorAll("script, style, code")) node.remove();
        for (const link of body.querySelectorAll("a[href]"))
          if (classicRoutes.has(link.getAttribute("href")!.replace(/[?#].*$/, ""))) link.remove();
        return words(body).match(/.{0,40}\bCoral\b.{0,40}/g) ?? [];
      }),
    ).toEqual([]);
  });
});

describe("the home page", () => {
  it("prints its canonical address and its og:url with the slash", () => {
    const page = documents.get("/")!;
    const canonical = [...page.querySelectorAll('link[rel="canonical"]')];
    const address = [...page.querySelectorAll('meta[property="og:url"]')];
    expect(canonical.map((node) => node.getAttribute("href"))).toEqual(["https://zoorik.com/"]);
    expect(address.map((node) => node.getAttribute("content"))).toEqual(["https://zoorik.com/"]);
  });
});

describe("the sign-in and the sign-up", () => {
  it.each(signIns)(
    "%s is not indexed, takes no password and leads to the console",
    async (path) => {
      expect((await load(designFiles.get(path)!)).metadata!.robots).toMatchObject({ index: false });
      const page = documents.get(path)!;
      expect(page.querySelectorAll("form, input")).toHaveLength(0);
      const ways = [...page.querySelectorAll("a.go")].map((link) => link.getAttribute("href")!);
      expect(ways).toHaveLength(2);
      for (const href of ways) expect(new URL(href).origin).toBe("https://app.zoorik.com");
    },
  );

  it.each(signIns)("%s is sent with an empty, hidden message for its script", (path) => {
    const say = documents.get(path)!.querySelectorAll("p.sign-say");
    expect(say).toHaveLength(1);
    expect(say[0].hasAttribute("hidden")).toBe(true);
    expect(say[0].textContent).toBe("");
  });
});
