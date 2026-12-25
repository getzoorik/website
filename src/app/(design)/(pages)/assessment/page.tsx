import type { Metadata } from "next";

import { PageScript } from "@/design/behaviour/page-script";
import { Blocks, Close, Code, Facts, Flow, Part, Questions, Rows, Side, Top } from "@/design/kit";
import { pageMetadata } from "@/design/metadata";
import { Shell } from "@/design/shell";

import "@/styles/design/pages/assessment.css";

const path = "/assessment";

export const metadata: Metadata = pageMetadata(path);

export default function AssessmentPage(): React.JSX.Element {
  return (
    <Shell path={path} script={<PageScript />}>
      <Top
        title="Free cluster assessment"
        line="One command reads your AKS and EKS clusters and writes one PDF of everything you could save."
      >
        <div className="assessment-run">
          <Code
            text={"$ npx zoorik assess"}
            output={"✓ Clusters read\nReport: zoorik-assessment-20261126-0930.pdf"}
          />
        </div>
      </Top>
      <Part id="run" title="How it works">
        <Flow
          items={[
            {
              title: "Run it",
              text: "In your terminal, with Python, kubectl, and az or aws signed in. Or in Cloud Shell, which has them.",
            },
            {
              title: "Open the PDF",
              text: "It shows your cost today, what it could be, and where each saving comes from.",
            },
            {
              title: "Decide",
              text: "Nothing in your cluster has changed. The next step is yours.",
            },
          ]}
        />
      </Part>
      <Side id="what-it-does" title="What it does">
        <Facts
          items={[
            {
              name: "Reads",
              value:
                "Your AKS and EKS clusters, and five minutes of what their pods use. Your VMs, disks, load balancers and unused resources, and what they did in the last 14 days. A week of what your machines and disks cost, and list and spot prices. Never Secrets or ConfigMaps.",
            },
            {
              name: "Runs",
              value: (
                <>
                  <code>az aks command invoke</code>, only for a private AKS cluster or one limited
                  to authorized IP ranges. One command inside each VM that reads its disk use, only
                  after you answer&nbsp;y.
                </>
              ),
            },
            {
              name: "Sends",
              value: (
                <>
                  Nothing. The code is{" "}
                  <a href="https://github.com/getzoorik/assessment" target="_blank" rel="noopener">
                    open source
                  </a>
                  , under Apache-2.0.
                </>
              ),
            },
          ]}
        />
      </Side>
      <Side id="before-you-run" title="Before you run it">
        <Questions
          items={[
            {
              id: "how-long-does-it-take",
              question: "How long does it take?",
              answer:
                "A little over 5 minutes. Private AKS clusters, large clusters, and many clusters or VMs take longer.",
            },
            {
              id: "what-access-does-it-need",
              question: "What access does it need?",
              answer: (
                <Blocks>
                  <ul>
                    <li>
                      Azure: Reader on the subscriptions, and on each cluster the Azure Kubernetes
                      Service Cluster User Role and the right to list its nodes and pods. Run
                      Command for a private or IP-limited cluster, and for the read inside VMs.
                    </li>
                    <li>
                      AWS: read-only access to EKS, EC2, load balancers, CloudWatch, prices and cost
                      data, and on each EKS cluster an access entry with AmazonEKSAdminViewPolicy.
                      Systems Manager Run Command for the read inside VMs.
                    </li>
                  </ul>
                </Blocks>
              ),
            },
            {
              id: "how-is-the-saving-worked-out",
              question: "How is the saving worked out?",
              answer: (
                <Blocks>
                  <p>
                    At public list prices. For clusters, each step works on what the step before
                    left: smaller pods, spare machines, cheaper machine types, packing across pools,
                    fewer copies at quiet times, and&nbsp;spot.
                  </p>
                  <p>
                    <a
                      href="https://github.com/getzoorik/assessment#how-the-estimate-works"
                      target="_blank"
                      rel="noopener"
                    >
                      How the estimate works
                    </a>
                  </p>
                </Blocks>
              ),
            },
          ]}
        />
      </Side>
      <Side id="after" title="After the run">
        <Rows
          items={[
            {
              title: "Send us your PDF",
              text: "A founder replies within 24 hours.",
              href: "mailto:founders@zoorik.com?subject=Cloud%20cost%20assessment",
            },
            {
              title: "Book 30 minutes",
              text: "Walk through your report with the people who build Zoorik.",
              href: "https://cal.com/zoorik/talk",
            },
          ]}
        />
      </Side>
      <Close />
    </Shell>
  );
}
