import { products, type ProductId } from "@/content/products";

/**
 * Site-wide constants: the things that appear in more than one place, or that
 * an environment could reasonably need to override.
 *
 * Copy that belongs to ONE section does not live here — it lives in
 * `src/content/`, beside the section that renders it. This file is for identity
 * and navigation.
 */

export const site = {
  name: "Zoorik",
  /** The company the structured data names, as the legal pages write it. */
  legalName: "Zoorik Private Limited",
  /** The canonical origin, no trailing slash. metadataBase, robots, the sitemap and JSON-LD all read it. It must equal `https://${CANONICAL_HOST}` in next.config.ts. */
  url: "https://zoorik.com",
  /** The home page's `<title>`, which its share card repeats. Every other page goes through `titleTemplate`: its own
      name first, then the brand. */
  title: "Zoorik | Unified Kubernetes Infrastructure Optimization",
  titleTemplate: "%s | Zoorik",
  /** What Zoorik does, in one sentence: the home page's description, its card's, and the organisation's in the
      structured data. */
  description:
    "Zoorik continuously secures and optimizes Kubernetes infrastructure on AKS and EKS, reducing costs and security risks autonomously without downtime.",
} as const;

/** A page's full title, as its `<title>`, its share card and its structured data print it: "<name> | Zoorik". */
export const pageTitle = (title: string): string => site.titleTemplate.replace("%s", title);

/**
 * The home page's one address, with its trailing slash: the canonical, og:url, the sitemap
 * and the JSON-LD all print this string. Next's metadata always prints the root without the
 * slash, so the home page draws its canonical and og:url itself.
 */
export const homeUrl = `${site.url}/` as const;

/**
 * Every page of the site besides the home page, by name.
 *
 * Each address is written once, here: the headers, the footers, the sitemap, the canonicals and the pages' own links
 * all read it, so a page that moves moves everywhere at once. The old addresses redirect in next.config.ts.
 */
export const routes = {
  /* One page per product, keyed by `ProductId`, which the structured data relies on. */
  coral: "/coral",
  amoeba: "/amoeba",
  /* 🔴 NEVER UNDER `/assess/`. Cloudflare redirects every `/assess/<name>` to
     `<name>.py` in the public assessment repo, which is how the one-line
     commands the page prints are served. A page there could never be reached. */
  assessment: "/assessment",
  /* The documents: the hub, then each product's guide and FAQ. The Amoeba two are held while `amoebaDocs` is off. */
  docs: "/docs",
  coralGuide: "/coral-guide",
  coralFaq: "/coral-faq",
  amoebaGuide: "/amoeba-guide",
  amoebaFaq: "/amoeba-faq",
  login: "/login",
  /* The same page in the words of a new customer: every "Sign up for free" leads here. */
  signup: "/signup",
  /* The two legal pages. Deep-linked by section from the consoles, the
     Marketplace listing and replies to rights requests, and /terms cites
     /privacy by section, so their section ids are addresses too. */
  privacy: "/privacy",
  terms: "/terms",
  about: "/about",
  careers: "/careers",
  security: "/security",
  /* The articles' hub. Each article lives under it at /learn/<slug> (`learnPath`), but the two below. */
  learn: "/learn",
  /* The two articles of the new design under /learn; the third is `kubernetesCostOptimization`. */
  requestsVsLimits: "/learn/kubernetes-pod-right-sizing",
  karpenterVsClusterAutoscaler: "/learn/karpenter-vs-cluster-autoscaler",
  /* Two articles at the site's root, at the address of their search. */
  cloudCostOptimization: "/cloud-cost-optimization",
  kubernetesCostOptimization: "/kubernetes-cost-optimization",
  /* The cloud cost glossary: one page per term at /learn/glossary/<slug> (`glossaryPath`). */
  learnGlossary: "/learn/glossary",
  /* Cloud cost optimization tools, and the comparison pages under it: each product's alternatives, and the versus
     pages (`comparePath`; their slugs are data, `versusPages` in @/content/learn-compare). */
  cloudCostTools: "/cloud-cost-optimization-library",
  compareCoralAlternatives: "/cloud-cost-optimization-library/coral-alternatives",
  compareAmoebaAlternatives: "/cloud-cost-optimization-library/amoeba-alternatives",
  /* Value Lab: the case studies' hub, then each study at the site's root. */
  valueLab: "/value-lab",
  caseStudyCoralDevCluster: "/coral-value-lab",
  caseStudyAmoebaLabVms: "/amoeba-value-lab",
  events: "/events",
  news: "/news",
  community: "/community",
  marketplaces: "/marketplaces",
  brandAssets: "/brand-assets",
  partners: "/partners",
  referrals: "/referrals",
  designPartners: "/design-partners",
  openSource: "/open-source",
  docsInstallHelm: "/docs/install-coral-with-helm",
  docsInstallTerraform: "/docs/install-coral-with-terraform",
  docsContributing: "/docs/contributing",
  coralTroubleshooting: "/coral-troubleshooting",
  amoebaTroubleshooting: "/amoeba-troubleshooting",
  research: "/cloud-cost-optimization-research-papers",
  trust: "/trust",
  contact: "/contact",
  pricing: "/pricing",
  /* One page for both products, in no menu. */
  status: "/status",
  eksAndAksPricingCalculator: "/eks-and-aks-pricing-calculator",
  ebsAndAzureDiskPricing: "/ebs-and-azure-disk-pricing",
  /* Each product on each cloud, then what Coral works with. */
  aksCostOptimization: "/aks-cost-optimization",
  eksCostOptimization: "/eks-cost-optimization",
  azureManagedDiskCostOptimization: "/azure-managed-disk-cost-optimization",
  ebsCostOptimization: "/ebs-cost-optimization",
  coralWorksWithClusterAutoscaler: "/coral-works-with-cluster-autoscaler",
  coralWorksWithKarpenter: "/coral-works-with-karpenter",
  coralWorksWithNodeAutoProvisioning: "/coral-works-with-aks-node-auto-provisioning",
  coralWorksWithKeda: "/coral-works-with-keda",
  coralWorksWithHelm: "/coral-works-with-helm",
  coralWorksWithTerraform: "/coral-works-with-terraform",
  /* The two Topic pages: each cloud's costs, line by line. */
  azureCostOptimization: "/azure-cost-optimization",
  awsCostOptimization: "/aws-cost-optimization",
} as const;

/** Where the comparison pages live: under Cloud cost optimization tools. /compare and its old pages redirect there. */
export const comparePath = "/cloud-cost-optimization-library";

/**
 * A Learn article's address under /learn, by its slug. An article's own address is `articleRoute`, from the Learn index
 * (`@/content/learn/published`), which this file never reads: the header and the hash rule below know an article by
 * its address alone.
 */
export const learnPath = (slug: string): `/learn/${string}` => `/learn/${slug}`;

/** The Learn articles with a file here that are served at the site's root: each names it as its `route`. */
export const rootArticlePaths: readonly string[] = [routes.cloudCostOptimization];

/** Whether a pathname is a Learn article's: one segment under /learn, the glossary's hub aside, or one at the root. */
export const isLearnArticlePath = (pathname: string): boolean =>
  (/^\/learn\/[^/]+$/.test(pathname) && pathname !== routes.learnGlossary) ||
  rootArticlePaths.includes(pathname);

/** A glossary term's address, by its slug. The terms are listed by the glossary index (`@/content/learn/glossary`). */
export const glossaryPath = (slug: string): `/learn/glossary/${string}` =>
  `/learn/glossary/${slug}`;

/** Whether a pathname is a glossary term's: one segment under /learn/glossary. */
const isGlossaryTermPath = (pathname: string): boolean =>
  /^\/learn\/glossary\/[^/]+$/.test(pathname);

/**
 * Whether the Amoeba guide and FAQ are published.
 *
 * When this is false nothing on the site may lead to them, and every surface that
 * could reads this one value: their rows are left out of the guide and FAQ rows
 * (here), and the two routes and Amoeba's troubleshooting answer 404 and stay
 * out of the sitemap.
 *
 * Typed `boolean` rather than inferred as `false`, so the code that reads it is
 * checked for both values.
 */
export const amoebaDocs: boolean = true;

/**
 * Whether the Amoeba one-pager is a public download.
 *
 * When this is false the PDF is not in `public/docs/`, and `/amoeba`'s Read more
 * row does not offer it. Publishing it is this line, the file copied to
 * `public/docs/amoeba-one-pager.pdf` and its canonical rule in
 * `public/_headers`; the documents' tests fail until all three are done.
 */
export const amoebaOnePager: boolean = true;

/**
 * Pages of the first design whose in-page links KEEP the hash, the mocks that
 * carry `data-keep-hash`: the guides, the FAQ, the study, the install and
 * troubleshooting pages and the two Topic pages. On a long document a reader
 * shares a link to the section they are reading, so a click there writes `#id`
 * and a deep link is left in place. Everywhere else the address bar stays clean
 * (`InPageLinks`).
 */
const hashKeepingRoutes: readonly string[] = [
  routes.caseStudyAmoebaLabVms,
  routes.docsInstallHelm,
  routes.docsInstallTerraform,
  routes.docsContributing,
  routes.amoebaTroubleshooting,
  routes.azureCostOptimization,
  routes.awsCostOptimization,
  routes.amoebaGuide,
  routes.amoebaFaq,
];

/** Whether a page keeps its hash: one of `hashKeepingRoutes`, or any Learn article or glossary term. */
export function keepsHash(pathname: string): boolean {
  return (
    hashKeepingRoutes.includes(pathname) ||
    isLearnArticlePath(pathname) ||
    isGlossaryTermPath(pathname)
  );
}

/** Where every "Book a demo" goes. */
export const calendarUrl = "https://cal.com/zoorik/talk";

/** The only address the site prints. */
export const contactEmail = "founders@zoorik.com";

/**
 * The help center, and its two forms: one for a question, one for a problem
 * report. Each form has its own address, so each link opens on its own choice.
 */
export const support = {
  center: "https://zoorik.atlassian.net/helpcenter/support",
  question:
    "https://zoorik.atlassian.net/helpcenter/support/contact-us/dfec30ca-e82d-46b0-aa27-05d1b48d5d25",
  problem:
    "https://zoorik.atlassian.net/helpcenter/support/contact-us/8411e12d-6dbf-4c4c-8264-838be9cf502d",
} as const;

/** The one call to action in the bar, kept apart from the links because it is
 *  a button rather than a nav item, and the one entry that leaves the site. */
export const primaryCta = { label: "Book a demo", href: calendarUrl } as const;

/* ═══════════════════════════════════════════════════════════════════════════
   THE HEADER OF THE FIRST DESIGN

   The bar, left to right: Coral · Amoeba · Assessment · Docs ▾ · Login · Book
   a demo. Docs is the one menu: a word and a chevron, the word a link to the
   hub and the chevron opening the two product rows, a foot row to
   the whole hub, then the Learn and Open source rows. The drawer (1000px and
   down) is the same list: the two product links, Assessment, the Docs group
   with its products as small chips ("All", "Zoorik Learn" and "Open source"
   after them), then Login. Book a demo stays in the bar.
   ═══════════════════════════════════════════════════════════════════════════ */

/** What a page can be in the header: one of the links, the Docs menu, or Login. */
type NavCurrent = "coral" | "amoeba" | "assessment" | "docs" | "login";

/** The rows by kind, by the key their ids are made of (`nvm-docs`): Docs, the
 *  header's one menu, and the guide and FAQ rows the documents' switch reads. */
export type NavMenuKey = "guide" | "faq" | "docs";

interface NavLink {
  readonly key: NavCurrent;
  readonly label: string;
  readonly href: string;
}

/** A product's own link: it carries the product's mark in front of its name. */
export interface NavProductLink extends NavLink {
  readonly product: ProductId;
}

interface NavMenuRow {
  readonly product: ProductId;
  readonly href: string;
  /** The line under the product's name. Verbatim: a paraphrase is a different claim. */
  readonly line: string;
}

export interface NavMenu {
  readonly key: NavMenuKey;
  readonly label: string;
  /**
   * Whether the header draws it, as a menu. True for Docs alone: its word goes
   * to the first row, Coral's (`menuLabelHref`), and the chevron beside it
   * opens the menu. Absent for the guide and the FAQ, which are not in the
   * header; their rows feed the [Coral | Amoeba] switch on Amoeba's guide and FAQ.
   */
  readonly dropdown?: boolean;
  readonly rows: readonly NavMenuRow[];
  /** A foot row to the whole of what the menu lists: "All docs" in the menu,
   *  "All" as a drawer chip. */
  readonly all?: { readonly label: string; readonly chip: string; readonly href: string };
  /** The Learn row, after the foot row under a hairline of its own: the book in
   *  the marks' slot, the name and one line. In the drawer, a chip of its name. */
  readonly learn?: { readonly label: string; readonly href: string; readonly line: string };
  /** The Open source row, right under Learn with no hairline of its own: the code brackets in the marks'
   *  slot, the name and one line. In the drawer, a chip after Learn. */
  readonly open?: { readonly label: string; readonly href: string; readonly line: string };
}

/** The two product links ahead of the menus, in the bar and at the top of the
 *  drawer. */
export const navLinks: readonly NavProductLink[] = [
  { key: "coral", label: "Coral", href: routes.coral, product: "coral" },
  { key: "amoeba", label: "Amoeba", href: routes.amoeba, product: "amoeba" },
];

/** The plain link after the product links, in the bar and the drawer: the
 *  assessment, one page for both products. */
export const navAssessment: NavLink = {
  key: "assessment",
  label: "Assessment",
  href: routes.assessment,
};

/** The link after the menu: last in the drawer, and in the bar down to 1001px. */
export const navLogin: NavLink = { key: "login", label: "Login", href: routes.login };

/* The Docs rows' line. The guide and FAQ rows carry each product's own line,
   from `products.ts`. */
const DOCS_LINE = "Guide, FAQ and one-pager";

/* Coral first in every row set, as everywhere on the site: the menu's word
   lands on its first row (`menuLabelHref`). */
export const navMenus: readonly NavMenu[] = [
  {
    key: "guide",
    label: "Product guide",
    rows: [
      { product: "coral", href: routes.coralGuide, line: products.coral.descriptor },
      ...(amoebaDocs
        ? [
            {
              product: "amoeba",
              href: routes.amoebaGuide,
              line: products.amoeba.descriptor,
            } as const,
          ]
        : []),
    ],
  },
  {
    key: "faq",
    label: "FAQ",
    rows: [
      { product: "coral", href: routes.coralFaq, line: products.coral.descriptor },
      ...(amoebaDocs
        ? [{ product: "amoeba", href: routes.amoebaFaq, line: products.amoeba.descriptor } as const]
        : []),
    ],
  },
  {
    key: "docs",
    label: "Docs",
    dropdown: true,
    rows: [
      { product: "coral", href: routes.docs, line: DOCS_LINE },
      ...(amoebaDocs || amoebaOnePager
        ? [{ product: "amoeba", href: routes.amoebaGuide, line: DOCS_LINE } as const]
        : []),
    ],
    all: { label: "All docs", chip: "All", href: routes.docs },
    learn: {
      label: "Zoorik Learn",
      href: routes.learn,
      line: "Kubernetes, block storage and cloud cost guides",
    },
    open: {
      label: "Open source",
      href: routes.openSource,
      line: "What you can read, run and contribute to",
    },
  },
];

/** The link or menu of the header a page marks as current. */
interface NavState {
  readonly current?: NavCurrent;
}

/**
 * The place in the header of the pages that draw it. A page not listed marks
 * nothing; the guide, the FAQ, the install guides and the glossary, which no row
 * of the menu is, mark Docs alone, and so do an article and a term (`navState`).
 *
 * A table keyed by pathname, not a lookup the component works out: the
 * pathname is known at build, so every page prerenders with its own state.
 */
const NAV_STATES: ReadonlyMap<string, NavState> = new Map<string, NavState>([
  [routes.amoeba, { current: "amoeba" }],
  [routes.amoebaGuide, { current: "docs" }],
  [routes.amoebaFaq, { current: "docs" }],
  [routes.learnGlossary, { current: "docs" }],
  [routes.docsInstallHelm, { current: "docs" }],
  [routes.docsInstallTerraform, { current: "docs" }],
  [routes.docsContributing, { current: "docs" }],
  [routes.amoebaTroubleshooting, { current: "docs" }],
]);

/** A Learn article, wherever it lives, or a glossary term marks the Docs menu alone. */
const LEARN_ARTICLE_STATE: NavState = { current: "docs" };

/** A page's place in the header, from its pathname alone, so it is known when the page is prerendered. */
export function navState(pathname: string): NavState {
  /* `/amoeba/` and `/amoeba` are one page. */
  const path = pathname.replace(/(.)\/$/, "$1");
  return (
    NAV_STATES.get(path) ??
    (isLearnArticlePath(path) || isGlossaryTermPath(path) ? LEARN_ARTICLE_STATE : {})
  );
}

/**
 * Where the menu's word goes: its first row, never a route of its own, so it can never lead somewhere the menu does
 * not. Docs goes to `/docs` on every page.
 */
export function menuLabelHref(menu: NavMenu): string {
  return menu.rows[0].href;
}
