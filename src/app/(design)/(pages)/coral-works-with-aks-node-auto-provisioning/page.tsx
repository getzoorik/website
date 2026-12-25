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

const path = "/coral-works-with-aks-node-auto-provisioning";

export const metadata: Metadata = pageMetadata(path);

export default function WorksWithNodeAutoProvisioningPage(): React.JSX.Element {
  return (
    <Shell path={path} script={<PageScript />}>
      <Top
        title="Zoorik works with AKS node auto provisioning"
        line="Node auto provisioning (NAP) launches the machines. Zoorik makes sure you need fewer and cheaper ones."
      >
        <Sheet>
          <Table
            head={["Who does what", "NAP", "Zoorik"]}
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
              text: "NAP now sees that the same apps fit on fewer or smaller ones.",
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
              name: "NAP is on",
              value:
                "Connect leaves it on, adds Zoorik’s own node pool, and sets up the permission to remove machines. Zoorik then moves your apps onto that pool, one machine at a time.",
            },
            {
              name: "NAP is off",
              value: (
                <>
                  Connect turns it on when you switch on Node optimization. It lists every change in
                  Azure first, and <code>--dry-run</code> shows them without changing anything.
                </>
              ),
            },
            {
              name: "What NAP needs",
              value:
                "Azure CNI networking and a managed identity. It does not run on kubenet, with Calico, or in a cluster with Windows node pools.",
            },
            {
              name: "Workload identity",
              value:
                "Connect turns on workload identity and the OIDC issuer if they are off. Azure does not let you turn the OIDC issuer off again.",
            },
          ]}
        />
      </Side>
      <Side id="questions" title="Questions">
        <Questions
          items={[
            {
              id: "can-nap-pick-bigger-machines-when-traffic-surges",
              question: "Can NAP pick bigger machines when traffic surges?",
              answer:
                "Yes. Your autoscaler adds copies, the waiting copies call NAP, and it launches what they need. Zoorik does not hold it back.",
            },
            {
              id: "does-zoorik-respect-karpenter-sh-do-not-disrupt",
              question: "Does Zoorik respect karpenter.sh/do-not-disrupt?",
              answer: "Yes. A marked app is never moved, and its machine stays.",
            },
            {
              id: "what-stays-when-i-disconnect",
              question: "What stays when I disconnect?",
              answer:
                "NAP stays, also when connect turned it on. So do workload identity and the OIDC issuer.",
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
              title: "AKS node auto provisioning",
              text: "What NAP is, and how to turn it on or off.",
              href: "/learn/aks-node-auto-provisioning",
            },
            {
              title: "Safe to evict and do not disrupt",
              text: "Which tool reads which marker.",
              href: "/learn/safe-to-evict-do-not-disrupt",
            },
          ]}
        />
      </Side>
      <WorksWith />
      <Close />
    </Shell>
  );
}
