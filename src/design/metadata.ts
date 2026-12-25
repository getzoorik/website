import type { Metadata } from "next";

import { pageTitle } from "@/config/site";
import { pageOpenGraph } from "@/config/social";

import { designPage, type DesignPath } from "./pages";

/** A page's metadata, from its line in the list of pages: title, description, canonical address and share card. */
export function pageMetadata(path: DesignPath): Metadata {
  const { title, description } = designPage(path);
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: pageOpenGraph(path, { title: pageTitle(title), description }),
  };
}
