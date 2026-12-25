import type { Metadata } from "next";

import { PageScript } from "@/design/behaviour/page-script";
import {
  Close,
  Facts,
  Flow,
  Part,
  Questions,
  Rows,
  Sheet,
  Side,
  Table,
  Top,
  WorksWith,
} from "@/design/kit";
import { pageMetadata } from "@/design/metadata";
import { Shell } from "@/design/shell";

const path = "/coral-works-with-cluster-autoscaler";

export const metadata: Metadata = pageMetadata(path);

export default function WorksWithClusterAutoscalerPage(): React.JSX.Element {
  return (
    <Shell path={path} script={<PageScript />}>
      <Top
        title="Zoorik works with Cluster Autoscaler"
        line="The Cluster Autoscaler adds machines. Zoorik makes sure you need fewer of them."
      >
        <Sheet>
          <Table
            head={["Who does what", "Cluster Autoscaler", "Zoorik"]}
            rows={[
              [
                "CPU and memory",
                "Reads them to add or remove machines.",
                "Sets them to real use, while the app keeps running.",
              ],
              [
                "New machines",
                "Adds them in the sizes you set up.",
                "With Node optimization, chooses cheaper ones.",
              ],
              [
                "Spare machines",
                "Removes one when its apps fit elsewhere.",
                "With Node optimization, removes underused ones.",
              ],
              [
                "While apps move",
                "Keeps to your disruption budgets.",
                "Has a ready copy running first, or moves the running app live.",
              ],
            ]}
          />
        </Sheet>
      </Top>
      <Part id="together" title="How they work together">
        <Flow
          items={[
            {
              title: "Switch it on",
              text: "Turn on “Automatically optimize” for one app, or for every app a policy covers.",
            },
            {
              title: "Apps ask for less",
              text: "Zoorik starts small and goes further as it learns each app, while the app keeps running.",
            },
            {
              title: "Fewer machines are needed",
              text: "The Cluster Autoscaler now sees that the same apps fit on fewer of them.",
            },
            {
              title: "Spare machines go",
              text: "The Cluster Autoscaler removes those it no longer needs.",
            },
          ]}
        />
      </Part>
      <Side id="setup" title="Setup">
        <Facts
          items={[
            {
              name: "Without Node optimization",
              value: "The Cluster Autoscaler stays. Zoorik sets your apps to real use.",
            },
            {
              name: "With Node optimization",
              value: (
                <>
                  Connect turns the Cluster Autoscaler off, and sets up{" "}
                  <a href="/coral-works-with-karpenter">Karpenter</a> on EKS or{" "}
                  <a href="/coral-works-with-aks-node-auto-provisioning">node auto provisioning</a>{" "}
                  on AKS. It lists every change first, and <code>--dry-run</code> shows them without
                  changing anything. On EKS an admission policy keeps it off, so take it out of your
                  Helm or GitOps code.
                </>
              ),
            },
            {
              name: "When you disconnect",
              value:
                "Your node pools come back as they were. On AKS, node auto provisioning stays on, and the Cluster Autoscaler off.",
            },
            {
              name: "Pools in Terraform",
              value: (
                <>
                  Tell Terraform{" "}
                  <a href="/coral-works-with-terraform#setup">which fields to ignore</a>, or each
                  apply resets them.
                </>
              ),
            },
          ]}
        />
      </Side>
      <Side id="questions" title="Questions">
        <Questions
          items={[
            {
              id: "what-happens-when-traffic-surges",
              question: "What happens when traffic surges?",
              answer:
                "Your autoscaler adds copies, and the waiting copies make the Cluster Autoscaler add machines. Zoorik does not hold it back.",
            },
            {
              id: "does-the-cluster-autoscaler-look-at-requests-or-at-real-use",
              question: "Does the Cluster Autoscaler look at requests or at real use?",
              answer:
                "At requests. An app that asks for too much keeps machines running, until Zoorik sets it to its real use.",
            },
            {
              id: "why-does-node-optimization-need-karpenter",
              question: "Why does Node optimization need Karpenter?",
              answer:
                "The Cluster Autoscaler picks only among the sizes you set up. Karpenter launches any size that fits your apps, so Zoorik can choose a cheaper one. On AKS, node auto provisioning runs Karpenter for you.",
            },
          ]}
        />
      </Side>
      <Side id="read" title="Read more">
        <Rows
          items={[
            {
              title: "Node optimization",
              text: "How Zoorik empties machines and removes them.",
              href: "/coral-guide#node-optimization",
            },
            {
              title: "Cluster Autoscaler not scaling down",
              text: "Why an underused machine stays, and the fix.",
              href: "/learn/cluster-autoscaler-not-scaling-down",
            },
            {
              title: "Karpenter vs Cluster Autoscaler",
              text: "Which one to run on EKS or AKS.",
              href: "/learn/karpenter-vs-cluster-autoscaler",
            },
          ]}
        />
      </Side>
      <WorksWith />
      <Close />
    </Shell>
  );
}
