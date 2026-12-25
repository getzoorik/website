"use client";

import { useState } from "react";

import heroImage from "@/features/hero/hero-racks-graded.webp";

/**
 * The racks photograph in the per-cloud heroes and the two Topic heroes, fetched first — and it removes itself if it
 * fails.
 *
 * Decorative to a screen reader (`aria-hidden`), but with alt text for search engines, which count an empty alt as
 * missing.
 *
 * ─── WHY THIS IS A CLIENT COMPONENT ────────────────────────────────────────
 * Only for `onError`. The hero's scrims and its white type are authored against `--ground`, so a broken frame must
 * leave the ground alone rather than sit in it as a placeholder box. That handler is DOM state, so it is an island of
 * its own and the rest of the hero stays on the server.
 *
 * A plain <img>, not next/image: the page's own sheet owns the box outright (`.hero-photo`), and next/image would wrap
 * it and impose its own positioning.
 */
export function HeroPhoto(): React.JSX.Element | null {
  const [failed, setFailed] = useState(false);
  if (failed) return null;

  return (
    // eslint-disable-next-line @next/next/no-img-element -- see the note above: the page's sheet owns this box.
    <img
      className="hero-photo"
      src={heroImage.src}
      alt="Server racks in a data centre, lit by blue status lights"
      aria-hidden="true"
      width={heroImage.width}
      height={heroImage.height}
      decoding="async"
      fetchPriority="high"
      onError={() => setFailed(true)}
    />
  );
}
