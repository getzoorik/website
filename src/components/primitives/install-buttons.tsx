import type { JSX } from "react";

import { ExternalArrow } from "@/components/primitives/external-arrow";
import { NewTabHint } from "@/components/primitives/new-tab-hint";
import { channels, installChannels, type ChannelId } from "@/config/open-source";
import { offSiteProps } from "@/lib/links";

/**
 * The footer's "Install from" row: Homebrew, Scoop, PyPI, Artifact Hub and the Terraform Registry, as buttons in the
 * stores' style: a line icon in the muted colour, the name and the new-tab arrow. The site's own icons, not the
 * channels' marks.
 */
export function InstallButtons({
  className,
  label,
}: {
  readonly className: string;
  /** The lead-in: "Install from". */
  readonly label: string;
}): JSX.Element {
  return (
    <div className={`mkt-btns ${className}`}>
      <span className="mkt-on">{label}</span>
      {installChannels.map(({ id }) => {
        const { name, href } = channels[id];
        return (
          <a className="mkt-b" key={id} href={href} {...offSiteProps(href)}>
            <ChannelIcon channel={id} />
            <span>{name}</span>
            <NewTabHint href={href} />
            <ExternalArrow />
          </a>
        );
      })}
    </div>
  );
}

/**
 * Each channel's 24-unit line icon, verbatim from the mock: a mug for Homebrew, an ice-cream scoop for Scoop, a carton
 * for PyPI, a package for Artifact Hub, three layers for the Terraform Registry. The five fill the box alike, so none
 * reads lighter.
 */
const LINE_PATHS: Record<ChannelId, readonly string[]> = {
  homebrew: [
    "M4.5 8.5h11V18a2.5 2.5 0 0 1-2.5 2.5H7A2.5 2.5 0 0 1 4.5 18z",
    "M15.5 10.5h1.75a2.75 2.75 0 0 1 0 5.5H15.5",
    "M4.5 8.5c0-1.9 1.4-3.2 3.1-3.2.6-1.1 1.7-1.8 2.9-1.8 1.9 0 3.4 1.4 3.4 3.1.9.3 1.6 1 1.6 1.9",
    "M8.5 12v5M11.5 12v5",
  ],
  scoop: [
    "M2 12.25h13a6.5 8 0 0 1-13 0z",
    "M3.9 12.25a4.6 6 0 0 1 9.2 0",
    "M6.4 9.2a2.4 2.4 0 0 1 2.1-1.5",
    "M15 12.25l2.3-2.95M17.3 9.3l2.6-3.4a1.75 1.75 0 0 1 2.8 2.1l-2.6 3.4a1.75 1.75 0 0 1-2.8-2.1z",
  ],
  pypi: [
    "M4 9h16v9.5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.5z",
    "M4 9l2.1-4.1a1.5 1.5 0 0 1 1.3-.9h9.2a1.5 1.5 0 0 1 1.3.9L20 9",
    "M12 4v5M7.5 16h3.5",
  ],
  "artifact-hub": ["M12 3.2 4.2 7.1v9.8L12 20.8l7.8-3.9V7.1z", "M4.2 7.1 12 11l7.8-3.9M12 11v9.8"],
  "terraform-registry": [
    "M12 3.5 3.5 8 12 12.5 20.5 8z",
    "M3.5 12 12 16.5 20.5 12",
    "M3.5 16 12 20.5 20.5 16",
  ],
};

function ChannelIcon({ channel }: { readonly channel: ChannelId }): JSX.Element {
  return (
    <svg
      className="mkt-mk mkt-ln"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {LINE_PATHS[channel].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
