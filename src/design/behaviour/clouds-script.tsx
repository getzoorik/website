"use client";

import { start } from "../scripts/clouds";
import { useScript } from "./use-script";

/** The switch between AKS and EKS on the Terraform page. It draws nothing. */
export function CloudsScript(): null {
  useScript(start);
  return null;
}
