import type { Metadata } from "next";

import { PageScript } from "@/design/behaviour/page-script";
import { Close, More, Rows, Sheet, Side, Tabs, Top } from "@/design/kit";
import { pageMetadata } from "@/design/metadata";
import { Shell } from "@/design/shell";

import "@/styles/design/pages/news.css";

const path = "/news";

export const metadata: Metadata = pageMetadata(path);

export default function NewsPage(): React.JSX.Element {
  return (
    <Shell path={path} script={<PageScript />}>
      <Top title="News" line="What Zoorik ships, and what changes in Kubernetes, cloud and FinOps.">
        <Sheet>
          <div className="news-first">
            <p className="news-day">3 November 2026</p>
            <div>
              <h2>Zoorik joins Microsoft for Startups</h2>
              <More href="/about#programs">About the programs</More>
            </div>
          </div>
        </Sheet>
      </Top>
      <Side id="zoorik" title="From Zoorik">
        <Rows
          items={[
            {
              title: "Zoorik joins the NVIDIA Inception Program",
              text: "NVIDIA’s program for startups.",
              href: "/about#programs",
              left: "27 October 2026",
            },
            {
              title: "The free assessment writes one PDF",
              text: "One command shows your estimated saving at list price.",
              href: "/assessment",
              left: "17 October 2026",
            },
            {
              title: "Install Zoorik with Helm or Terraform",
              text: "A public Helm chart, and Terraform modules for AKS and EKS.",
              href: "/open-source",
              left: "16 October 2026",
            },
            {
              title: "58% less machine cost on our own cluster",
              text: "Eight days after we connected it to Zoorik.",
              href: "/coral-value-lab",
              left: "12 October 2026",
            },
          ]}
        />
      </Side>
      <Side id="radar" title="Radar" line="News from other sources, in our own words.">
        <Tabs label="Subject" names={["All", "Kubernetes", "FinOps", "Cloud"]} />
        <Rows
          items={[
            {
              title: "EKS clusters cost six times more per hour in extended support",
              text: "Amazon EKS pricing",
              href: "https://aws.amazon.com/eks/pricing/",
              left: "18 October 2026",
              group: "cloud",
            },
            {
              title: "AI speeds up FinOps, says the AWS cost team",
              text: "AWS Cloud Financial Management Blog",
              href: "https://aws.amazon.com/blogs/aws-cloud-financial-management/strengthening-finops-culture-in-the-age-of-ai/",
              left: "18 October 2026",
              group: "finops",
            },
            {
              title: "A fix keeps AKS consolidation from swapping nodes of the same size",
              text: "Azure Karpenter provider on GitHub",
              href: "https://github.com/Azure/karpenter-provider-azure/pull/2002",
              left: "16 October 2026",
              group: "kubernetes",
            },
            {
              title: "AKS-managed egress can now use StandardV2 NAT Gateway",
              text: "AKS Engineering Blog",
              href: "https://blog.aks.azure.com/2026/10/14/standardv2-nat-gateway-aks-managed-egress",
              left: "14 October 2026",
              group: "cloud",
            },
            {
              title: "A new EKS node image fixes a kernel panic that rebooted nodes",
              text: "Amazon EKS AMI on GitHub, AL2023 v20261012",
              href: "https://github.com/awslabs/amazon-eks-ami/releases/tag/v20261012",
              left: "14 October 2026",
              group: "cloud",
            },
            {
              title: "Karpenter merges VPA-aware consolidation behind an alpha gate",
              text: "Karpenter on GitHub",
              href: "https://github.com/kubernetes-sigs/karpenter/pull/3235",
              left: "13 October 2026",
              group: "kubernetes",
            },
            {
              title: "GPUs on Kubernetes leave teams to build their own cost attribution",
              text: "The New Stack",
              href: "https://thenewstack.io/gpus-on-kubernetes/",
              left: "12 October 2026",
              group: "finops",
            },
            {
              title: "Karpenter v1.15.0 puts node repair under disruption budgets",
              text: (
                <>
                  Karpenter on GitHub. It also sets <code>consolidateAfter</code> to 0s by default.
                </>
              ),
              href: "https://github.com/kubernetes-sigs/karpenter/releases/tag/v1.15.0",
              left: "10 October 2026",
              group: "kubernetes",
            },
            {
              title: "The scope of FOCUS 1.5 is frozen",
              text: "FinOps Foundation",
              href: "https://focus.finops.org/focus-1-5-release-scope/",
              left: "8 October 2026",
              group: "finops",
            },
            {
              title: "FOCUS 1.5 may bring a preview of SKU prices",
              text: "FOCUS specification on GitHub",
              href: "https://github.com/FinOps-Open-Cost-and-Usage-Spec/FOCUS_Spec/pull/2752",
              left: "8 October 2026",
              group: "finops",
            },
            {
              title: "AI budgets miss idle infrastructure and hidden tooling",
              text: "FinOps Foundation",
              href: "https://www.finops.org/insights/ai-spend-budget-busters/",
              left: "6 October 2026",
              group: "finops",
            },
          ]}
        />
      </Side>
      <Side id="e-mail" title="By e-mail">
        <Rows
          items={[
            { title: "Zoorik News on Medium", href: "https://medium.com/zoorik" },
            { title: "Zoorik News on Substack", href: "https://zoorik.substack.com" },
          ]}
        />
        <p className="news-mark">
          © 2025 NVIDIA, the NVIDIA logo, and NVIDIA Inception are trademarks and/or registered
          trademarks of NVIDIA Corporation in the U.S. and other&nbsp;countries.
        </p>
      </Side>
      <Close />
    </Shell>
  );
}
