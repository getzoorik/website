import type { Metadata } from "next";

import { PageScript } from "@/design/behaviour/page-script";
import { Card, Cards, HelpLine, Rows, Side, Top } from "@/design/kit";
import { pageMetadata } from "@/design/metadata";
import { Shell } from "@/design/shell";

const path = "/docs";

export const metadata: Metadata = pageMetadata(path);

export default function DocsPage(): React.JSX.Element {
  return (
    <Shell path={path} script={<PageScript />}>
      <Top title="Docs" line="Everything you need to set up and run Zoorik on AKS and EKS.">
        <Cards n={3}>
          <Card
            title="Product guide"
            icon="book"
            shade={1}
            text="Connect a cluster, see what changes, and stay in control."
            href="/coral-guide"
          />
          <Card
            title="FAQ"
            icon="help"
            shade={2}
            text="Sizing, safety, autoscalers, nodes and security."
            href="/coral-faq"
          />
          <Card
            title="Troubleshooting"
            icon="tool"
            shade={3}
            text="When a cluster does not connect, or a node is not removed."
            href="/coral-troubleshooting"
          />
        </Cards>
      </Top>
      {/* the address older links and e-mails carry */}
      <span id="coral" />
      <Side id="install" title="Install">
        <Rows
          items={[
            {
              title: "zoorikctl",
              text: "One command connects the cluster and sets up the cloud permissions.",
              href: "/coral-guide#connect-a-cluster",
            },
            {
              title: "Kubernetes extension",
              text: "From Microsoft Azure or AWS, with the account you already use.",
              href: "/marketplaces",
            },
            {
              title: "Helm",
              text: "The agent’s chart, for Helm, Argo CD or Flux.",
              href: "/coral-works-with-helm",
            },
            {
              title: "Terraform",
              text: "The cloud permissions and the agent, as code.",
              href: "/coral-works-with-terraform",
            },
          ]}
        />
      </Side>
      <Side id="works-with" title="Works with">
        <Rows
          items={[
            {
              title: "Karpenter",
              text: "Launches the machines on EKS.",
              href: "/coral-works-with-karpenter",
            },
            {
              title: "AKS node auto provisioning",
              text: "Launches the machines on AKS.",
              href: "/coral-works-with-aks-node-auto-provisioning",
            },
            {
              title: "Cluster Autoscaler",
              text: "Adds machines when apps wait for room.",
              href: "/coral-works-with-cluster-autoscaler",
            },
            {
              title: "KEDA",
              text: "Sets how many pods run. Zoorik sets the size of each one.",
              href: "/coral-works-with-keda",
            },
          ]}
        />
      </Side>
      <Side id="open-source" title="Open source">
        <Rows
          items={[
            {
              title: "Projects",
              text: "zoorikctl, kubernetes-scenarios, the assessment, the Terraform modules and the Helm chart.",
              href: "/open-source",
            },
            {
              title: "Contributing",
              text: "Pick an issue, run a repository, open a pull request.",
              href: "/docs/contributing",
            },
          ]}
        />
      </Side>
      <HelpLine />
    </Shell>
  );
}
