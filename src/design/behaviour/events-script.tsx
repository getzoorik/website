"use client";

import { start } from "../scripts/events";
import { useScript } from "./use-script";

/** The events page: what is over leaves it. It draws nothing. */
export function EventsScript(): null {
  useScript(start);
  return null;
}
