import type { Metadata } from "next";

import { PageScript } from "@/design/behaviour/page-script";
import { Blocks, Close, Questions, Rows, Side, Top } from "@/design/kit";
import { pageMetadata } from "@/design/metadata";
import { Shell } from "@/design/shell";

const path = "/cloud-cost-optimization-library";

export const metadata: Metadata = pageMetadata(path);

export default function CloudCostOptimizationToolsPage(): React.JSX.Element {
  return (
    <Shell path={path} script={<PageScript />}>
      <Top
        title="Cloud cost management tools"
        line="For Azure and AWS: what each tool does, and whether it acts or only recommends."
        kind="read"
      />
      <Side
        id="kubernetes"
        title="Kubernetes"
        line="They change what apps reserve, or the nodes they run on. All of them act on their own."
      >
        <Rows
          items={[
            {
              title: "Zoorik",
              text: "Sets apps to real use and moves them onto fewer, cheaper machines.",
              href: "/how-zoorik-works",
            },
            {
              title: "Cast AI",
              text: "Automates pod sizing, node autoscaling, Spot use and bin-packing.",
              href: "https://cast.ai",
            },
            {
              title: "ScaleOps",
              text: "Self-hosted. Sizes pods in real time and manages replicas and nodes.",
              href: "https://scaleops.com",
            },
            {
              title: "PerfectScale by DoiT",
              text: "Applies pod sizing automatically and tunes Karpenter settings.",
              href: "https://www.perfectscale.io",
            },
            {
              title: "Kubex",
              text: "Sizes pods at admission, tunes HPAs and recommends node types.",
              href: "https://kubex.ai",
            },
            {
              title: "StormForge by CloudBolt",
              text: "Sizes container requests and limits with machine learning.",
              href: "https://www.cloudbolt.io/stormforge/",
            },
            {
              title: "Spot Ocean",
              text: "Bin-packs pods and mixes Spot, reserved and on-demand capacity.",
              href: "https://www.flexera.com/more/spot",
            },
            {
              title: "Karpenter",
              text: "Launches nodes that fit, and consolidates onto fewer or cheaper ones.",
              href: "https://karpenter.sh",
            },
            {
              title: "Kubernetes Cluster Autoscaler",
              text: "Adds nodes for pending pods and removes underused ones.",
              href: "https://github.com/kubernetes/autoscaler/tree/master/cluster-autoscaler",
            },
            {
              title: "Vertical Pod Autoscaler",
              text: "Recommends pod CPU and memory requests, and can apply them.",
              href: "https://github.com/kubernetes/autoscaler/tree/master/vertical-pod-autoscaler",
            },
          ]}
        />
      </Side>
      <Side
        id="finops"
        title="FinOps"
        line="They allocate cost, or manage discounts and rules. All act, and the first four also recommend."
      >
        <Rows
          items={[
            {
              title: "IBM Kubecost",
              text: "Allocates Kubernetes cost, gives sizing advice and can automate it.",
              href: "https://www.apptio.com/products/kubecost/",
            },
            {
              title: "Vantage",
              text: "Allocates costs, recommends savings and can buy Savings Plans.",
              href: "https://www.vantage.sh",
            },
            {
              title: "ProsperOps",
              text: "Manages commitment discounts autonomously on AWS and Azure.",
              href: "https://www.prosperops.com",
            },
            {
              title: "nOps",
              text: "Buys and manages Reserved Instances and Savings Plans automatically.",
              href: "https://www.nops.io",
            },
            {
              title: "Xosphere IQ",
              text: "Runs Spot capacity autonomously on AWS.",
              href: "https://www.xosphere.io",
            },
            {
              title: "Cloud Custodian",
              text: "Open source rules that stop, retype, tag or delete cloud resources.",
              href: "https://cloudcustodian.io",
            },
          ]}
        />
      </Side>
      <Side
        id="cloud-providers"
        title="From Azure and AWS"
        line="Azure Advisor and Cost Optimization Hub only recommend. The other three also act."
      >
        <Rows
          items={[
            {
              title: "Azure Advisor",
              text: "A free Azure service that recommends cost and other improvements.",
              href: "https://azure.microsoft.com/en-us/products/advisor/",
            },
            {
              title: "AKS node auto provisioning",
              text: "Launches VM sizes for pending pods and removes underused nodes.",
              href: "https://learn.microsoft.com/en-us/azure/aks/node-auto-provisioning",
            },
            {
              title: "AWS Compute Optimizer",
              text: "Recommends sizes, flags idle resources, and can apply some of its EBS advice.",
              href: "https://aws.amazon.com/compute-optimizer/",
            },
            {
              title: "AWS Cost Optimization Hub",
              text: "Gathers advice on size, idle resources and commitments across accounts.",
              href: "https://aws.amazon.com/aws-cost-management/cost-optimization-hub/",
            },
            {
              title: "Amazon EKS Auto Mode",
              text: "AWS manages compute autoscaling for EKS, on Karpenter.",
              href: "https://aws.amazon.com/eks/auto-mode/",
            },
          ]}
        />
      </Side>
      <Side id="compare" title="Compare with Zoorik">
        <Rows
          items={[
            {
              title: "StormForge vs Zoorik",
              text: "Pod requests, replicas and nodes on AKS and EKS.",
              href: "/cloud-cost-optimization-library/zoorik-vs-stormforge",
            },
            {
              title: "Azure Advisor vs Zoorik",
              text: "Recommendations across Azure, or changes made inside AKS.",
              href: "/cloud-cost-optimization-library/zoorik-vs-azure-advisor",
            },
            {
              title: "AWS Compute Optimizer vs Zoorik",
              text: "Recommendations across AWS, or changes made inside EKS.",
              href: "/cloud-cost-optimization-library/zoorik-vs-aws-compute-optimizer",
            },
            {
              title: "Kubernetes cost optimization tools",
              text: "Autoscalers and platforms for AKS and EKS, and how each acts.",
              href: "/cloud-cost-optimization-library/zoorik-alternatives",
            },
          ]}
        />
      </Side>
      <Side id="questions" title="Questions">
        <Questions
          items={[
            {
              id: "what-are-the-best-cloud-cost-optimization-tools",
              question: "What are the best cloud cost optimization tools?",
              answer: (
                <Blocks>
                  <p>That depends on where your cost&nbsp;sits.</p>
                  <ul>
                    <li>
                      <b>Kubernetes clusters:</b> Zoorik, Cast AI and Karpenter change pod requests
                      or nodes, so fewer or cheaper machines run.
                    </li>
                    <li>
                      <b>Commitments:</b> ProsperOps and nOps manage Savings Plans and Reserved
                      Instances.
                    </li>
                    <li>
                      <b>VMs, databases and the rest:</b> AWS Compute Optimizer and Azure Advisor
                      recommend sizes and flag idle resources.
                    </li>
                  </ul>
                </Blocks>
              ),
            },
            {
              id: "what-is-kubecost",
              question: "What is Kubecost?",
              answer:
                "Kubecost, now IBM Kubecost, is Kubernetes cost software. It shows each team its share of the cluster’s cost, gives sizing advice, and can automate request sizing and namespace turndown. Kubecost also created OpenCost, an open source CNCF project.",
            },
            {
              id: "what-is-cloudbolt",
              question: "What is CloudBolt?",
              answer:
                "CloudBolt sells CloudBolt CMP, for hybrid cloud governance and provisioning, and a platform for cloud resellers. In March 2025 it bought StormForge, which sizes Kubernetes container requests.",
            },
            {
              id: "what-is-aws-cost-optimization-hub",
              question: "What is AWS Cost Optimization Hub?",
              answer:
                "An AWS cost management feature. It gathers recommendations on size, idle resources, Savings Plans and Reserved Instances across your AWS accounts and Regions, and its estimates take the commitments you already have into account. The advice on size and idle resources comes from AWS Compute Optimizer.",
            },
            {
              id: "are-aws-and-azure-cost-management-tools-free",
              question: "Are AWS and Azure cost management tools free?",
              answer: (
                <Blocks>
                  <ul>
                    <li>
                      <b>Azure Advisor and Microsoft Cost Management:</b> free for Azure. Some
                      Advisor fixes cost money once applied, such as VM backup.
                    </li>
                    <li>
                      <b>AWS Cost Explorer:</b> free in the console. Each paginated API request is
                      charged.
                    </li>
                    <li>
                      <b>AWS Compute Optimizer:</b> no additional charge. Enhanced infrastructure
                      metrics are paid.
                    </li>
                  </ul>
                </Blocks>
              ),
            },
          ]}
        />
        <p>
          Checked on each company’s own pages on 19&nbsp;October&nbsp;2026. Names are their owners’
          trademarks. Something changed? Write to{" "}
          <a href="mailto:founders@zoorik.com">founders@zoorik.com</a>.
        </p>
      </Side>
      <Close />
    </Shell>
  );
}
