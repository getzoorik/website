import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

import type { Metadata } from "next";
import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

import sitemap from "@/app/sitemap";
import { crunchbaseProfile, wikidataEntity } from "@/config/entity";
import { storeProfiles } from "@/config/marketplaces";
import { calendarUrl, contactEmail, learnPath, routes, site } from "@/config/site";
import { cin, registeredOffice } from "@/content/about";
import { amoebaPageContent } from "@/content/amoeba-page";
import { authors } from "@/content/authors";
import { socialProfiles } from "@/content/footer";
import { glossaryPage, glossaryTerms, termName, termRoute } from "@/content/learn/glossary";
import { articleAuthor, articleCard, articleRoute, learnArticles } from "@/content/learn/published";
import { products } from "@/content/products";
import { designPage, designPages, type DesignPath } from "@/design/pages";

import { authorJob, brandLogo, organization, pageStructuredData } from "./structured-data";

/* The drawings' outlines are made as their modules load, and jsdom has no canvas. */
vi.hoisted(() => vi.stubGlobal("Path2D", class {}));
const pathname = vi.hoisted(() => ({ current: "/" }));
vi.mock("next/navigation", async (original) => ({
  ...(await original<typeof import("next/navigation")>()),
  usePathname: () => pathname.current,
}));

type Node = Readonly<Record<string, unknown>>;

const graphOf = (path: string) => pageStructuredData(path)["@graph"] as readonly Node[];

/** An author's employer in the markup: Zoorik for staff, the employer a guest's byline names, or none. */
const worksForOf = (author: { readonly role: string; readonly guest: boolean }) => {
  const { employer } = authorJob(author.role);
  if (!author.guest) return { worksFor: { "@id": "https://zoorik.com/#organization" } };
  return employer ? { worksFor: { "@type": "Organization", name: employer } } : {};
};
const ofType = (graph: readonly Node[], type: string) =>
  graph.filter((node) => node["@type"] === type);

const graph = graphOf("/");
const [zoorik] = ofType(graph, "SoftwareApplication");
const [amoeba] = ofType(graphOf(routes.amoeba), "SoftwareApplication");

/** The sitemap's pages: every indexed page, by path. */
const listed = sitemap().map((entry) => ({
  path: new URL(entry.url).pathname,
  url: entry.url,
  lastModified: entry.lastModified,
}));

interface PageModule {
  readonly metadata?: Metadata;
  readonly generateMetadata?: (props: object) => Promise<Metadata>;
  readonly default: (props: object) => ReactNode | Promise<ReactNode>;
}

/** Every page.tsx under src/app, by its route: a group's folder, "(classic)", is no part of the address. */
function pagesIn(folder: string, route = ""): (readonly [route: string, file: string])[] {
  return readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
    const path = join(folder, entry.name);
    if (entry.isDirectory())
      return pagesIn(path, entry.name.startsWith("(") ? route : `${route}/${entry.name}`);
    return entry.name === "page.tsx" ? [[route || "/", path] as const] : [];
  });
}
const pageFiles = new Map(pagesIn(join(process.cwd(), "src/app")));

/** An indexed page's metadata, and its markup when asked: from its own file, or its dynamic route's for its slug. */
async function pageAt(path: string) {
  const cut = path.lastIndexOf("/") + 1;
  const file = pageFiles.get(path) ?? pageFiles.get(`${path.slice(0, cut)}[slug]`);
  if (!file) throw new Error(`no page for ${path}`);
  const page = (await import(/* @vite-ignore */ file)) as PageModule;
  const props = { params: Promise.resolve({ slug: path.slice(cut) }) };
  return {
    metadata: page.metadata ?? (await page.generateMetadata!(props)),
    draw: async () => renderToStaticMarkup(await page.default(props)),
  };
}

/** The `<title>` a page prints: its own through the template, an absolute one as is, or the home page's. */
function printedTitle(metadata: Metadata | undefined): string {
  const title = metadata?.title;
  if (typeof title === "string") return site.titleTemplate.replace("%s", title);
  if (title && typeof title === "object" && "absolute" in title) return title.absolute;
  return site.title;
}

const orgRef = { "@id": "https://zoorik.com/#organization" };

describe("the home page's structured data", () => {
  it("is the organisation, the site, the page, then Zoorik as an app", () => {
    expect(graph.map((node) => node["@type"])).toEqual([
      "Organization",
      "WebSite",
      "WebPage",
      "SoftwareApplication",
    ]);
  });

  it("describes Amoeba as its page does", () => {
    expect(amoeba.name).toBe(products.amoeba.name);
    expect(amoeba.description).toBe(amoebaPageContent.meta.appDescription);
    /* What "What is Amoeba?" says. */
    expect(amoeba.description).toBe(
      "Block storage optimization for VMs on Azure and AWS. Amoeba moves a VM’s data disks onto one btrfs pool sized to your data, with room to grow. Then it grows and shrinks that pool as your data changes.",
    );
    /* The paragraph as its words: its one link, "btrfs pool", as the words it shows. */
    const whatIs = [amoebaPageContent.about.paragraphs[0]]
      .flat()
      .map((piece) =>
        typeof piece === "string"
          ? piece
          : "a" in piece && typeof piece.a === "string"
            ? piece.a
            : "",
      )
      .join("");
    expect(whatIs).toContain("block storage optimization platform for VMs on Azure and AWS");
    expect(whatIs).toContain(String(amoeba.description).split(". ")[1]!.replace(/\.$/, ""));
    expect(amoeba.applicationSubCategory).toBe("Block storage optimization");
    expect(amoeba.featureList).toEqual(["Monitoring", "Savings insights", "Rightsizing"]);
    expect(amoeba.operatingSystem).toBe("Windows, Linux");
  });

  it("describes Zoorik with the site's own sentence and its six parts", () => {
    expect(zoorik.name).toBe("Zoorik");
    expect(zoorik.description).toBe(site.description);
    expect(zoorik.applicationSubCategory).toBe("Kubernetes cost optimization and security");
    expect(zoorik.featureList).toEqual([
      "Cost monitoring",
      "Workload optimization",
      "Node optimization",
      "Vulnerability scanning and patching",
      "Security hardening",
      "Threat protection",
    ]);
    expect(zoorik).not.toHaveProperty("operatingSystem");
  });

  it("points each app at its guide, and names Amoeba with Zoorik's name too", () => {
    expect(zoorik).not.toHaveProperty("alternateName");
    expect(amoeba.alternateName).toBe("Zoorik Amoeba");
    expect(zoorik.softwareHelp).toMatchObject({ url: "https://zoorik.com/coral-guide" });
    expect(amoeba.softwareHelp).toMatchObject({ url: "https://zoorik.com/amoeba-guide" });
  });

  it("links only the pages that exist about each app: Zoorik's listing and its G2 page, Amoeba's listing", () => {
    expect(zoorik.sameAs).toEqual([
      "https://marketplace.microsoft.com/en-us/product/zoorik.coral",
      "https://www.g2.com/products/zoorik-coral/reviews",
    ]);
    expect(amoeba.sameAs).toEqual([
      "https://marketplace.microsoft.com/en-us/product/zoorik.amoeba",
    ]);
  });

  it("points each product at its own page, published by the organisation", () => {
    expect(amoeba.url).toBe("https://zoorik.com/amoeba");
    expect(amoeba["@id"]).toBe("https://zoorik.com/amoeba#software");
    expect(zoorik.url).toBe("https://zoorik.com/coral");
    expect(zoorik["@id"]).toBe("https://zoorik.com/coral#software");
    for (const app of [zoorik, amoeba]) expect(app.publisher).toEqual(orgRef);
  });

  it("names the real contact, profiles and logo, and no founder", () => {
    const org = graph[0];
    expect(org.legalName).toBe("Zoorik Private Limited");
    expect(org.knowsAbout).toEqual([
      "Kubernetes cost optimization",
      "Kubernetes security",
      "Cloud cost optimization",
    ]);
    expect(org.email).toBe(contactEmail);
    expect(org.contactPoint).toEqual({
      "@type": "ContactPoint",
      email: "founders@zoorik.com",
      url: calendarUrl,
    });
    expect(calendarUrl).toBe("https://cal.com/zoorik/talk");
    /* The footer's profiles but the empty Bluesky and Substack, then Zoorik's page in each store,
       the Crunchbase profile and the Wikidata entry, then the PyPI user and the Terraform Registry
       namespace, then the other profiles, Hugging Face among them, then the directories. No empty
       profile. */
    expect(org.sameAs).toEqual([
      "https://www.linkedin.com/company/zoorik",
      "https://www.youtube.com/@getzoorik",
      "https://x.com/getzoorik",
      "https://www.reddit.com/r/zoorik",
      "https://medium.com/zoorik",
      "https://github.com/getzoorik",
      ...storeProfiles,
      crunchbaseProfile,
      wikidataEntity,
      "https://pypi.org/user/zoorik/",
      "https://registry.terraform.io/namespaces/getzoorik",
      "https://www.instagram.com/getzoorik/",
      "https://artifacthub.io/packages/search?org=zoorik",
      "https://gravatar.com/getzoorik",
      "https://huggingface.co/zoorik",
      "https://wellfound.com/company/zoorik",
      "https://www.f6s.com/company/zoorik",
      "https://tracxn.com/d/companies/zoorik/__0-HfxD5kpG4SADDRpAEc8XzSUYQVK-7bAubR7EZJjts",
      "https://tracxn.com/d/legal-entities/india/zoorik-private-limited/__9ZpZy4SmPoVfqekVAwReCtuqusqZ9_HeIkXu1AWCU84",
      "https://www.g2.com/sellers/zoorik",
      "https://saasbrowser.com/en/saas/1707340/zoorik",
    ]);
    /* Each address once, every one of the footer's profiles among them but the two empty ones, which
       the footer keeps. */
    const sameAs = org.sameAs as readonly string[];
    expect(new Set(sameAs).size).toBe(sameAs.length);
    for (const link of socialProfiles) {
      if (link.platform === "bluesky" || link.platform === "substack")
        expect(sameAs, link.platform).not.toContain(link.href);
      else expect(sameAs, link.platform).toContain(link.href);
    }
    expect(socialProfiles.map((link) => link.platform)).toContain("bluesky");
    expect(socialProfiles.map((link) => link.platform)).toContain("substack");
    for (const empty of [
      "bsky.app",
      "gitlab.com",
      "substack.com",
      "npmjs.com",
      "quay.io",
      "news.ycombinator.com",
      "dev.to",
      "mastodon.social",
    ])
      expect(
        sameAs.some((link) => new URL(link).host.endsWith(empty)),
        empty,
      ).toBe(false);
    /* "Zoorik Cloud" names the Organization only: the WebSite node, whose name Google reads as the site's, has
       no alternateName. */
    expect(org.alternateName).toBe("Zoorik Cloud");
    expect(graph[1]!["@type"]).toBe("WebSite");
    expect(graph[1]).not.toHaveProperty("alternateName");
    expect(storeProfiles).toEqual([
      "https://marketplace.microsoft.com/en-us/partners/04f64eb0-8878-4f14-9578-bc5d104737e7/overview",
    ]);
    expect(crunchbaseProfile).toBe("https://www.crunchbase.com/organization/zoorik");
    expect(wikidataEntity).toBe("https://www.wikidata.org/wiki/Q141717592");
    expect(org.description).toBe(site.description);
    expect(org.logo).toEqual({
      "@type": "ImageObject",
      url: "https://zoorik.com/brand/zoorik-icon-charcoal-1024.png",
      width: 1024,
      height: 1024,
    });
    const png = readFileSync(`public${brandLogo.path}`);
    expect(png.readUInt32BE(16)).toBe(brandLogo.width);
    expect(png.readUInt32BE(20)).toBe(brandLogo.height);
    /* The programs /about lists under Programs, NVIDIA's then Microsoft's, each run by its company (its Wikidata
       entry). */
    expect(org.memberOf).toEqual([
      {
        "@type": "ProgramMembership",
        programName: "NVIDIA Inception Program",
        url: "https://www.nvidia.com/en-us/startups/",
        hostingOrganization: {
          "@type": "Organization",
          name: "NVIDIA",
          url: "https://www.nvidia.com/",
          sameAs: "https://www.wikidata.org/wiki/Q182477",
        },
      },
      {
        "@type": "ProgramMembership",
        programName: "Microsoft for Startups",
        url: "https://www.microsoft.com/en-us/startups/",
        hostingOrganization: {
          "@type": "Organization",
          name: "Microsoft",
          url: "https://www.microsoft.com/",
          sameAs: "https://www.wikidata.org/wiki/Q2283",
        },
      },
    ]);
    expect(org).not.toHaveProperty("founder");
    expect(org).not.toHaveProperty("foundingDate");
  });

  it("carries the registered office and the CIN /about prints", async () => {
    const org = graph[0];
    expect(org.address).toEqual({
      "@type": "PostalAddress",
      streetAddress: registeredOffice.street,
      addressLocality: registeredOffice.locality,
      postalCode: registeredOffice.postalCode,
      addressRegion: registeredOffice.region,
      addressCountry: "IN",
    });
    expect(org.identifier).toEqual({ "@type": "PropertyValue", propertyID: "CIN", value: cin });

    /* /about prints the office as one line, made of the address's parts. */
    const about = (await (await pageAt(routes.about)).draw()).replace(/<[^>]*>/g, "");
    expect(about).toContain(cin);
    expect(about).toContain(
      `${registeredOffice.street}, ${registeredOffice.locality} ${registeredOffice.postalCode}, ${registeredOffice.region}, India`,
    );
  });

  it("gives /coral the organisation, its page and the home page's app", () => {
    const data = graphOf(routes.coral);
    expect(data[0]).toBe(organization);
    expect(ofType(data, "SoftwareApplication")).toEqual([zoorik]);
  });
});

describe("every indexed page's structured data", () => {
  it("renders on every page in the sitemap as one block that parses to the page's graph", async () => {
    for (const { path } of listed) {
      pathname.current = path;
      const html = await (await pageAt(path)).draw();
      const blocks = [...html.matchAll(/<script type="application\/ld\+json">([^<]*)<\/script>/g)];
      expect(blocks, path).toHaveLength(1);
      const data = JSON.parse(blocks[0]![1]!);
      expect(data, path).toEqual(JSON.parse(JSON.stringify(pageStructuredData(path))));
      /* An article's headline is the h1 its page prints. */
      const [article] = ofType(data["@graph"], "TechArticle");
      if (article) {
        const h1 = new DOMParser().parseFromString(html, "text/html").querySelector("h1")!;
        expect(article.headline, path).toBe(h1.textContent!.replace(/\s+/g, " ").trim());
      }
    }
    /* It renders every listed page, the glossary's among them: past vitest's 5s once the suite runs in parallel. */
  }, 40_000);

  it("names each page by its printed title, description and address, and trails it from the home page", async () => {
    for (const { path, url } of listed) {
      const { metadata } = await pageAt(path);
      const nodes = graphOf(path);
      expect(
        nodes.slice(0, 2).map((node) => node["@type"]),
        path,
      ).toEqual(["Organization", "WebSite"]);
      const page = nodes[2]!;
      expect(page, path).toMatchObject({
        "@id": `${url}#webpage`,
        url,
        name: printedTitle(metadata),
        description: metadata?.description,
        isPartOf: { "@id": "https://zoorik.com/#website" },
      });

      const [trail, ...more] = ofType(nodes, "BreadcrumbList");
      expect(more, path).toHaveLength(0);
      if (path === "/") {
        expect(trail).toBeUndefined();
        continue;
      }
      expect(page.breadcrumb, path).toEqual({ "@id": trail!["@id"] });
      const steps = trail!.itemListElement as readonly Node[];
      expect(steps[0], path).toEqual({
        "@type": "ListItem",
        position: 1,
        name: "Zoorik",
        item: "https://zoorik.com/",
      });
      expect(steps.at(-1)!.item, path).toBe(url);
      expect(
        steps.map((step) => step.position),
        path,
      ).toEqual(steps.map((_, index) => index + 1));
    }
  });

  it("trails a guide or FAQ through Docs, an article through Learn, a study through Value Lab", () => {
    const names = (path: string) =>
      (ofType(graphOf(path), "BreadcrumbList")[0]!.itemListElement as readonly Node[]).map(
        (step) => step.name,
      );
    /* A page of the design under the pages its line names, each by its heading. */
    for (const path of Object.keys(designPages) as DesignPath[]) {
      const { heading, under } = designPage(path);
      expect(names(path), path).toEqual([...(under ? names(under) : ["Zoorik"]), heading]);
    }
    expect(names(routes.coralGuide)).toEqual(["Zoorik", "Docs", "Product guide"]);
    expect(names(routes.amoebaFaq)).toEqual(["Zoorik", "Docs", "Amoeba FAQ"]);
    for (const article of learnArticles) {
      expect(names(articleRoute(article)), article.slug).toEqual(["Zoorik", "Learn", article.h1]);
    }
    /* The glossary's hub under Learn, and each term under the hub, by the name its trail over the h1 gives it. */
    expect(names(routes.learnGlossary)).toEqual(["Zoorik", "Learn", "Glossary"]);
    for (const term of glossaryTerms) {
      expect(names(termRoute(term)), term.slug).toEqual(["Zoorik", "Learn", "Glossary", term.h1]);
    }
    expect(names(routes.caseStudyAmoebaLabVms)).toEqual([
      "Zoorik",
      "Value Lab",
      "How Amoeba rightsized our own lab VM’s btrfs pool by 25%",
    ]);
    expect(names(routes.amoebaTroubleshooting)).toEqual([
      "Zoorik",
      "Docs",
      "Amoeba troubleshooting",
    ]);
    /* The disk calculator under Cloud cost management tools, by its h1. */
    expect(names(routes.ebsAndAzureDiskPricing)).toEqual([
      "Zoorik",
      "Cloud cost management tools",
      "EBS and Azure disk pricing calculator",
    ]);
    /* Amoeba on each cloud, under its product's page by its h1. */
    expect(names(routes.azureManagedDiskCostOptimization)).toEqual([
      "Zoorik",
      "Amoeba",
      "Azure managed disk cost optimization",
    ]);
    expect(names(routes.ebsCostOptimization)).toEqual([
      "Zoorik",
      "Amoeba",
      "EBS cost optimization",
    ]);
    expect(names(routes.status)).toEqual(["Zoorik", "Status"]);
    expect(names(routes.compareCoralAlternatives)).toEqual([
      "Zoorik",
      "Cloud cost management tools",
      "Kubernetes cost optimization tools",
    ]);
  });

  it("types the hubs as collections and /about as the organisation's page", () => {
    for (const { path } of listed) {
      const kind = graphOf(path)[2]!["@type"];
      if (
        [
          "/docs",
          "/learn",
          "/learn/glossary",
          "/value-lab",
          "/events",
          "/news",
          "/cloud-cost-optimization-library",
          "/cloud-cost-optimization-research-papers",
        ].includes(path)
      )
        expect(kind, path).toBe("CollectionPage");
      else if (path === "/about") expect(kind).toBe("AboutPage");
      else if (path === "/contact") expect(kind).toBe("ContactPage");
      else expect(kind, path).toBe("WebPage");
    }
    expect(graphOf(routes.about)[2]).toMatchObject({ about: orgRef, mainEntity: orgRef });
    /* /careers is a plain page about working at the organisation: no mainEntity, no JobPosting. */
    expect(graphOf(routes.careers)[2]).toMatchObject({ "@type": "WebPage", about: orgRef });
    expect(graphOf(routes.careers)[2]).not.toHaveProperty("mainEntity");
    expect(graphOf(routes.careers).map((node) => node["@type"])).not.toContain("JobPosting");
    /* The company's other pages are about the organisation too. */
    for (const path of [
      routes.brandAssets,
      routes.partners,
      routes.referrals,
      routes.designPartners,
    ]) {
      expect(graphOf(path)[2], path).toMatchObject({ "@type": "WebPage", about: orgRef });
    }
    /* /contact is the organisation's contact page; its address and calendar are the organisation's contactPoint. */
    expect(graphOf(routes.contact)[2]).toMatchObject({ "@type": "ContactPage", about: orgRef });
  });

  it("points the product pages, guides, FAQs, articles and the study at their product", () => {
    const about = (path: string) => graphOf(path)[2]!.about;
    for (const path of [
      routes.coral,
      routes.coralGuide,
      routes.coralFaq,
      routes.pricing,
      routes.caseStudyCoralDevCluster,
      routes.docsInstallHelm,
      routes.coralTroubleshooting,
      routes.aksCostOptimization,
      routes.eksCostOptimization,
      routes.coralWorksWithClusterAutoscaler,
      routes.coralWorksWithKarpenter,
      routes.coralWorksWithNodeAutoProvisioning,
      routes.coralWorksWithKeda,
      routes.coralWorksWithHelm,
      routes.coralWorksWithTerraform,
    ]) {
      expect(about(path), path).toEqual({ "@id": "https://zoorik.com/coral#software" });
    }
    for (const path of [
      routes.amoeba,
      routes.amoebaGuide,
      routes.amoebaFaq,
      routes.caseStudyAmoebaLabVms,
      routes.amoebaTroubleshooting,
      routes.azureManagedDiskCostOptimization,
      routes.ebsCostOptimization,
    ]) {
      expect(about(path), path).toEqual({ "@id": "https://zoorik.com/amoeba#software" });
    }
    /* An article is about its own topic, its h1 before the colon, and mentions the product it names (none when it
       is about both). */
    for (const article of learnArticles) {
      const node = graphOf(articleRoute(article))[2]!;
      expect(node.about, article.slug).toEqual({
        "@type": "Thing",
        name: article.h1.split(":")[0]!.trim(),
      });
      expect(node.mentions, article.slug).toEqual(
        article.product === "both"
          ? undefined
          : { "@id": `https://zoorik.com/${article.product}#software` },
      );
    }
    /* A glossary term too, by the product its page names. */
    for (const term of glossaryTerms) {
      expect(about(termRoute(term)), term.slug).toEqual(
        term.product === "both"
          ? undefined
          : { "@id": `https://zoorik.com/${term.product}#software` },
      );
    }
    for (const path of [
      "/",
      routes.assessment,
      routes.docs,
      routes.learn,
      routes.learnGlossary,
      routes.privacy,
      routes.docsContributing,
      routes.research,
    ]) {
      expect(about(path), path).toBeUndefined();
    }
  });

  it("makes the articles and the studies TechArticles: their dates, their author, with their page's card", async () => {
    const articles = new Map<string, (typeof learnArticles)[number]>(
      learnArticles.map((article) => [articleRoute(article), article]),
    );
    const articlePaths = [
      ...articles.keys(),
      ...Object.keys(designPages).filter((path) => designPage(path as DesignPath).article),
      routes.caseStudyAmoebaLabVms,
    ] as string[];
    for (const { path, url, lastModified } of listed) {
      const found = ofType(graphOf(path), "TechArticle");
      if (!articlePaths.includes(path)) {
        expect(found, path).toHaveLength(0);
        continue;
      }
      const [node] = found;
      const { metadata } = await pageAt(path);
      const card = (metadata?.openGraph?.images as readonly { url: string }[])[0]!;
      expect(node, path).toMatchObject({
        "@id": `${url}#article`,
        mainEntityOfPage: { "@id": `${url}#webpage` },
        dateModified: lastModified,
        publisher: orgRef,
        image: `https://zoorik.com${card.url}`,
      });
      expect(node!.about, path).toEqual(graphOf(path)[2]!.about);
      const article = articles.get(path);
      if (!article) {
        /* An article of the design, as its line in the list dates and signs it. */
        const line = path in designPages ? designPage(path as DesignPath) : undefined;
        if (line)
          expect(node, path).toMatchObject({
            headline: line.heading,
            datePublished: line.article!.published,
            author: line.article!.author ? { name: authors[line.article!.author].name } : orgRef,
          });
        continue;
      }
      /* Published and updated as the article's file dates it; its card is the one its page shows. */
      expect(node, path).toMatchObject({
        headline: article.h1,
        datePublished: article.published,
        dateModified: article.updated,
        image: `https://zoorik.com${articleCard(article).url}`,
      });
      /* Zoorik, or the person it is published under: their LinkedIn profile where they have one, and Zoorik as
         their employer unless they are a guest. */
      const author = articleAuthor(article);
      expect(node!.author, path).toEqual(
        author
          ? {
              "@type": "Person",
              name: author.name,
              jobTitle: authorJob(author.role).jobTitle,
              ...(author.linkedin ? { url: author.linkedin } : {}),
              ...worksForOf(author),
            }
          : orgRef,
      );
    }
    /* Published on the day the study prints; modified on the day its content last changed. */
    const [amoeba] = ofType(graphOf(routes.caseStudyAmoebaLabVms), "TechArticle");
    expect(amoeba).toMatchObject({
      headline: "How Amoeba rightsized our own lab VM’s btrfs pool by 25%",
      datePublished: "2026-10-19",
      dateModified: "2026-11-03",
      image: "https://zoorik.com/og/pages/value-lab-amoeba-lab-vms.png",
    });
    expect(orgRef).toEqual({ "@id": "https://zoorik.com/#organization" });
  });

  it("takes an author's job title alone from the byline's role, and the employer it names", () => {
    expect(authorJob("Software development manager, Zoorik · 11 years’ experience")).toEqual({
      jobTitle: "Software development manager",
    });
    expect(authorJob("Backend engineer, Zoorik")).toEqual({ jobTitle: "Backend engineer" });
    expect(authorJob("Guest author · SDE II")).toEqual({ jobTitle: "SDE II" });
    expect(authorJob("Guest author · Senior software engineer at Fivetran")).toEqual({
      jobTitle: "Senior software engineer",
      employer: "Fivetran",
    });
    for (const author of Object.values(authors)) {
      expect(authorJob(author.role).jobTitle, author.name).not.toMatch(
        /Guest author|Zoorik|experience/,
      );
    }
  });

  it("writes an article's author as a person: no employer for a guest whose byline names none, no address without a profile", async () => {
    const [base] = learnArticles;
    const guest = Object.entries(authors).find(([, author]) => author.guest && author.linkedin)!;
    const bare = Object.entries(authors).find(([, author]) => !author.linkedin)!;
    vi.resetModules();
    vi.doMock("@/content/learn/articles.generated", () => ({
      articleFiles: [guest, bare].map(([key]) => ({
        file: `by-${key}`,
        article: { ...base, slug: `by-${key}`, author: key },
      })),
    }));
    try {
      const { pageStructuredData: fresh } = await import("./structured-data");
      const authorOf = (key: string) =>
        ofType(fresh(learnPath(`by-${key}`))["@graph"] as readonly Node[], "TechArticle")[0]!
          .author;
      for (const [key, author] of [guest, bare]) {
        expect(authorOf(key), key).toEqual({
          "@type": "Person",
          name: author.name,
          jobTitle: authorJob(author.role).jobTitle,
          ...(author.linkedin ? { url: author.linkedin } : {}),
          ...worksForOf(author),
        });
      }
      expect(authorOf(guest[0])).not.toHaveProperty("worksFor");
      expect(authorOf(bare[0])).not.toHaveProperty("url");
    } finally {
      vi.doUnmock("@/content/learn/articles.generated");
      vi.resetModules();
    }
  });

  it("makes each glossary term a DefinedTerm in the glossary's set, and the glossary's hub that set", () => {
    const hubUrl = "https://zoorik.com/learn/glossary";
    const set = {
      "@type": "DefinedTermSet",
      "@id": `${hubUrl}#terms`,
      name: "Cloud computing terms",
      url: hubUrl,
    };
    expect(glossaryPage.hero.title).toBe(set.name);
    for (const term of glossaryTerms) {
      const url = `https://zoorik.com${termRoute(term)}`;
      const nodes = graphOf(termRoute(term));
      expect(ofType(nodes, "DefinedTermSet"), term.slug).toHaveLength(0);
      const [node, ...more] = ofType(nodes, "DefinedTerm");
      expect(more, term.slug).toHaveLength(0);
      expect(node, term.slug).toEqual({
        "@type": "DefinedTerm",
        "@id": `${url}#term`,
        name: termName(term),
        description: term.card,
        url,
        inDefinedTermSet: set,
        mainEntityOfPage: { "@id": `${url}#webpage` },
      });
      /* Its page carries the days the term was published and last changed, as its Updated line prints the later. */
      expect(ofType(nodes, "WebPage")[0], term.slug).toMatchObject({
        "@id": `${url}#webpage`,
        datePublished: term.published,
        dateModified: term.updated,
      });
      /* Its name is the term's words without the other names in brackets at its end ("Egress cost (data transfer,
         bandwidth)" is named "Egress cost"), and its description the definition's opening. */
      expect(node!.name, term.slug).not.toMatch(/\)\s*$/);
      expect(node!.description, term.slug).toMatch(/[.?!]$/);
    }
    const hub = graphOf(routes.learnGlossary);
    expect(hub.map((node) => node["@type"])).toEqual([
      "Organization",
      "WebSite",
      "CollectionPage",
      "BreadcrumbList",
      "DefinedTermSet",
    ]);
    expect(ofType(hub, "DefinedTermSet")[0]).toEqual({
      ...set,
      description: glossaryPage.meta.description,
      hasDefinedTerm: glossaryTerms.map((term) => ({
        "@type": "DefinedTerm",
        "@id": `https://zoorik.com${termRoute(term)}#term`,
        name: termName(term),
        url: `https://zoorik.com${termRoute(term)}`,
      })),
      mainEntityOfPage: { "@id": `${hubUrl}#webpage` },
    });
    /* No other page carries a term or a set, and no other page node a date. */
    for (const { path } of listed) {
      if (path === routes.learnGlossary || path.startsWith(`${routes.learnGlossary}/`)) continue;
      expect(ofType(graphOf(path), "DefinedTerm"), path).toHaveLength(0);
      expect(ofType(graphOf(path), "DefinedTermSet"), path).toHaveLength(0);
      expect(graphOf(path)[2], path).not.toHaveProperty("datePublished");
    }
  });

  it("carries an app in full only on the home and product pages", () => {
    for (const { path } of listed) {
      const apps = ofType(graphOf(path), "SoftwareApplication").length;
      expect(apps, path).toBe(["/", routes.coral, routes.amoeba].includes(path) ? 1 : 0);
    }
  });

  it("claims no price, rating or review, and no FAQ, how-to or site search", () => {
    const json = JSON.stringify(listed.map(({ path }) => pageStructuredData(path)));
    for (const key of ["offers", "price", "aggregateRating", "review", "potentialAction"]) {
      expect(json).not.toContain(`"${key}"`);
    }
    for (const type of ["FAQPage", "HowTo", "SearchAction", "Offer", "Review", "AggregateRating"]) {
      expect(json).not.toContain(`"${type}"`);
    }
  });
});
