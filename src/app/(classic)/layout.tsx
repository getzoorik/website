import type { Viewport } from "next";
import type { ReactNode } from "react";

import { InPageLinks } from "@/components/layout/in-page-links";

import "./globals.css";

/** The brand navy, the ground these pages open on. */
export const viewport: Viewport = { themeColor: "#070F52" };

/**
 * The pages that keep the site's first design. Their styles load here and nowhere else.
 *
 * `InPageLinks` is for all of them, not for one: on these pages an in-page anchor never writes to the address bar. It
 * renders nothing.
 */
export default function ClassicLayout({ children }: { children: ReactNode }): React.JSX.Element {
  return (
    <>
      <InPageLinks />
      {children}
    </>
  );
}
