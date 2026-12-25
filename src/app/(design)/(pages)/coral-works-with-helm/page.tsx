import type { Metadata } from "next";

import { PageScript } from "@/design/behaviour/page-script";
import {
  Close,
  Code,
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

const path = "/coral-works-with-helm";

export const metadata: Metadata = pageMetadata(path);

export default function WorksWithHelmPage(): React.JSX.Element {
  return (
    <Shell path={path} script={<PageScript />}>
      <Top
        title="Zoorik works with Helm"
        line="Install Zoorik from our chart, by hand or through Argo CD or Flux."
      >
        <Sheet>
          <Table
            head={["Who does what", "Helm", "Zoorik"]}
            rows={[
              [
                "The agent",
                "Installs it, and upgrades it with the chart.",
                "Connects through it, and starts reading your cluster.",
              ],
              ["Your charts", "Applies them as you wrote them.", "Never edits them."],
              [
                "CPU and memory",
                "Starts each app with the values in your chart.",
                "Sets them to real use, while the app keeps running.",
              ],
              [
                "Number of copies",
                "Creates the autoscalers in your charts.",
                "Never takes one of them over.",
              ],
            ]}
          />
        </Sheet>
      </Top>
      <Part id="together" title="How they work together">
        <Flow
          items={[
            {
              title: "Helm deploys",
              text: "Your charts go out as usual, with the values you wrote.",
            },
            {
              title: "Switch it on",
              text: "Turn on “Automatically optimize” for one app, or for every app a policy covers.",
            },
            {
              title: "New copies start right",
              text: "Zoorik sets the CPU and memory of each new copy as it starts.",
            },
            {
              title: "Running apps follow",
              text: "Zoorik resizes them while they keep running.",
            },
          ]}
        />
      </Part>
      <Side id="setup" title="Setup">
        <Code
          text={
            "$ helm install coral-agent \\\n  oci://ghcr.io/getzoorik/charts/coral-agent \\\n  --namespace default \\\n  --set controlPlaneUrl=<control plane origin> \\\n  --set connectToken.value=<connect token>"
          }
        />
        <Facts
          items={[
            {
              name: "Origin and token",
              value:
                "Both come from the Zoorik console. The token works once, and expires after one hour.",
            },
            {
              name: "Node optimization",
              value: (
                <>
                  Run <code>zoorikctl cluster connect</code> once as well. It sets up your machines,
                  and the permission to remove them.
                </>
              ),
            },
            {
              name: "Argo CD and Flux",
              value: (
                <>
                  Your charts and your Git keep their own values, so neither sees drift. For the
                  Zoorik chart itself,{" "}
                  <a
                    href="https://artifacthub.io/packages/helm/zoorik/coral-agent"
                    target="_blank"
                    rel="noopener"
                  >
                    ignore a few fields
                  </a>
                  .
                </>
              ),
            },
            {
              name: "Already connected with zoorikctl",
              value: "Disconnect first, then install the chart with a new token.",
            },
          ]}
        />
      </Side>
      <Side id="questions" title="Questions">
        <Questions
          items={[
            {
              id: "will-zoorik-add-autoscalers-my-chart-does-not-have",
              question: "Will Zoorik add autoscalers my chart does not have?",
              answer:
                "It can, for an app that has none. To set only CPU and memory, choose “Vertical” as the Optimization type of the policy. When you switch automation off, Zoorik removes the ones it added.",
            },
            {
              id: "does-a-limit-in-my-chart-hold-zoorik-back",
              question: "Does a limit in my chart hold Zoorik back?",
              answer:
                "No. Where your limit is below the new size, Zoorik raises it. A maximum in a policy does hold it, and so do the LimitRange and ResourceQuota of the namespace.",
            },
            {
              id: "can-my-chart-keep-an-app-out",
              question: "Can my chart keep an app out?",
              answer: (
                <>
                  Yes. Add the label <code>{'coral.zoorik.com/ignore: "true"'}</code> to the app or
                  its namespace. Zoorik then leaves its CPU, memory and autoscalers alone. The app
                  can still move to another machine.
                </>
              ),
            },
            {
              id: "how-do-i-uninstall-it",
              question: "How do I uninstall it?",
              answer: (
                <>
                  Run <code>zoorikctl cluster disconnect</code>. It moves your apps off Zoorik’s
                  machines, hands back what Zoorik changed, and removes the Helm release last:{" "}
                  <a href="/coral-guide#disconnect">Disconnect</a>. Do not run{" "}
                  <code>helm uninstall</code> first. It deletes the agent’s key, and Zoorik’s
                  machines and changes stay behind.
                </>
              ),
            },
          ]}
        />
      </Side>
      <Side id="read" title="Read more">
        <Rows
          items={[
            {
              title: "The chart",
              text: "Its values, Argo CD, Flux and upgrades.",
              href: "https://artifacthub.io/packages/helm/zoorik/coral-agent",
            },
            {
              title: "Workload optimization",
              text: "How each size is worked out and applied.",
              href: "/coral-guide#workload-optimization",
            },
            {
              title: "Kubernetes resource requests",
              text: "What they are, and why they set your cloud cost.",
              href: "/learn/glossary/kubernetes-resource-requests",
            },
          ]}
        />
      </Side>
      <WorksWith />
      <Close />
    </Shell>
  );
}
