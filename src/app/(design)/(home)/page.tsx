import type { Metadata } from "next";

import { homeUrl, site } from "@/config/site";
import { baseOpenGraph } from "@/config/social";
import { HomeScript } from "@/design/behaviour/home-script";
import { Action, Articles, Cost, FirstScreen, Safe, Saved, Security, Start } from "@/design/home";
import { Close, WorksWith } from "@/design/kit";
import { Shell } from "@/design/shell";

import "@/styles/design/site.css";
import "@/styles/design/windows.css";

/* No `alternates` and no og:url here: Next prints the root as "https://zoorik.com", without its slash, so the page
   draws both tags itself, with `homeUrl` (React places them in <head>). The sitemap and the structured data print the
   same string. The title is the layout's own, which a page in the root segment takes as it is. */
export const metadata: Metadata = {
  title: { absolute: site.title },
  description: site.description,
  openGraph: { ...baseOpenGraph, title: site.title, description: site.description },
};

export default function HomePage(): React.JSX.Element {
  return (
    <>
      <link rel="canonical" href={homeUrl} />
      <meta property="og:url" content={homeUrl} />
      <Shell path="/" script={<HomeScript />}>
        <FirstScreen />
        <Cost />
        <Security />
        <Action />
        <Saved />
        <WorksWith />
        <Safe />
        <Start />
        <Articles />
        <Close />
      </Shell>
    </>
  );
}
