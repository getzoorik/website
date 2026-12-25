import type { MetadataRoute } from "next";

import { amoebaDocs, homeUrl, routes, site } from "@/config/site";
import { amoebaFaqPage } from "@/content/amoeba-faq";
import { amoebaGuide } from "@/content/amoeba-guide";
import { amoebaPageLastUpdated } from "@/content/amoeba-page";
import { calculatorsLastUpdated } from "@/content/calculators";
import { amoebaStudyLastUpdated, caseStudiesHubLastUpdated } from "@/content/case-studies";
import { cloudPages } from "@/content/cloud-pages";
import {
  alternativesLastUpdated,
  alternativesPages,
  learnCompareLastUpdated,
  versusPages,
  versusRoute,
} from "@/content/learn-compare";
import { glossaryPage, glossaryTerms, termRoute } from "@/content/learn/glossary";
import { articleRoute, learnArticles } from "@/content/learn/published";
import { openSourceGuides, openSourceUpdated } from "@/content/open-source";
import { statusUpdated } from "@/content/status";
import { topicPages } from "@/content/topic-pages";
import { troubleshootingGuides, troubleshootingUpdated } from "@/content/troubleshooting";
import { changed, designPage, designPages, type DesignPath } from "@/design/pages";
import { isoDay } from "@/lib/content-date";

/** The later of a hub's own day and the days of what it lists: a new entry changes the hub too. */
const latest = (own: string, days: readonly string[]): string =>
  days.reduce((day, other) => (other > day ? other : day), own);

/**
 * Every indexed page with the day its content last changed, never the build's: the home page, the pages of the design
 * in their list's order, then the pages that keep the first design. Each day comes from the page's own content, so
 * whoever changes a page moves its day in the same change. A held page answers 404 and is not listed.
 */
const days: readonly (readonly [path: string, day: string])[] = [
  ...Object.keys(designPages).map(
    (path) => [path, designPage(path as DesignPath).updated ?? changed] as const,
  ),
  ...learnArticles.map((article) => [articleRoute(article), article.updated] as const),
  [
    routes.learnGlossary,
    latest(
      isoDay(glossaryPage.updated),
      glossaryTerms.map((term) => term.updated),
    ),
  ],
  ...glossaryTerms.map((term) => [termRoute(term), term.updated] as const),
  ...topicPages.map((page) => [page.path, isoDay(page.lastUpdated)] as const),
  [routes.docsInstallHelm, isoDay(openSourceGuides.helm.updated ?? openSourceUpdated)],
  [routes.docsInstallTerraform, isoDay(openSourceUpdated)],
  [routes.docsContributing, isoDay(openSourceUpdated)],
  ...alternativesPages.map((page) => [page.route, isoDay(alternativesLastUpdated)] as const),
  ...versusPages.map(
    (page) => [versusRoute(page), isoDay(page.lastUpdated ?? learnCompareLastUpdated)] as const,
  ),
  [routes.valueLab, isoDay(caseStudiesHubLastUpdated)],
  [routes.amoeba, isoDay(amoebaPageLastUpdated)],
  ...cloudPages.map((page) => [page.path, isoDay(page.lastUpdated)] as const),
  ...(amoebaDocs
    ? ([
        [routes.amoebaGuide, isoDay(amoebaGuide.updated)],
        [routes.amoebaFaq, isoDay(amoebaFaqPage.updated)],
        [
          routes.amoebaTroubleshooting,
          isoDay(troubleshootingGuides.amoeba.updated ?? troubleshootingUpdated),
        ],
      ] as const)
    : []),
  [routes.caseStudyAmoebaLabVms, isoDay(amoebaStudyLastUpdated)],
  [routes.ebsAndAzureDiskPricing, isoDay(calculatorsLastUpdated)],
  [routes.status, isoDay(statusUpdated)],
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: homeUrl, lastModified: changed },
    ...days.map(([path, lastModified]) => ({ url: `${site.url}${path}`, lastModified })),
  ];
}
