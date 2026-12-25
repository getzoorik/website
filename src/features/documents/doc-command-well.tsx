"use client";

import { Fragment, useEffect } from "react";

/**
 * Keeps a well's `pre` reachable by keyboard while it overflows, and fades a
 * one-line well's right edge while more line remains (`is-clip`).
 */
export function useWellReach(pre: React.RefObject<HTMLPreElement | null>, line: boolean): void {
  useEffect(() => {
    const node = pre.current;
    if (!node) return;
    const clip = () => {
      if (line) {
        node.classList.toggle("is-clip", node.scrollWidth - node.clientWidth - node.scrollLeft > 1);
      }
    };
    const reach = () => {
      if (node.scrollWidth > node.clientWidth + 1) node.setAttribute("tabindex", "0");
      else node.removeAttribute("tabindex");
      clip();
    };
    reach();
    node.addEventListener("scroll", clip, { passive: true });
    const observer = typeof ResizeObserver === "function" ? new ResizeObserver(reach) : null;
    if (observer) observer.observe(node);
    else window.addEventListener("resize", reach);
    return () => {
      node.removeEventListener("scroll", clip);
      observer?.disconnect();
      window.removeEventListener("resize", reach);
    };
  }, [pre, line]);
}

/**
 * A command's lines as the install guides print them: the prompt only where a
 * command starts, never on a line that continues one (the line before ends in `\`), and a continuation's leading
 * indent drawn as no-break spaces so it never wraps onto a line of its own. Copy keeps the plain lines.
 */
export function CommandLines({
  lines,
  prompt,
}: {
  readonly lines: readonly string[];
  readonly prompt?: string;
}): React.JSX.Element {
  return (
    <>
      {lines.map((line, index) => {
        const continued = index > 0 && lines[index - 1]!.endsWith("\\");
        const lead = line.length - line.trimStart().length;
        return (
          <Fragment key={index}>
            {index > 0 ? "\n" : null}
            {prompt && !continued ? <i aria-hidden="true">{prompt}</i> : null}
            {"\u00a0".repeat(lead)}
            {line.slice(lead)}
          </Fragment>
        );
      })}
    </>
  );
}
