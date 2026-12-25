import type { Viewport } from "next";
import { Barlow } from "next/font/google";
import type { ReactNode } from "react";

import { FirstPaint } from "@/design/first-paint";

import "@/styles/design/base.css";

/**
 * The pages of the design language: one set of colours, headings in Barlow, everything else in Inter. The pages under
 * `(classic)` keep their own styles; the two never load together, as every link is a full page load.
 */
const barlow = Barlow({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
  variable: "--font-barlow",
});

export const viewport: Viewport = { themeColor: "#FFFFFF" };

export default function DesignLayout({ children }: { children: ReactNode }): React.JSX.Element {
  return (
    <div className={`design ${barlow.variable}`}>
      <FirstPaint />
      {children}
    </div>
  );
}
