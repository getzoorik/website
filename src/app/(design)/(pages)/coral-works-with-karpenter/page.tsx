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

const path = "/coral-works-with-karpenter";

export const metadata: Metadata = pageMetadata(path);

export default function WorksWithKarpenterPage(): React.JSX.Element {
  return (
    <Shell path={path} script={<PageScript />}>
      <Top
        title="Zoorik works with Karpenter"
        line="Karpenter launches the machines. Zoorik makes sure you need fewer and cheaper ones."
      >
        <Sheet>
          <Table
            head={["Who does what", "Karpenter", "Zoorik"]}
            rows={[
              [
                "CPU and memory",
                "Reads them to pick a machine that fits.",
                "Sets them to real use, while the app keeps running.",
              ],
              [
                "New machines",
                "Launches them when apps wait for room.",
                "Chooses cheaper ones that still fit all your apps.",
              ],
              [
                "Spare machines",
                "Removes the ones that stand empty.",
                "Empties underused ones, and removes them one by one.",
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
              text: "Karpenter now sees that the same apps fit on fewer or smaller ones.",
            },
            {
              title: "Spare machines go",
              text: "Zoorik moves the last apps, removes the machine, and takes the next.",
            },
          ]}
        />
      </Part>
      <Side id="setup" title="Setup">
        <Facts
          items={[
            {
              name: "Karpenter already runs",
              value:
                "Connect leaves your installation as it is, adds Zoorik’s own node pool, and sets up the permission to remove machines. Zoorik then moves your apps onto that pool, one machine at a time.",
            },
            {
              name: "No Karpenter yet",
              value: (
                <>
                  Connect installs it when you switch on Node optimization. It lists every change in
                  your AWS account first, and <code>--dry-run</code> shows them without changing
                  anything.
                </>
              ),
            },
            {
              name: "What the install needs",
              value:
                "AWS rights for IAM, SQS, EventBridge, a Fargate profile and cluster updates, and a private subnet in the cluster.",
            },
            {
              name: "Clusters on aws-auth only",
              value: (
                <>
                  Installing Karpenter switches them to <code>API_AND_CONFIG_MAP</code>{" "}
                  authentication, which AWS does not let you turn back.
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
              id: "can-karpenter-pick-bigger-machines-when-traffic-surges",
              question: "Can Karpenter pick bigger machines when traffic surges?",
              answer:
                "Yes. Your autoscaler adds copies, the waiting copies call Karpenter, and it launches what they need. Zoorik does not hold it back.",
            },
            {
              id: "does-zoorik-respect-karpenter-sh-do-not-disrupt",
              question: "Does Zoorik respect karpenter.sh/do-not-disrupt?",
              answer: "Yes. A marked app is never moved, and its machine stays.",
            },
            {
              id: "what-stays-when-i-disconnect",
              question: "What stays when I disconnect?",
              answer: "Karpenter stays, also when connect installed it.",
            },
          ]}
        />
      </Side>
      <Side id="read" title="Read more">
        <Rows
          items={[
            {
              title: "Rebalancing",
              text: "What a rebalance needs, and how it runs.",
              href: "/coral-guide#rebalancing",
            },
            {
              title: "What is Karpenter?",
              text: "How it picks and removes machines.",
              href: "/learn/what-is-karpenter",
            },
            {
              title: "Karpenter consolidation",
              text: "Its policies, budgets and limits.",
              href: "/learn/karpenter-consolidation",
            },
          ]}
        />
      </Side>
      <WorksWith />
      <Close />
    </Shell>
  );
}
