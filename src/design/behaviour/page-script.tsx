"use client";

import { start } from "../scripts/page";
import { useScript } from "./use-script";

/** Every other page: the bar, copy buttons, switches, filters and the list beside a long text. It draws nothing. */
export function PageScript(): null {
  useScript(start);
  return null;
}
