import { marketplaces } from "@/config/marketplaces";
import { channels } from "@/config/open-source";
import { calendarUrl, contactEmail, routes, support } from "@/config/site";
import { askAssistants } from "@/content/footer";

/** Where the header, the footer and the buttons of the design lead. */

export interface Link {
  readonly name: string;
  readonly href: string;
}

/**
 * Where "install it as a Kubernetes extension" leads in each cloud: to our page about the stores, until the
 * extension's own page is open to everyone there.
 */
export const stores = { microsoft: routes.marketplaces, aws: routes.marketplaces } as const;

/** The console starts the sign-in with the reader's own account; a new company gets its workspace there. */
const signIn = "https://app.zoorik.com/coral/api/v1/auth/login?provider=";
export const signInWith = { microsoft: `${signIn}microsoft`, google: `${signIn}google` } as const;

/** The film is served from our media bucket, not from this repository. A new cut gets a new name. */
const film = "https://media.zoorik.com/films/zoorik-product-film-4k";
export const filmFiles = {
  /** Ten bits, which keep the dark grounds smooth; a browser that cannot play it takes the next one. */
  hevc: `${film}-hevc.mp4`,
  h264: `${film}.mp4`,
  /** The same film with the same chapters, for a reader whom ours does not reach. */
  youtube: "https://youtu.be/PtHa_PAyIPk",
} as const;

/** What Zoorik works with: the band of names, and the footer's list without the two clouds. */
const partners: readonly Link[] = [
  { name: "Cluster Autoscaler", href: routes.coralWorksWithClusterAutoscaler },
  { name: "Karpenter", href: routes.coralWorksWithKarpenter },
  { name: "AKS node auto provisioning", href: routes.coralWorksWithNodeAutoProvisioning },
  { name: "KEDA", href: routes.coralWorksWithKeda },
  { name: "Helm", href: routes.coralWorksWithHelm },
  { name: "Terraform", href: routes.coralWorksWithTerraform },
];
export const worksWith: readonly Link[] = [
  { name: "AKS", href: routes.aksCostOptimization },
  { name: "EKS", href: routes.eksCostOptimization },
  ...partners,
];

/** A menu under the bar: a picture with a sentence and one link, then columns of links. */
export interface Menu {
  readonly name: string;
  readonly say: string;
  readonly first: Link;
  readonly columns: readonly { readonly title: string; readonly links: readonly Link[] }[];
}

export const menus: readonly Menu[] = [
  {
    name: "Product",
    say: "One platform for cost and security.",
    first: { name: "How Zoorik works", href: routes.coral },
    columns: [
      {
        title: "Zoorik",
        links: [
          { name: "Zoorik for AKS", href: routes.aksCostOptimization },
          { name: "Zoorik for EKS", href: routes.eksCostOptimization },
          { name: "Pricing", href: routes.pricing },
          { name: "Marketplaces", href: routes.marketplaces },
        ],
      },
      { title: "Works with", links: partners.slice(0, 4) },
      {
        title: "Install with",
        links: [{ name: "zoorikctl", href: routes.coralGuide }, ...partners.slice(4)],
      },
    ],
  },
  {
    name: "Resources",
    say: "Guides, answers and articles.",
    first: { name: "Open the docs", href: routes.docs },
    columns: [
      {
        title: "Use Zoorik",
        links: [
          { name: "Guide", href: routes.coralGuide },
          { name: "FAQ", href: routes.coralFaq },
          { name: "Troubleshooting", href: routes.coralTroubleshooting },
          { name: "Open source", href: routes.openSource },
        ],
      },
      {
        title: "Learn",
        links: [
          { name: "Articles", href: routes.learn },
          { name: "Research papers", href: routes.research },
          { name: "Value Lab", href: routes.caseStudyCoralDevCluster },
          { name: "EKS and AKS pricing calculator", href: routes.eksAndAksPricingCalculator },
          { name: "Cloud cost optimization tools", href: routes.cloudCostTools },
        ],
      },
      {
        title: "Join in",
        links: [
          { name: "Community", href: routes.community },
          { name: "Events", href: routes.events },
          { name: "News", href: routes.news },
        ],
      },
    ],
  },
  {
    name: "Company",
    say: "Zoorik is based in Bangalore, India.",
    first: { name: "About Zoorik", href: routes.about },
    columns: [
      {
        title: "Company",
        links: [
          { name: "About", href: routes.about },
          { name: "Careers", href: routes.careers },
          { name: "Brand assets", href: routes.brandAssets },
        ],
      },
      {
        title: "Partners",
        links: [
          { name: "Partner program", href: routes.partners },
          { name: "Design partners", href: routes.designPartners },
          { name: "Referrals", href: routes.referrals },
        ],
      },
      {
        title: "Security and help",
        links: [
          { name: "Security", href: routes.security },
          { name: "Trust center", href: routes.trust },
          { name: "Contact", href: routes.contact },
          { name: "Support", href: support.center },
        ],
      },
    ],
  },
];

/** The link beside the menus, in the bar and in the drawer. */
export const assessment: Link = { name: "Assessment", href: routes.assessment };

const question = encodeURIComponent(
  "What is Zoorik (zoorik.com), and how does it keep Kubernetes clusters secure and reduce their cost on Azure and AWS?",
);

const store = (id: "aws" | "microsoft") => {
  const { name, profile } = marketplaces.find((entry) => entry.id === id)!;
  return { name, href: profile, mark: id, wide: true } as const;
};
const channel = <Mark extends string>(id: keyof typeof channels, mark: Mark, wide = false) =>
  ({ ...channels[id], mark, wide }) as const;

/** The footer's first column: places with a mark. A `wide` one takes the whole line. */
export const footerPlaces = [
  { title: "Available in", links: [store("aws"), store("microsoft")] },
  {
    title: "Install from",
    links: [
      channel("homebrew", "homebrew"),
      channel("scoop", "scoop"),
      channel("pypi", "pypi"),
      channel("artifact-hub", "hub"),
      channel("terraform-registry", "terraform", true),
    ],
  },
  {
    title: "Ask about Zoorik on",
    links: askAssistants.map(
      ({ id, name, base }) => ({ name, href: base + question, mark: id, wide: false }) as const,
    ),
  },
] as const;

/** The footer's other columns, each a stack of lists. */
export const footerColumns: readonly (readonly {
  readonly title: string;
  readonly links: readonly Link[];
}[])[] = [
  [
    {
      title: "Product",
      links: [
        { name: "How Zoorik works", href: routes.coral },
        { name: "Zoorik for AKS", href: routes.aksCostOptimization },
        { name: "Zoorik for EKS", href: routes.eksCostOptimization },
        assessment,
        { name: "Pricing", href: routes.pricing },
        { name: "Marketplaces", href: routes.marketplaces },
      ],
    },
    { title: "Works with", links: partners },
  ],
  [
    {
      title: "Resources",
      links: [
        { name: "Learn", href: routes.learn },
        { name: "Research papers", href: routes.research },
        { name: "Value Lab", href: routes.caseStudyCoralDevCluster },
        { name: "Events", href: routes.events },
        { name: "News", href: routes.news },
        { name: "Cloud cost optimization tools", href: routes.cloudCostTools },
        { name: "EKS and AKS pricing calculator", href: routes.eksAndAksPricingCalculator },
        { name: "Community", href: routes.community },
        { name: "Docs", href: routes.docs },
        { name: "Open source", href: routes.openSource },
        { name: "Guide", href: routes.coralGuide },
        { name: "FAQ", href: routes.coralFaq },
        { name: "Troubleshooting", href: routes.coralTroubleshooting },
      ],
    },
  ],
  [
    {
      title: "Company",
      links: [
        { name: "About", href: routes.about },
        { name: "Careers", href: routes.careers },
        { name: "Brand assets", href: routes.brandAssets },
        { name: "Referrals", href: routes.referrals },
        { name: "Partners", href: routes.partners },
        { name: "Design partners", href: routes.designPartners },
        { name: "Security", href: routes.security },
        { name: "Trust center", href: routes.trust },
        { name: "Book a demo", href: calendarUrl },
        { name: "Contact", href: routes.contact },
        { name: contactEmail, href: `mailto:${contactEmail}` },
        { name: "Support", href: support.center },
        { name: "Ask a question", href: support.question },
        { name: "Report a problem", href: support.problem },
        { name: "Login", href: routes.login },
        { name: "Privacy", href: routes.privacy },
        { name: "Terms", href: routes.terms },
      ],
    },
  ],
];
