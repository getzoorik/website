"use client";

import { start } from "../scripts/sign-in";
import { useScript } from "./use-script";

/** The two sign-in pages: a pressed button says where it leads, and the picture beside it. It draws nothing. */
export function SignInScript(): null {
  useScript(start);
  return null;
}
