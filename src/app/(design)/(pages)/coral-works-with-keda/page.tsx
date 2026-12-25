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

const path = "/coral-works-with-keda";

export const metadata: Metadata = pageMetadata(path);

export default function WorksWithKedaPage(): React.JSX.Element {
  return (
    <Shell path={path} script={<PageScript />}>
      <Top
        title="Zoorik works with KEDA"
        line="KEDA decides how many copies run. Zoorik makes sure they fit on fewer machines."
      >
        <Sheet>
          <Table
            head={["Who does what", "KEDA", "Zoorik"]}
            rows={[
              [
                "Number of copies",
                "Sets it from your triggers, down to zero.",
                "Never takes over the scaler KEDA creates.",
              ],
              [
                "CPU and memory",
                "Does not change them.",
                "Sets them to real use, while the app keeps running.",
              ],
              [
                "Spare machines",
                "Does not add or remove machines.",
                "Empties underused ones, and removes them one by one.",
              ],
              [
                "While apps move",
                "Starts a new copy when Zoorik asks.",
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
              title: "KEDA sets the number",
              text: "It reads your triggers, and starts as many copies as they call for.",
            },
            {
              title: "Switch it on",
              text: "Turn on “Automatically optimize” for one app, or for every app a policy covers.",
            },
            {
              title: "Each copy asks for less",
              text: "Zoorik starts small and goes further as it learns each app, while the app keeps running.",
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
              name: "Nothing to install for KEDA",
              value:
                "Connect lets the agent read your ScaledObjects, so Zoorik knows which apps KEDA scales.",
            },
            {
              name: "Off until you say so",
              value: "Zoorik only recommends until you switch on “Automatically optimize”.",
            },
            {
              name: "Cheaper machines",
              value: (
                <>
                  Switch on Node optimization, and{" "}
                  <a href="/coral-works-with-karpenter">Karpenter</a> on EKS or{" "}
                  <a href="/coral-works-with-aks-node-auto-provisioning">node auto provisioning</a>{" "}
                  on AKS launches them.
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
              id: "does-zoorik-change-my-scaledobject",
              question: "Does Zoorik change my ScaledObject?",
              answer:
                "Only while an app moves to a cheaper machine, and only its minimum and maximum, which Zoorik then puts back. Your triggers, other settings and Git stay as they are.",
            },
            {
              id: "could-a-smaller-size-make-keda-add-copies",
              question: "Could a smaller size make KEDA add copies?",
              answer:
                "With a trigger on a percentage of CPU or memory, it could: the same load is a larger share of a smaller size. For a CPU trigger, Zoorik first replays your recent load, and takes the smaller size only if it still saves money.",
            },
            {
              id: "what-happens-to-kedas-copies-when-a-machine-goes",
              question: "What happens to KEDA’s copies when a machine goes?",
              answer: (
                <>
                  The copies on other machines keep serving. An app with a single copy gets a new
                  one first, or moves live. The mark <code>karpenter.sh/do-not-disrupt</code> keeps
                  an app and its machine in place.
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
              title: "HPAs and VPAs",
              text: "Which autoscalers Zoorik creates, takes over or leaves alone.",
              href: "/coral-guide#hpas-and-vpas",
            },
            {
              title: "What is KEDA?",
              text: "Scalers, ScaledObjects and scaling to zero.",
              href: "/learn/what-is-keda",
            },
            {
              title: "KEDA vs Karpenter",
              text: "Copies, machines, and the requests in between.",
              href: "/learn/keda-vs-karpenter",
            },
          ]}
        />
      </Side>
      <WorksWith />
      <Close />
    </Shell>
  );
}
