import type { ReactNode } from "react";

import "@/styles/design/site.css";
import "@/styles/design/windows.css";
import "@/styles/design/pages.css";

/** Every page of the design but the home page and the sign-in pages: the home page's styles, then the pages' own. */
export default function PagesLayout({ children }: { children: ReactNode }): ReactNode {
  return children;
}
