import type { JSX, ReactNode } from "react";

import { JsonLd } from "@/components/seo/json-ld";
import { pageStructuredData } from "@/config/structured-data";

import { Footer } from "./footer";
import { Header } from "./header";
import { Sprite } from "./icons";

/**
 * The frame of every page: the icons, the bar, the page and the footer. `script` is what moves on the page.
 *
 * Every link of the site is a plain anchor, so each page is a full load. The pages of the design and the others have
 * styles of their own, and a full load is what keeps the two apart.
 */
export function Shell({
  path,
  script,
  children,
}: {
  path: string;
  script: ReactNode;
  children: ReactNode;
}): JSX.Element {
  return (
    <>
      <JsonLd data={pageStructuredData(path)} />
      <Sprite />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header current={path} />
      <main id="main">{children}</main>
      <Footer current={path} />
      {script}
    </>
  );
}
