import type { Metadata } from "next";

import { JsonLd } from "@/components/seo/json-ld";
import { routes } from "@/config/site";
import { pageStructuredData } from "@/config/structured-data";
import { documentMetadata } from "@/features/documents/document-page";
import { AlternativesPage, alternativesPageAt } from "@/features/learn/alternatives-page";

import "@/styles/learn.css";
import "@/styles/article.css";

/**
 * `/cloud-cost-optimization-library/zoorik-alternatives`: Zoorik's alternatives; its old addresses, coral-alternatives
 * under the library, /compare, /cloud-cost-optimization-tools and /learn, 301-redirect here
 * (next.config.ts). Indexed, listed in the sitemap, prerendered at build like every page here, and linked from
 * Cloud cost optimization tools' tiles; it takes the site's default card.
 */
const page = alternativesPageAt(routes.compareCoralAlternatives);

export const metadata: Metadata = documentMetadata(routes.compareCoralAlternatives, page.meta);

export default function CompareCoralAlternatives(): React.JSX.Element {
  return (
    <>
      <JsonLd data={pageStructuredData(routes.compareCoralAlternatives)} />
      <AlternativesPage page={page} />
    </>
  );
}
