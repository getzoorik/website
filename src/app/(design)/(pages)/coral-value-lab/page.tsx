import type { Metadata } from "next";

import { PageScript } from "@/design/behaviour/page-script";
import {
  Bars,
  Cells,
  Close,
  Facts,
  More,
  Part,
  Sheet,
  Side,
  Steps,
  Table,
  Top,
} from "@/design/kit";
import { pageMetadata } from "@/design/metadata";
import { Shell } from "@/design/shell";

import "@/styles/design/pages/value-lab.css";

const path = "/coral-value-lab";

export const metadata: Metadata = pageMetadata(path);

export default function ValueLabPage(): React.JSX.Element {
  return (
    <Shell path={path} script={<PageScript />}>
      <Top
        title="58% less machine cost in eight days"
        line="Our own AKS development cluster, connected to Zoorik on 4 October 2026."
      >
        <Sheet>
          <Bars
            items={[
              { figure: "$368.65", line: "a month, before Zoorik", value: 368.65, used: 154.76 },
              { figure: "$154.76", line: "a month, eight days after", value: 154.76 },
            ]}
          />
          <p className="lab-basis">What the cluster’s machines cost at Azure list&nbsp;prices.</p>
        </Sheet>
      </Top>
      <Side
        id="the-starting-point"
        title="The starting point"
        line="The cluster runs our API, our consoles and our deployment tooling. It was sized for safety, not for what the apps used."
      >
        <Facts
          items={[
            { name: "System machine", value: "2 CPU, $73.73 a month. Azure requires it." },
            { name: "First worker", value: "4 CPU, $147.46 a month." },
            { name: "Second worker", value: "4 CPU, $147.46 a month." },
            { name: "Together", value: "3 machines, 10 CPU, $368.65 a month." },
          ]}
        />
      </Side>
      <Side id="what-coral-did" title="What Zoorik did">
        <Steps
          items={[
            {
              title: "4 October: connected",
              text: (
                <>
                  One <code>zoorikctl</code> command installed the agent. Two days later we let
                  Zoorik remove machines, in this cluster only.
                </>
              ),
            },
            {
              title: "6 October: one worker removed",
              text: (
                <>
                  The apps fit on fewer machines. Zoorik moved them off one 4&nbsp;CPU worker and
                  removed it, autonomously, in under 10&nbsp;minutes. That is{" "}
                  <b>$147.46&nbsp;less&nbsp;a&nbsp;month.</b>
                </>
              ),
            },
            {
              title: "From 8 October: apps set to real use",
              text: "We switched Workload optimization to automatic. By 12 October Zoorik had resized 14 apps. They now reserve 45% less CPU, 0.43 cores instead of 0.78, and 16% less memory, 5.4 GiB instead of 6.4. One app needed more memory, and got it.",
            },
            {
              title: "12 October: a cheaper worker",
              text: (
                <>
                  With one click, Zoorik replaced the other worker, 4&nbsp;CPU from Intel at $147.46
                  a month, with 4&nbsp;CPU from AMD at $81.03, chosen from Azure’s prices. Azure
                  built the machine in under 2&nbsp;minutes. The whole change took 8&nbsp;minutes
                  36&nbsp;seconds. That is <b>$66.43&nbsp;less&nbsp;a&nbsp;month.</b>
                </>
              ),
            },
          ]}
        />
      </Side>
      <Side
        id="how-the-apps-came-through"
        title="Effect on the apps"
        line="How long each app was away while the worker was replaced on 12 October."
      >
        <Facts
          items={[
            {
              name: "Six apps with two copies",
              value: "0 seconds. Our API and both consoles are among them.",
            },
            { name: "Two backend services", value: "82 and 78 seconds." },
            { name: "Deployment tool, five parts", value: "54, 30, 29, 18 and 18 seconds." },
            { name: "Three caches", value: "17, 16 and 16 seconds." },
            { name: "Certificate sync", value: "5 seconds." },
          ]}
        />
        <p>
          The others run a single copy, and each restarted once. None of them could take the warm
          handover, which starts a new copy on another machine before the old one stops. Our GitOps
          tool owns their copy counts, or they are StatefulSets, or they use the
          Recreate&nbsp;strategy.
        </p>
      </Side>
      <Part id="how-the-apps-stayed-safe" title="How the apps stayed safe">
        <Cells
          items={[
            {
              icon: "nodes",
              title: "New machine first",
              text: "The old worker went only after the new one was ready and the apps had moved.",
            },
            {
              icon: "swap",
              title: "One copy at a time",
              text: "An app with two copies always kept one running.",
            },
            {
              icon: "shieldok",
              title: "Disruption budgets",
              text: "Zoorik keeps to every app’s budget, and leaves any machine it cannot empty safely.",
            },
          ]}
        />
      </Part>
      <Side id="how-we-measured" title="How we measured">
        <Facts
          items={[
            {
              name: "Cost",
              value:
                "Azure pay-as-you-go list prices for the cluster’s machines, at 730 hours a month.",
            },
            {
              name: "Restarts",
              value:
                "From the moment an app’s old copy stopped to the moment its new copy was ready.",
            },
            {
              name: "Not measured",
              value:
                "The single-copy apps also restarted once on 6 October, when the first worker was removed. Those times were not taken.",
            },
            {
              name: "Limits",
              value:
                "One cluster, 4 to 12 October 2026, and its own apps. Results depend on each cluster’s apps and machines.",
            },
          ]}
        />
      </Side>
      <Side
        id="the-result"
        title="Before and after"
        more={
          <>
            {" "}
            <More href="/assessment">Estimate your own saving</More>{" "}
            <More href="/value-lab">All studies</More>{" "}
          </>
        }
      >
        <Table
          head={["What", "4 October", "12 October", "Saved"]}
          rows={[
            ["Machines", "3", "2", "1"],
            ["CPU", "10", "6", "4"],
            ["A month", "$368.65", "$154.76", "$213.89"],
            ["A year", "$4,423.80", "$1,857.12", "$2,566.68"],
          ]}
          wide={310}
        />
      </Side>
      <Close />
    </Shell>
  );
}
