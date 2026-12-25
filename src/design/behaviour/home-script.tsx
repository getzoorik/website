"use client";

import { start } from "../scripts/home";
import { useScript } from "./use-script";

/** The home page: the bar, the film, the pictures and the terminal. It draws nothing. */
export function HomeScript(): null {
  useScript(start);
  return null;
}
