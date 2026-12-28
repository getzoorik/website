import type { Metadata } from "next";
import { IBM_Plex_Mono, Inter } from "next/font/google";
import type { ReactNode } from "react";

import { Clarity } from "@/components/analytics/clarity";
import { GoogleTag } from "@/components/analytics/google-tag";
import { site } from "@/config/site";
import { baseOpenGraph, baseTwitter } from "@/config/social";

/**
 * The two faces every page uses; the design's headings add a third in their own layout.
 *
 * next/font downloads them at build time and serves them from our own origin, so no third party stands on the way to
 * the first picture. It gives each family a hashed name: a style must name the variables below, never "Inter".
 *
 * Inter is the variable font: the first design sets it at 450 too, which the static weights do not have.
 */
const inter = Inter({
  subsets: ["latin"],
  weight: "variable",
  display: "swap",
  variable: "--font-inter",
});

/* Not preloaded: only commands and names in code are set in it, and it loads where one stands. */
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  preload: false,
  variable: "--font-plex-mono",
});

/* 🔴 NO `alternates` HERE. Metadata is inherited, so a layout canonical would land
   on /login and on the 404 page. Each indexed page sets its own. */
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: site.titleTemplate },
  description: site.description,
  /* Index and follow, with a large image preview and no cap on a snippet's length. A
     noindex page sets its own robots: /login, /signup and the 404. */
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  openGraph: baseOpenGraph,
  twitter: baseTwitter,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    /* The font variables stand on <html>, where the styles read them. `suppressHydrationWarning` is for the scripts
       that mark <html> before React takes the page over; it covers this element's own attributes only. */
    <html lang="en" className={`${inter.variable} ${plexMono.variable}`} suppressHydrationWarning>
      <body>
        {children}
        {/* In every page, the sign-in and the 404 included. Each snippet does nothing
            anywhere but zoorik.com, nothing on the two sign-in pages, and nothing
            before the page has loaded. */}
        <Clarity />
        <GoogleTag />
      </body>
    </html>
  );
}
