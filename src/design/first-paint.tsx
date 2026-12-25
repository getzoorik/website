import type { JSX } from "react";

/*
 * Runs while the page is read, before its first picture: with scripting on, the page is drawn for its scripts (the
 * switches and the pinned pictures). If no script has started four seconds after everything was loaded, the page goes
 * back to its plain form, where everything can be read without one. A slow connection alone does not do that: the page
 * would change under the reader, and once more when the scripts arrive.
 */
const FIRST =
  '(function(r){r.classList.add("js");function plain(){window.ZPage||r.classList.remove("js")}addEventListener("load",function(){setTimeout(plain,4000)});setTimeout(plain,20000)})(document.documentElement)';

export function FirstPaint(): JSX.Element {
  return <script dangerouslySetInnerHTML={{ __html: FIRST }} />;
}
