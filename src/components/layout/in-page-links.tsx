"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

import { keepsHash } from "@/config/site";

/**
 * In-page links keep the address bar clean. One page, one URL.
 *
 * A click on an in-page link scrolls to the section and the hash never lands in
 * the location, so the address people copy, bookmark and share is the page's
 * own. A link that arrives with a hash from somewhere else scrolls once, then
 * drops it.
 *
 * ─── ONE DELEGATED LISTENER, NOT AN onClick ON EVERY ANCHOR ────────────────
 * The in-page anchors are spread across the pages and take their hrefs from
 * content modules, so a handler per anchor would turn server components into
 * client ones, and would still miss the next anchor somebody adds. Delegating
 * from `document` is one place.
 *
 * ─── THE ANCHORS STAY ANCHORS ──────────────────────────────────────────────
 * Nothing here replaces `<a href="#...">` with a button. The href is what makes
 * the link right-clickable, what a crawler follows to find the section, and
 * what still works with this script blocked. This is an enhancement on top of
 * markup that is already correct, not the mechanism the navigation depends on.
 *
 * ─── AND IT DOES NOT RE-SCROLL AN INBOUND HASH ─────────────────────────────
 * An effect runs after both the browser's fragment scroll (on a full load) and
 * the router's (on a client-side navigation: a layout effect, and this is a
 * passive one), so by the time this code sees the hash the reader is already in
 * the right place. A second scroll loses the position the first one got right.
 *
 * ─── AND THE LONG DOCUMENTS KEEP THEIR HASH ────────────────────────────────
 * On the long documents (`keepsHash`) a reader shares the section they are
 * reading. There a click scrolls the same way and then WRITES `#id` to the
 * address, and an inbound hash is left where it is: the browser's own fragment
 * scroll has already landed it under the bar (the sections carry
 * `scroll-margin-top`). Still `replaceState`, so Back leaves the page rather
 * than walking back through the contents.
 */
export function InPageLinks(): null {
  /* 🔴 NOT A BARE MOUNT EFFECT. The layout — and so this component — SURVIVES a
     client-side navigation, so a mount-only effect would clean the hash on a
     full page load and never again. The pathname is the signal that a new page
     has arrived. */
  const pathname = usePathname();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    /* `/docs/contributing/` and `/docs/contributing` are one page. */
    const here = (pathname ?? window.location.pathname).replace(/(.)\/$/, "$1");
    const keepHash = keepsHash(here);

    /* Drop the hash without navigating. `replaceState` rather than `pushState`
       so the Back button still leaves the site instead of walking a reader back
       through every section they scrolled to. */
    const dropHash = () => {
      if (keepHash || !window.location.hash) return;
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    };

    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;
      /* A modified click is a request to open elsewhere, and a handler that
         already called preventDefault has its own plan. */
      if (
        event.defaultPrevented ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;

      const id = anchor.getAttribute("href")!.slice(1);
      /* A bare `#` points nowhere. Left alone it scrolls the reader to the top
         of the page for no reason and writes a `#` to the address bar. */
      if (!id) {
        event.preventDefault();
        return;
      }

      const section = document.getElementById(id);
      /* An id that is not on this page is not ours to intercept — let the
         browser do whatever it does with a broken fragment. */
      if (!section) return;

      event.preventDefault();
      /* A jump of more than two screens lands at once: a smooth scroll that far
         runs past a second, and interface motion should stay well under that. */
      const far = Math.abs(section.getBoundingClientRect().top) > 2 * window.innerHeight;
      section.scrollIntoView({ behavior: reduced || far ? "auto" : "smooth", block: "start" });
      /* 🔴 AND MOVE FOCUS. Following a hash natively moves focus to the target;
         intercepting the click takes that away, so a keyboard reader would land
         with focus still on the link. `tabindex="-1"` makes the section
         focusable WITHOUT putting it in the tab order, and `preventScroll`
         stops the focus call from jumping the page the smooth scroll is still
         animating. */
      section.tabIndex = -1;
      section.focus({ preventScroll: true });
      if (keepHash) {
        window.history.replaceState(
          null,
          "",
          `${window.location.pathname}${window.location.search}#${id}`,
        );
      } else {
        dropHash();
      }
    };

    document.addEventListener("click", onClick);

    /* A hash that arrived from somewhere else: the browser or the router has
       already scrolled to it, and all that is left is to take it out of the
       address bar. */
    dropHash();

    return () => document.removeEventListener("click", onClick);
  }, [pathname]);

  return null;
}
