"use client";

import { start } from "../scripts/calculator";
import { useScript } from "./use-script";

/** The pricing calculator. It draws nothing. */
export function CalculatorScript(): null {
  useScript(start);
  return null;
}
