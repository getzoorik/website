import {
  artifactHubOrg,
  crunchbaseProfile,
  f6sCompany,
  g2Coral,
  g2Seller,
  gravatarProfile,
  huggingFaceOrg,
  instagramProfile,
  saasBrowserProfile,
  tracxnCompany,
  tracxnLegalEntity,
  wellfoundCompany,
  wikidataEntity,
} from "@/config/entity";
import { openSourceLinks } from "@/config/open-source";
import { liveListings, storeProfiles } from "@/config/marketplaces";
import {
  amoebaDocs,
  calendarUrl,
  contactEmail,
  homeUrl,
  pageTitle,
  routes,
  site,
} from "@/config/site";
import { cardFor } from "@/config/social";
import { cin, registeredOffice } from "@/content/about";
import { amoebaFaqPage } from "@/content/amoeba-faq";
import { amoebaGuide } from "@/content/amoeba-guide";
import { amoebaPageContent } from "@/content/amoeba-page";
import { authors, type Author } from "@/content/authors";
import { diskCalculator } from "@/content/calculators";
import { amoebaStudy, amoebaStudyLastUpdated, caseStudiesHub } from "@/content/case-studies";
import { cloudPages } from "@/content/cloud-pages";
import { footerColumns, socialProfiles, type FooterSocialPlatform } from "@/content/footer";
import { alternativesPages, versusPages, versusRoute } from "@/content/learn-compare";
import type { Article } from "@/content/learn/article";
import { glossaryPage, glossaryTerms, termName, termRoute } from "@/content/learn/glossary";
import type { GlossaryTerm } from "@/content/learn/glossary-term";
import { articleAuthor, articleCard, articleRoute, learnArticles } from "@/content/learn/published";
import { memberships } from "@/content/memberships";
import { openSourceGuides, type OpenSourceGuide } from "@/content/open-source";
import { platformLabel, products, type ProductId } from "@/content/products";
import { statusPage } from "@/content/status";
import { topicPages } from "@/content/topic-pages";
import { troubleshootingGuides } from "@/content/troubleshooting";
import { changed, designPage, designPages, type DesignPath } from "@/design/pages";
import { isoDay } from "@/lib/content-date";

/**
 * The structured data search engines read: one JSON-LD graph per indexed page.
 * Every graph has the organisation, the site, the page itself and, below the
 * home page, its breadcrumb trail; the home and product pages add their app, and
 * the articles and the studies a TechArticle; a glossary term its DefinedTerm, and
 * the glossary's hub its DefinedTermSet.
 * Built only from constants the pages already print.
 *
 * 🔴 NO offers, price, aggregateRating OR review: there are no ratings, so the
 * apps are not eligible for the software-app rich result. That is expected. No FAQPage,
 * HowTo or SearchAction either.
 *
 * Only the home and product pages carry an app in full. Elsewhere a page points
 * at its product by `@id` alone, so a test of that page finds no app it would
 * fault for having no price.
 */

const organizationId = `${site.url}/#organization`;
const websiteId = `${site.url}/#website`;

const ref = (id: string) => ({ "@id": id }) as const;

/** A path's address: the home page's with its slash (`homeUrl`), every other one as the sitemap prints it. */
const pageUrl = (path: string): string => (path === "/" ? homeUrl : `${site.url}${path}`);

const appId = (product: ProductId): string => `${pageUrl(routes[product])}#software`;

/** The sign of the logo on its charcoal tile. A new picture gets a new file name, so a cached copy is never the old one. */
export const brandLogo = {
  path: "/brand/zoorik-icon-charcoal-1024.png",
  width: 1024,
  height: 1024,
} as const;

/** The operating systems among a product's platforms; AKS and EKS are not ones. */
const amoebaOperatingSystems = amoebaPageContent.what.runsOn.platforms
  .filter((platform) => platform === "windows" || platform === "linux")
  .map((platform) => platformLabel[platform])
  .join(", ");

/** The footer's profiles `sameAs` leaves out: a profile confirms who Zoorik is only once it carries something. */
const EMPTY_PROFILES: readonly FooterSocialPlatform[] = ["bluesky", "substack"];

/**
 * Zoorik, with the facts /about prints (`about.ts`): the registered office, the
 * CIN, the address and the calendar to reach it by, and the logo. Its
 * alternateName "Zoorik Cloud" is on this node alone: the WebSite node has none,
 * as Google reads the site's name there. `sameAs` is every profile with content,
 * and the Wikidata entry, which names zoorik.com as the official website, so a
 * search engine can tell this Zoorik from the others. It is `memberOf` each
 * program /about lists (`memberships.ts`). No founder and no founding date:
 * /about names neither.
 */
export const organization = {
  "@type": "Organization",
  "@id": organizationId,
  name: site.name,
  legalName: site.legalName,
  alternateName: "Zoorik Cloud",
  url: homeUrl,
  logo: {
    "@type": "ImageObject",
    url: `${site.url}${brandLogo.path}`,
    width: brandLogo.width,
    height: brandLogo.height,
  },
  email: contactEmail,
  description: site.description,
  address: {
    "@type": "PostalAddress",
    streetAddress: registeredOffice.street,
    addressLocality: registeredOffice.locality,
    postalCode: registeredOffice.postalCode,
    addressRegion: registeredOffice.region,
    addressCountry: registeredOffice.country.code,
  },
  identifier: { "@type": "PropertyValue", propertyID: "CIN", value: cin },
  contactPoint: { "@type": "ContactPoint", email: contactEmail, url: calendarUrl },
  knowsAbout: ["Kubernetes cost optimization", "Kubernetes security", "Cloud cost optimization"],
  sameAs: [
    ...socialProfiles
      .filter((link) => !EMPTY_PROFILES.includes(link.platform))
      .map((link) => link.href),
    ...storeProfiles,
    crunchbaseProfile,
    wikidataEntity,
    openSourceLinks.pypiUser,
    openSourceLinks.terraformRegistry,
    instagramProfile,
    artifactHubOrg,
    gravatarProfile,
    huggingFaceOrg,
    wellfoundCompany,
    f6sCompany,
    tracxnCompany,
    tracxnLegalEntity,
    g2Seller,
    saasBrowserProfile,
  ],
  memberOf: memberships.map((membership) => ({
    "@type": "ProgramMembership",
    programName: membership.name,
    url: membership.url,
    hostingOrganization: {
      "@type": "Organization",
      name: membership.host.name,
      url: membership.host.url,
      sameAs: membership.host.wikidata,
    },
  })),
} as const;

const website = {
  "@type": "WebSite",
  "@id": websiteId,
  name: site.name,
  url: homeUrl,
  publisher: ref(organizationId),
} as const;

/** What an app's page and its guide are to each other. */
const helpAt = (path: string) => ({
  "@type": "WebPage",
  "@id": `${pageUrl(path)}#webpage`,
  url: pageUrl(path),
});

/** Zoorik as an app: the platform for AKS and EKS, with the pages that exist about it elsewhere. */
const zoorikApp = {
  "@type": "SoftwareApplication",
  "@id": appId("coral"),
  name: site.name,
  url: pageUrl(routes.coral),
  description: site.description,
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "Kubernetes cost optimization and security",
  featureList: [
    "Cost monitoring",
    "Workload optimization",
    "Node optimization",
    "Vulnerability scanning and patching",
    "Security hardening",
    "Threat protection",
  ],
  softwareHelp: helpAt(routes.coralGuide),
  publisher: ref(organizationId),
  sameAs: [...liveListings("coral"), g2Coral],
} as const;

/** Amoeba as an app, from its own page: its guide only while `amoebaDocs` publishes it. */
const amoebaApp = {
  "@type": "SoftwareApplication",
  "@id": appId("amoeba"),
  name: products.amoeba.name,
  alternateName: `${site.name} ${products.amoeba.name}`,
  url: pageUrl(routes.amoeba),
  description: amoebaPageContent.meta.appDescription,
  applicationCategory: "BusinessApplication",
  applicationSubCategory: products.amoeba.category,
  operatingSystem: amoebaOperatingSystems,
  featureList: amoebaPageContent.offerings.map((offering) => offering.label),
  ...(amoebaDocs ? { softwareHelp: helpAt(routes.amoebaGuide) } : {}),
  publisher: ref(organizationId),
  sameAs: liveListings("amoeba"),
} as const;

const apps = { coral: zoorikApp, amoeba: amoebaApp } as const;

/** A step of a breadcrumb trail. */
interface Crumb {
  readonly name: string;
  readonly path: string;
}

/** A page and its place in the site, from the same constants its metadata reads. */
interface PageEntry {
  readonly kind: "WebPage" | "CollectionPage" | "AboutPage" | "ContactPage";
  /** The page's `<title>`, as the page prints it. */
  readonly name: string;
  readonly description: string;
  /** The steps after the home page, this page last. The home page has none. */
  readonly trail: readonly Crumb[];
  /** What the page is about: its product, or the organisation (/about, /careers). */
  readonly about?: ProductId | "organization";
  /**
   * A Learn article's own topic, from its h1 ("OOMKilled exit code 137"). The page and the article are then about
   * that topic, and only mention the product in `about`.
   */
  readonly subject?: string;
  /** The app the page carries in full: its product's own page, and the home page. */
  readonly app?: ProductId;
  readonly article?: {
    readonly headline: string;
    /**
     * The person it is published under, where it is not Zoorik alone: their LinkedIn profile where they have one,
     * and Zoorik as their employer unless they are a guest.
     */
    readonly author?: {
      readonly name: string;
      readonly jobTitle: string;
      readonly url?: string;
      readonly worksForZoorik: boolean;
      /** A guest's employer, where their byline names one. */
      readonly employer?: string;
    };
    /** The day it was published, as an ISO day. */
    readonly published?: string;
    /** The day it last changed (a Learn article's `updated`), or the published one where that is all it has. */
    readonly modified: string;
    /** The page's share card. */
    readonly image: { readonly url: string };
  };
  /**
   * A glossary term's page: the term, by its name, and its definition's first sentence; and the days it was
   * published and last changed, as ISO days, which its page's node carries.
   */
  readonly term?: {
    readonly name: string;
    readonly description: string;
    readonly published: string;
    readonly updated: string;
  };
  /** The glossary's hub: the set every term is in. */
  readonly termSet?: true;
}

/** A page's printed `<title>`: through the layout's template. */
const titled = pageTitle;

const isDesignPath = (path: string): path is DesignPath => path in designPages;

/** A step by its page's name: the heading of a page of the design, else the footer's name for it ("Amoeba guide"). */
function step(path: string): Crumb {
  if (isDesignPath(path)) return { name: designPage(path).heading, path };
  const link = footerColumns.flatMap((column) => column.links).find((l) => l.href === path);
  if (!link) throw new Error(`structured data: no footer link names ${path}`);
  return { name: link.label, path };
}

/**
 * A guide in the docs frame, an install or contributing guide or a troubleshooting page: the Docs step, then the
 * guide by its h1; about its product (Coral, unless it names another), or about neither (`about: null`, Contributing).
 */
function osGuideEntry(
  guide: OpenSourceGuide,
  about: ProductId | null = guide.product ?? "coral",
): PageEntry {
  return {
    kind: "WebPage",
    name: titled(guide.meta.title),
    description: guide.meta.description,
    trail: [step(routes.docs), { name: guide.hero.title, path: guide.route }],
    ...(about ? { about } : {}),
  };
}

/**
 * A byline's role as a job title alone, and the employer it names: "Guest author · SDE II at Expedia" is "SDE II" at
 * Expedia, "Software development manager, Zoorik · 11 years’ experience" is "Software development manager". The byline
 * keeps its words; the structured data takes the title, and Zoorik or the named employer as `worksFor`.
 */
export function authorJob(role: string): { readonly jobTitle: string; readonly employer?: string } {
  const plain = role
    .replace(/^Guest author · /, "")
    .replace(/ · \d+ years’ experience$/, "")
    .replace(/, Zoorik$/, "");
  const at = plain.match(/^(.+?)(?: at |, )(.+)$/);
  return at ? { jobTitle: at[1]!, employer: at[2]! } : { jobTitle: plain };
}

/** The person an article is published under: their job, their LinkedIn profile, and Zoorik or the employer they name. */
function personOf(author: Author): NonNullable<NonNullable<PageEntry["article"]>["author"]> {
  const job = authorJob(author.role);
  return {
    name: author.name,
    jobTitle: job.jobTitle,
    ...(author.linkedin ? { url: author.linkedin } : {}),
    worksForZoorik: !author.guest,
    ...(author.guest && job.employer ? { employer: job.employer } : {}),
  };
}

/**
 * A Learn article: its h1 as the headline, its published and updated days, its
 * own topic (its h1 before the colon) with the product it mentions (none for an
 * article about both), the card its page shows, and its author where it is
 * published under a person.
 */
function articleEntry(article: Article): PageEntry {
  const author = articleAuthor(article);
  return {
    kind: "WebPage",
    name: titled(article.title),
    description: article.meta,
    trail: [step(routes.learn), { name: article.h1, path: articleRoute(article) }],
    ...(article.product === "both" ? {} : { about: article.product }),
    subject: article.h1.split(":")[0]!.trim(),
    article: {
      headline: article.h1,
      published: article.published,
      modified: article.updated,
      image: articleCard(article),
      ...(author ? { author: personOf(author) } : {}),
    },
  };
}

/** The pages between the home page and one of the design, then the page itself. */
function trailTo(path: string): readonly Crumb[] {
  const above = isDesignPath(path) ? designPage(path).under : undefined;
  return [...(above ? trailTo(above) : []), path === routes.valueLab ? valueLabStep : step(path)];
}

/**
 * A page of the design, from its line in the list. A signed article is about its own topic and mentions the product;
 * the study on our own cluster is about the product.
 */
function designEntry(path: DesignPath): PageEntry {
  const page = designPage(path);
  const author = page.article?.author;
  return {
    kind: page.kind ?? "WebPage",
    name: titled(page.title),
    description: page.description,
    trail: trailTo(path),
    ...(page.about ? { about: page.about === "company" ? "organization" : "coral" } : {}),
    ...(path === routes.coral ? { app: "coral" } : {}),
    ...(author ? { subject: page.heading, about: "coral" } : {}),
    ...(page.article
      ? {
          article: {
            headline: page.heading,
            published: page.article.published,
            modified: page.updated ?? changed,
            image: cardFor(path),
            ...(author ? { author: personOf(authors[author]) } : {}),
          },
        }
      : {}),
  };
}

/** Value Lab's step in a study's trail: the hub, by its own name. The footer links each study, not the hub. */
const valueLabStep: Crumb = { name: caseStudiesHub.meta.title, path: routes.valueLab };

/** The glossary's step in a term's trail: the hub, by the name its terms' trail gives it. */
const glossaryStep: Crumb = { name: glossaryPage.crumb, path: routes.learnGlossary };

/**
 * A glossary term: Learn, the glossary, then the term by its h1; the product it names (none for a term about both);
 * and the term itself, by its name and its definition's first sentence.
 */
function termEntry(term: GlossaryTerm): PageEntry {
  return {
    kind: "WebPage",
    name: titled(term.title),
    description: term.meta,
    trail: [step(routes.learn), glossaryStep, { name: term.h1, path: termRoute(term) }],
    ...(term.product === "both" ? {} : { about: term.product }),
    term: {
      name: termName(term),
      description: term.card,
      published: term.published,
      updated: term.updated,
    },
  };
}

/** The glossary's set: its address and its name, as each term's page points at it and the hub draws it whole. */
const termSetId = `${pageUrl(routes.learnGlossary)}#terms`;
const termSetRef = {
  "@type": "DefinedTermSet",
  "@id": termSetId,
  name: glossaryPage.hero.title,
  url: pageUrl(routes.learnGlossary),
} as const;

const amoebaStudyHeadline = `${amoebaStudy.hero.title} ${amoebaStudy.hero.titleGreen}`;
const amoebaStudyDate = isoDay(amoebaStudy.band.date);
const amoebaStudyModified = isoDay(amoebaStudyLastUpdated);

/** Every indexed page, by its route: the sitemap's list. */
const pages: Readonly<Record<string, PageEntry>> = {
  "/": {
    kind: "WebPage",
    name: site.title,
    description: site.description,
    trail: [],
    app: "coral",
  },
  /* The pages of the design. */
  ...Object.fromEntries(
    Object.keys(designPages).map((path) => [path, designEntry(path as DesignPath)]),
  ),
  [routes.amoeba]: {
    kind: "WebPage",
    name: titled(amoebaPageContent.meta.title),
    description: amoebaPageContent.meta.description,
    trail: [step(routes.amoeba)],
    about: "amoeba",
    app: "amoeba",
  },
  /* Amoeba on each cloud, under its product's page. */
  ...Object.fromEntries(
    cloudPages.map((page) => [
      page.path,
      {
        kind: "WebPage",
        name: titled(page.meta.title),
        description: page.meta.description,
        trail: [step(routes[page.product]), { name: page.hero.title, path: page.path }],
        about: page.product,
      } satisfies PageEntry,
    ]),
  ),
  /* The two Topic pages: a cloud as a whole, about neither product alone. */
  ...Object.fromEntries(
    topicPages.map((page) => [
      page.path,
      {
        kind: "WebPage",
        name: titled(page.meta.title),
        description: page.meta.description,
        trail: [{ name: page.hero.title, path: page.path }],
      } satisfies PageEntry,
    ]),
  ),
  /* Held with the pages while `amoebaDocs` is off: the footer names them only then. */
  ...(amoebaDocs
    ? Object.fromEntries(
        [
          { path: routes.amoebaGuide, meta: amoebaGuide.meta },
          { path: routes.amoebaFaq, meta: amoebaFaqPage.meta },
        ].map(({ path, meta }) => [
          path,
          {
            kind: "WebPage",
            name: titled(meta.title),
            description: meta.description,
            trail: [step(routes.docs), step(path)],
            about: "amoeba",
          } satisfies PageEntry,
        ]),
      )
    : {}),
  /* Every article with a file in the Learn index. */
  ...Object.fromEntries(
    learnArticles.map((article) => [articleRoute(article), articleEntry(article)]),
  ),
  /* The glossary's hub, under Learn, then every published term, from the glossary index. */
  [routes.learnGlossary]: {
    kind: "CollectionPage",
    name: titled(glossaryPage.meta.title),
    description: glossaryPage.meta.description,
    trail: [step(routes.learn), glossaryStep],
    termSet: true,
  },
  ...Object.fromEntries(glossaryTerms.map((term) => [termRoute(term), termEntry(term)])),
  /* The comparison pages under Cloud cost management tools, each by its title; about its product. */
  ...Object.fromEntries(
    [
      ...alternativesPages.map((page) => ({ ...page, path: page.route })),
      ...versusPages.map((page) => ({ ...page, path: versusRoute(page) })),
    ].map((page) => [
      page.path,
      {
        kind: "WebPage",
        name: titled(page.meta.title),
        description: page.meta.description,
        trail: [
          step(routes.cloudCostTools),
          { name: "h1" in page ? page.h1 : page.meta.title, path: page.path },
        ],
        about: page.product,
      } satisfies PageEntry,
    ]),
  ),
  /* The guides under Docs, and Amoeba's troubleshooting, held with its guide and FAQ. */
  [routes.docsInstallHelm]: osGuideEntry(openSourceGuides.helm),
  [routes.docsInstallTerraform]: osGuideEntry(openSourceGuides.terraform),
  [routes.docsContributing]: osGuideEntry(openSourceGuides.contributing, null),
  ...(amoebaDocs
    ? { [routes.amoebaTroubleshooting]: osGuideEntry(troubleshootingGuides.amoeba) }
    : {}),
  /* Value Lab, the case studies' hub. */
  [routes.valueLab]: {
    kind: "CollectionPage",
    name: titled(caseStudiesHub.meta.title),
    description: caseStudiesHub.meta.description,
    trail: [valueLabStep],
  },
  /* The Amoeba study prints one date, "19 October 2026 · Published by Zoorik": published. Its content last changed on
     the sitemap's day (`amoebaStudyLastUpdated`), which a change moves and the printed day does not. */
  [routes.caseStudyAmoebaLabVms]: {
    kind: "WebPage",
    name: titled(amoebaStudy.meta.title),
    description: amoebaStudy.meta.description,
    trail: [valueLabStep, { name: amoebaStudyHeadline, path: amoebaStudy.route }],
    about: "amoeba",
    article: {
      headline: amoebaStudyHeadline,
      published: amoebaStudyDate,
      modified: amoebaStudyModified,
      image: cardFor(routes.caseStudyAmoebaLabVms),
    },
  },
  [routes.status]: {
    kind: "WebPage",
    name: titled(statusPage.meta.title),
    description: statusPage.meta.description,
    trail: [{ name: statusPage.meta.title, path: routes.status }],
    about: "organization",
  },
  [routes.ebsAndAzureDiskPricing]: {
    kind: "WebPage",
    name: titled(diskCalculator.meta.title),
    description: diskCalculator.meta.description,
    trail: [
      step(routes.cloudCostTools),
      { name: diskCalculator.hero.title, path: routes.ebsAndAzureDiskPricing },
    ],
  },
};

/** Each indexed page's printed title, by path: what the footer's "Ask about Zoorik on" questions name a page by. */
export const pageTitles: Readonly<Record<string, string>> = Object.fromEntries(
  Object.entries(pages).map(([path, page]) => [path, page.name]),
);

/** One page's JSON-LD: the organisation, the site, the page, its trail, then its article, term or set, or apps. */
export function pageStructuredData(path: string) {
  const page = pages[path];
  if (!page) throw new Error(`structured data: no entry for ${path}`);
  const url = pageUrl(path);
  const pageId = `${url}#webpage`;
  const trailId = `${url}#breadcrumb`;
  const product =
    page.about === "organization"
      ? ref(organizationId)
      : page.about
        ? ref(appId(page.about))
        : undefined;
  /* A Learn article is about its own topic and mentions its product; every other page is about its product. */
  const about = page.subject ? { "@type": "Thing", name: page.subject } : product;
  const mentions = page.subject ? product : undefined;
  return {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      website,
      {
        "@type": page.kind,
        "@id": pageId,
        url,
        name: page.name,
        description: page.description,
        isPartOf: ref(websiteId),
        ...(page.trail.length > 0 ? { breadcrumb: ref(trailId) } : {}),
        ...(about ? { about } : {}),
        ...(mentions ? { mentions } : {}),
        ...(page.kind === "AboutPage" ? { mainEntity: ref(organizationId) } : {}),
        /* A glossary term's page carries its days, as its Updated line prints the later one. */
        ...(page.term
          ? { datePublished: page.term.published, dateModified: page.term.updated }
          : {}),
      },
      ...(page.trail.length > 0
        ? [
            {
              "@type": "BreadcrumbList",
              "@id": trailId,
              itemListElement: [{ name: site.name, path: "/" }, ...page.trail].map(
                (crumb, index) => ({
                  "@type": "ListItem",
                  position: index + 1,
                  name: crumb.name,
                  item: pageUrl(crumb.path),
                }),
              ),
            },
          ]
        : []),
      ...(page.article
        ? [
            {
              "@type": "TechArticle",
              "@id": `${url}#article`,
              headline: page.article.headline,
              mainEntityOfPage: ref(pageId),
              ...(page.article.published ? { datePublished: page.article.published } : {}),
              dateModified: page.article.modified,
              /* The person, where the article names one (working for Zoorik unless a guest); Zoorik otherwise. */
              author: page.article.author
                ? {
                    "@type": "Person",
                    name: page.article.author.name,
                    jobTitle: page.article.author.jobTitle,
                    ...(page.article.author.url ? { url: page.article.author.url } : {}),
                    ...(page.article.author.worksForZoorik
                      ? { worksFor: ref(organizationId) }
                      : page.article.author.employer
                        ? {
                            worksFor: {
                              "@type": "Organization",
                              name: page.article.author.employer,
                            },
                          }
                        : {}),
                  }
                : ref(organizationId),
              publisher: ref(organizationId),
              ...(about ? { about } : {}),
              ...(mentions ? { mentions } : {}),
              image: `${site.url}${page.article.image.url}`,
            },
          ]
        : []),
      /* A glossary term: its name and definition, in the glossary's set. */
      ...(page.term
        ? [
            {
              "@type": "DefinedTerm",
              "@id": `${url}#term`,
              name: page.term.name,
              description: page.term.description,
              url,
              inDefinedTermSet: termSetRef,
              mainEntityOfPage: ref(pageId),
            },
          ]
        : []),
      /* The glossary's hub: the set, and every published term in it by its name and address, so the set reads whole
         on its own page. */
      ...(page.termSet
        ? [
            {
              ...termSetRef,
              description: page.description,
              hasDefinedTerm: glossaryTerms.map((term) => ({
                "@type": "DefinedTerm",
                "@id": `${pageUrl(termRoute(term))}#term`,
                name: termName(term),
                url: pageUrl(termRoute(term)),
              })),
              mainEntityOfPage: ref(pageId),
            },
          ]
        : []),
      ...(page.app ? [apps[page.app]] : []),
    ],
  } as const;
}
