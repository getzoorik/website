"use client";

import { start } from "../scripts/live";
import { useScript } from "./use-script";

/** A page that holds one of the home page's pictures. It draws nothing. */
export function LiveScript(): null {
  useScript(start);
  return null;
}
