import { routes } from "@/config/site";

/**
 * The two sign-in pages, where neither Clarity nor Google Analytics starts.
 *
 * The console sends a signed-out reader to them with `?returnTo=` and the console page they asked for, and that
 * address can name a cluster, a namespace or a workload. Both services record the page's address, and the privacy
 * policy lets neither of them see those names.
 */
export const SIGN_IN_PATHS: readonly string[] = [routes.login, routes.signup];

/**
 * A condition in JavaScript, true on every page but these two: each snippet adds it to its host check.
 *
 * 🔴 DECIDED IN THE BROWSER, from `location.pathname`, for the reason clarity.tsx gives: the root layout puts the same
 * snippet in every prerendered page and cannot tell them apart. Each path counts with and without its trailing slash.
 * Every link to the two pages is a plain <a>, so a reader always arrives by loading one and the check runs there; a
 * next/link to either would keep the services the page before had started.
 */
export const offSignInPages = `${JSON.stringify(SIGN_IN_PATHS.flatMap((path) => [path, `${path}/`]))}.indexOf(location.pathname)<0`;
