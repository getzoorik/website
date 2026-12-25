"use client";

import { start } from "../scripts/film-alone";
import { useScript } from "./use-script";

/** A page that holds the film without its chapters. It draws nothing. */
export function FilmScript(): null {
  useScript(start);
  return null;
}
