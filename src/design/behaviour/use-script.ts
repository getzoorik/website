"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    /** Set once a page's script runs. Until then the page stands as it was sent. */
    ZPage?: boolean;
  }
}

const started = new Set<() => void>();

/**
 * Starts a script of the page once, after React has taken the page over: the scripts work on the page's own elements
 * and React never draws them again. React runs an effect twice in development, so a started script is remembered.
 *
 * A script that fails must not take the page with it: the page stays, in its plain form if nothing else runs on it.
 */
export function useScript(start: () => void): void {
  useEffect(() => {
    if (started.has(start)) return;
    started.add(start);
    const { classList } = document.documentElement;
    classList.add("js");
    try {
      start();
      window.ZPage = true;
    } catch (error) {
      if (!window.ZPage) {
        classList.remove("js");
        /* the plain page shows the film with the browser's own controls */
        document.querySelectorAll("video").forEach((film) => {
          film.controls = true;
        });
      }
      console.error(error);
    }
  }, [start]);
}
