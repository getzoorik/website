/**
 * Zoorik's install channels: zoorikctl from its Homebrew tap and its Scoop bucket, the assessment as the `zoorik`
 * package on PyPI, the coral-agent chart on Artifact Hub, and the Terraform modules on the registry.
 */

const GITHUB = "https://github.com/getzoorik";

export const openSourceLinks = {
  /** The coral-agent chart's page on Artifact Hub (Verified Publisher). */
  artifactHub: "https://artifacthub.io/packages/helm/zoorik/coral-agent",
  /** Zoorik's namespace on the Terraform Registry. */
  terraformRegistry: "https://registry.terraform.io/namespaces/getzoorik",
  /** The getzoorik organization (GitHub: Verified, for zoorik.com). */
  github: GITHUB,
  /** zoorikctl's Homebrew tap (`brew tap getzoorik/tap`) and its Scoop bucket. */
  homebrewTap: `${GITHUB}/homebrew-tap`,
  scoopBucket: `${GITHUB}/scoop-bucket`,
  /** The assessment as the `zoorik` package, and the PyPI user that publishes it. */
  pypiProject: "https://pypi.org/project/zoorik/",
  pypiUser: "https://pypi.org/user/zoorik/",
} as const;

export type ChannelId = "homebrew" | "scoop" | "pypi" | "artifact-hub" | "terraform-registry";

/** Where Zoorik is published. */
export const channels: Readonly<
  Record<ChannelId, { readonly name: string; readonly href: string }>
> = {
  homebrew: { name: "Homebrew", href: openSourceLinks.homebrewTap },
  scoop: { name: "Scoop", href: openSourceLinks.scoopBucket },
  pypi: { name: "PyPI", href: openSourceLinks.pypiProject },
  "artifact-hub": { name: "Artifact Hub", href: openSourceLinks.artifactHub },
  "terraform-registry": { name: "Terraform Registry", href: openSourceLinks.terraformRegistry },
};

/** The footer's "Install from" row, three over two at every width. */
export const installChannels: readonly { readonly id: ChannelId }[] = [
  { id: "homebrew" },
  { id: "scoop" },
  { id: "pypi" },
  { id: "artifact-hub" },
  { id: "terraform-registry" },
];
