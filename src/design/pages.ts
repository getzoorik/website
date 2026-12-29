import type { AuthorKey } from "@/content/authors";

/**
 * Every page of the design but the home page and the two sign-in pages, by its address: the words a search result
 * shows, the page's own heading, its place in the site, and the day it last changed. The page's metadata, its share
 * card, the sitemap and the structured data all read this list.
 */
export interface DesignPage {
  /** The `<title>`, before " | Zoorik". */
  readonly title: string;
  readonly description: string;
  /** The heading on the page. */
  readonly heading: string;
  /** Its name in a breadcrumb, where that is not its heading. */
  readonly crumb?: string;
  /** Its share card, `public/og/pages/zoorik-<card>.jpg`. A redrawn card gets a new name. */
  readonly card: string;
  /** The day its content last changed, as an ISO day; `changed` where it is left out. */
  readonly updated?: string;
  readonly kind?: "CollectionPage" | "AboutPage" | "ContactPage";
  /** The page it stands under, for its breadcrumb. */
  readonly under?: string;
  /** What it is about, where that is Zoorik: the product or the company. */
  readonly about?: "product" | "company";
  /** An article: the day it was published, and its author where a person signs it. */
  readonly article?: { readonly published: string; readonly author?: AuthorKey };
}

/** The day the pages last changed together. */
export const changed = "2026-12-25";

export const designPages = {
  "/how-zoorik-works": {
    title: "How Zoorik works: Kubernetes optimization",
    description:
      "Connect an AKS or EKS cluster once. From then on Zoorik reduces its cost and keeps it secure, autonomously without downtime.",
    heading: "How Zoorik works",
    card: "how-it-works",
    about: "product",
  },
  "/aks-cost-optimization": {
    title: "AKS cost optimization",
    description:
      "AKS cost optimization and security in one platform: Zoorik reduces the cost of your cluster and keeps it secure, autonomously without downtime.",
    heading: "Zoorik for AKS",
    card: "aks",
    under: "/how-zoorik-works",
    about: "product",
  },
  "/eks-cost-optimization": {
    title: "EKS cost optimization",
    description:
      "EKS cost optimization and security in one platform: Zoorik reduces the cost of your cluster and keeps it secure, autonomously without downtime.",
    heading: "Zoorik for EKS",
    card: "eks",
    under: "/how-zoorik-works",
    about: "product",
  },
  "/works-with-cluster-autoscaler": {
    title: "Cluster Autoscaler on EKS and AKS with Zoorik",
    description:
      "The Cluster Autoscaler adds machines when apps wait for room. Zoorik sets each app to its real use and removes the machines you do not need, on AKS and EKS.",
    heading: "Zoorik works with Cluster Autoscaler",
    card: "works-with-cluster-autoscaler",
    under: "/how-zoorik-works",
    about: "product",
  },
  "/works-with-karpenter": {
    title: "Zoorik works with Karpenter",
    description:
      "Karpenter launches the machines. Zoorik sets each app to what it really uses, so your EKS cluster runs on fewer and cheaper ones.",
    heading: "Zoorik works with Karpenter",
    card: "works-with-karpenter",
    under: "/how-zoorik-works",
    about: "product",
  },
  "/works-with-aks-node-auto-provisioning": {
    title: "Zoorik works with AKS node auto provisioning",
    description:
      "AKS node auto provisioning (NAP) launches the machines. Zoorik sets each app to what it really uses, so your cluster runs on fewer and cheaper ones.",
    heading: "Zoorik works with AKS node auto provisioning",
    card: "works-with-node-auto-provisioning",
    under: "/how-zoorik-works",
    about: "product",
  },
  "/works-with-keda": {
    title: "Zoorik works with KEDA",
    description:
      "KEDA decides how many copies of your app run. Zoorik gives each copy the CPU and memory it really uses, and never takes over the scaler KEDA creates.",
    heading: "Zoorik works with KEDA",
    card: "works-with-keda",
    under: "/how-zoorik-works",
    about: "product",
  },
  "/works-with-helm": {
    title: "Zoorik works with Helm",
    description:
      "Install the Zoorik agent with Helm, Argo CD or Flux. Zoorik sets your apps to their real use and never edits your charts, so GitOps sees no drift.",
    heading: "Zoorik works with Helm",
    card: "works-with-helm",
    under: "/how-zoorik-works",
    about: "product",
  },
  "/works-with-terraform": {
    title: "Zoorik works with Terraform",
    description:
      "Create Zoorik’s cloud permissions for AKS and EKS with our Terraform modules, and keep terraform apply from undoing what Zoorik changes on your node pools.",
    heading: "Zoorik works with Terraform",
    card: "works-with-terraform",
    under: "/how-zoorik-works",
    about: "product",
  },
  "/pricing": {
    title: "Pricing",
    description:
      "One price for cost and security, per vCPU that Zoorik manages. Run the free assessment first, then buy with your Azure or AWS account.",
    heading: "Pricing",
    card: "pricing",
    about: "product",
  },
  "/marketplaces": {
    title: "Marketplaces",
    description:
      "Buy Zoorik on Microsoft Marketplace or AWS Marketplace, install from Homebrew, Scoop, PyPI and the Terraform Registry, and read reviews on G2.",
    heading: "Marketplaces",
    card: "marketplaces",
    about: "company",
  },
  "/assessment": {
    title: "Free AKS and EKS cost assessment",
    description:
      "A free, read-only assessment for AKS and EKS. One command in your terminal, one PDF with everything you could save.",
    heading: "Free cluster assessment",
    card: "assessment",
  },
  "/docs": {
    title: "Product docs",
    description:
      "The product guide, answers and troubleshooting for Zoorik on AKS and EKS, with every way to install it and our open source projects.",
    heading: "Docs",
    card: "docs",
    kind: "CollectionPage",
  },
  "/guide": {
    title: "Zoorik product guide",
    description:
      "Connect AKS or EKS to Zoorik: what it installs, how it rebalances requests and nodes, how it secures your apps, and how you stay in control.",
    heading: "Product guide",
    card: "guide",
    under: "/docs",
    about: "product",
  },
  "/faq": {
    title: "Zoorik FAQ",
    description:
      "How Zoorik rebalances requests and nodes on AKS and EKS, keeps workloads safe, and works with HPA, KEDA, Karpenter and NAP.",
    heading: "FAQ",
    card: "faq",
    under: "/docs",
    about: "product",
  },
  "/troubleshooting": {
    title: "Zoorik troubleshooting",
    description:
      "What to check, in order, when an AKS or EKS cluster does not connect to Zoorik or a node is not removed, and the fix for each.",
    heading: "Troubleshooting",
    card: "troubleshooting",
    under: "/docs",
    about: "product",
  },
  "/open-source": {
    title: "Open source",
    description:
      "Zoorik’s open-source projects, all Apache-2.0: the zoorikctl CLI, the free assessment, Terraform modules, and how to contribute.",
    heading: "Open source",
    card: "open-source",
  },
  "/learn": {
    title: "Kubernetes and cloud cost guides",
    description:
      "Guides to Kubernetes and cloud cost on AKS and EKS: requests, autoscaling, machines and keeping apps up. Each is sourced from the official docs.",
    heading: "Learn",
    card: "learn",
    kind: "CollectionPage",
  },
  "/kubernetes-cost-optimization": {
    title: "Kubernetes cost optimization: requests, then nodes",
    description:
      "Kubernetes cost optimization on AKS and EKS in two steps: rebalance requests to real use, then let your autoscaler remove the spare nodes.",
    heading: "Kubernetes cost optimization",
    card: "kubernetes-cost-optimization",
    under: "/learn",
    article: { published: "2026-10-21", author: "swapnil" },
  },
  "/learn/kubernetes-pod-right-sizing": {
    title: "Kubernetes requests vs limits: size your pods",
    description:
      "Kubernetes requests vs limits: what each one controls, how to set requests from real CPU and memory use, and how to spot CPU throttling.",
    heading: "Kubernetes requests vs limits",
    card: "kubernetes-requests-vs-limits",
    under: "/learn",
    article: { published: "2026-10-21", author: "shreya" },
  },
  "/learn/karpenter-vs-cluster-autoscaler": {
    title: "Karpenter vs Cluster Autoscaler on AWS and Azure",
    description:
      "How Karpenter and the Cluster Autoscaler add and remove nodes, which autoscaler to run on AWS (EKS) or Azure (AKS), and whether to run both.",
    heading: "Karpenter vs Cluster Autoscaler",
    card: "karpenter-vs-cluster-autoscaler",
    under: "/learn",
    article: { published: "2026-11-01", author: "sushant" },
  },
  "/cloud-cost-optimization-research-papers": {
    title: "Cloud cost research papers",
    description:
      "Research papers on cloud cost: cluster scheduling, resource sizing, spot pricing and live migration, each with a short summary and a link to its publisher.",
    heading: "Cloud cost research papers",
    card: "research-papers",
    kind: "CollectionPage",
  },
  "/cloud-cost-optimization-library": {
    title: "Cloud cost management and FinOps tools",
    description:
      "Cloud cost management tools for Azure and AWS, by kind: what each one does, and whether it acts on its own or only recommends.",
    heading: "Cloud cost management tools",
    card: "cloud-cost-optimization-tools",
    kind: "CollectionPage",
  },
  "/eks-and-aks-pricing-calculator": {
    title: "EKS and AKS pricing calculator",
    description:
      "What EKS and AKS nodes cost a month at list price, each cloud’s cluster fee, and how much of a node your pods can use.",
    heading: "EKS and AKS pricing calculator",
    card: "calculator",
    under: "/cloud-cost-optimization-library",
  },
  "/value-lab": {
    title: "How we reduced our AKS machine cost by 58%",
    description:
      "Eight days after we connected Zoorik, the machines of our own AKS development cluster cost $154.76 a month instead of $368.65. The full study.",
    heading: "58% less machine cost in eight days",
    crumb: "Value Lab",
    card: "value-lab",
    updated: "2026-12-30",
    about: "product",
    article: { published: "2026-10-12" },
  },
  "/community": {
    title: "Community",
    description:
      "Where to talk about cloud cost: r/zoorik and Zoorik News, and the main FinOps, Kubernetes, Azure and AWS communities.",
    heading: "Community",
    card: "community",
    about: "company",
  },
  "/events": {
    title: "KubeCon, FinOps and cloud conferences",
    description:
      "Kubernetes, FinOps and cloud conferences in 2027: KubeCon, FinOps X and community days, with dates, places and a link to each organizer’s page.",
    heading: "Events",
    card: "events",
    kind: "CollectionPage",
  },
  "/news": {
    title: "Kubernetes and cloud cost news",
    description:
      "What Zoorik ships, and Radar: news on Kubernetes, cloud and FinOps, each item with a link to its source. Also by e-mail on Medium and Substack.",
    heading: "News",
    card: "news",
    kind: "CollectionPage",
    about: "company",
  },
  "/about": {
    title: "About",
    description:
      "Zoorik Private Limited is a company in Bangalore, India. It builds one platform that keeps AKS and EKS clusters secure and reduces their cost.",
    heading: "About Zoorik",
    card: "about",
    kind: "AboutPage",
    about: "company",
  },
  "/careers": {
    title: "Careers",
    description:
      "Work at Zoorik, remotely: what you will build, our six values, how we work and how we hire.",
    heading: "Work at Zoorik",
    card: "careers",
    about: "company",
  },
  "/brand-assets": {
    title: "Brand assets",
    description:
      "Download the Zoorik logo, the sign and the icon, with the colours, the typefaces and the rules for using them.",
    heading: "Brand assets",
    card: "brand-assets",
    about: "company",
  },
  "/partners": {
    title: "Partner program",
    description:
      "For consultancies, managed service providers and resellers who run Kubernetes on Azure and AWS for their customers. Coming soon.",
    heading: "Partner program",
    card: "partners",
    about: "company",
  },
  "/design-partners": {
    title: "Design partner program",
    description:
      "The first 10 design partners run Zoorik free on their non-production clusters and shape what we build next. Open now.",
    heading: "Design partner program",
    card: "design-partners",
    about: "company",
  },
  "/referrals": {
    title: "Referral program",
    description:
      "Introduce a team that runs Kubernetes on Azure or AWS, and be rewarded when it becomes a customer. Coming soon.",
    heading: "Referral program",
    card: "referrals",
    about: "company",
  },
  "/contact": {
    title: "Contact",
    description:
      "Book a demo with the people who build Zoorik, write to founders@zoorik.com, or open a support request.",
    heading: "Contact",
    card: "contact",
    kind: "ContactPage",
    about: "company",
  },
  "/security": {
    title: "Security",
    description:
      "What Zoorik runs in your cluster, what it may do, what leaves it, where your data is kept, and how to report a security issue.",
    heading: "Safe to run in your cluster",
    card: "security",
  },
  "/trust": {
    title: "Trust center",
    description:
      "The security overview, the data processing agreement (DPA) and the sub-processors of Zoorik, for security and legal teams.",
    heading: "Trust center",
    card: "trust",
    about: "product",
  },
  "/privacy": {
    title: "Privacy policy",
    description:
      "How Zoorik collects, uses and protects personal data across zoorik.com and the Zoorik service.",
    heading: "Privacy policy",
    card: "privacy",
    updated: "2026-12-29",
  },
  "/terms": {
    title: "Terms of use",
    description:
      "The agreement between Zoorik and the organisations that use zoorik.com and the Zoorik service: accounts, data, fees, liability and Indian law.",
    heading: "Terms of use",
    card: "terms",
    updated: "2026-12-28",
  },
} as const satisfies Readonly<Record<string, DesignPage>>;

export type DesignPath = keyof typeof designPages;

/** One page of the list, with every field it may have. */
export const designPage = (path: DesignPath): DesignPage => designPages[path];
