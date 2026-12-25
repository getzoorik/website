import type { Metadata } from "next";

import { CalculatorScript } from "@/design/behaviour/calculator-script";
import { PageScript } from "@/design/behaviour/page-script";
import {
  Blocks,
  Close,
  Facts,
  Part,
  Questions,
  Rows,
  Sheet,
  Side,
  Table,
  Top,
  rich,
  vars,
} from "@/design/kit";
import { pageMetadata } from "@/design/metadata";
import { Shell } from "@/design/shell";

import "@/styles/design/pages/calculator.css";

const path = "/eks-and-aks-pricing-calculator";

export const metadata: Metadata = pageMetadata(path);

export default function CalculatorPage(): React.JSX.Element {
  return (
    <Shell
      path={path}
      script={
        <>
          <PageScript />
          <CalculatorScript />
        </>
      }
    >
      <Top
        title="EKS and AKS pricing calculator"
        line="What your nodes cost a month at list price, and how much of them your pods can use."
      >
        <Sheet>
          <div className="calculator">
            <form className="calculator-in" noValidate>
              <div className="field">
                <span id="calculator-cloud">Cloud</span>
                <div
                  className="pick calculator-pick"
                  role="radiogroup"
                  aria-labelledby="calculator-cloud"
                >
                  <button type="button" role="radio" aria-checked="true" data-cloud="azure">
                    Azure (AKS)
                  </button>
                  <button
                    type="button"
                    role="radio"
                    aria-checked="false"
                    tabIndex={-1}
                    data-cloud="aws"
                  >
                    AWS (EKS)
                  </button>
                </div>
              </div>
              <div className="field">
                <label htmlFor="calculator-region">Region</label>
                <select id="calculator-region" autoComplete="off">
                  <option value="0">East US</option>
                  <option value="1">West Europe</option>
                  <option value="2">Central India</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="calculator-type">Machine type</label>
                <select defaultValue="Standard_D4s_v5" id="calculator-type" autoComplete="off">
                  <optgroup label="General purpose">
                    <option value="Standard_D2s_v5">D2s_v5 · 2 vCPUs · 8 GiB</option>
                    <option value="Standard_D4s_v5">D4s_v5 · 4 vCPUs · 16 GiB</option>
                    <option value="Standard_D8s_v5">D8s_v5 · 8 vCPUs · 32 GiB</option>
                    <option value="Standard_D16s_v5">D16s_v5 · 16 vCPUs · 64 GiB</option>
                    <option value="Standard_D4as_v5">D4as_v5 · 4 vCPUs · 16 GiB</option>
                    <option value="Standard_D8as_v5">D8as_v5 · 8 vCPUs · 32 GiB</option>
                  </optgroup>
                  <optgroup label="Compute optimized">
                    <option value="Standard_F4s_v2">F4s_v2 · 4 vCPUs · 8 GiB</option>
                    <option value="Standard_F8s_v2">F8s_v2 · 8 vCPUs · 16 GiB</option>
                    <option value="Standard_F16s_v2">F16s_v2 · 16 vCPUs · 32 GiB</option>
                  </optgroup>
                  <optgroup label="Memory optimized">
                    <option value="Standard_E4s_v5">E4s_v5 · 4 vCPUs · 32 GiB</option>
                    <option value="Standard_E8s_v5">E8s_v5 · 8 vCPUs · 64 GiB</option>
                    <option value="Standard_E16s_v5">E16s_v5 · 16 vCPUs · 128 GiB</option>
                  </optgroup>
                </select>
              </div>
              <div className="field is-half">
                <label htmlFor="calculator-nodes">Nodes</label>
                <input
                  id="calculator-nodes"
                  type="number"
                  inputMode="numeric"
                  min="1"
                  step="1"
                  defaultValue="3"
                  autoComplete="off"
                  aria-describedby="calculator-say"
                />
              </div>
              <div className="field is-half">
                <label htmlFor="calculator-pods">Max pods a node</label>
                <input
                  id="calculator-pods"
                  type="number"
                  inputMode="numeric"
                  min="10"
                  max="250"
                  step="1"
                  defaultValue="250"
                  autoComplete="off"
                  aria-describedby="calculator-say"
                />
              </div>
            </form>
            <div className="calculator-out" aria-live="polite">
              <p className="calculator-sum">
                <b data-out="sum">$420.48</b>
                <span data-out="for">
                  a month for 3 nodes, at list prices of 30&nbsp;October&nbsp;2026
                </span>
              </p>
              <p className="calculator-say" id="calculator-say" hidden />
              <div className="calculator-rest">
                <div className="calculator-bar">
                  <p>
                    <b>CPU for your pods</b>
                    <span data-out="cpu">11.58 of 12 vCPUs</span>
                  </p>
                  <i style={vars({ "--u": ".965" })} data-bar="cpu" aria-hidden="true" />
                </div>
                <div className="calculator-bar">
                  <p>
                    <b>Memory for your pods</b>
                    <span data-out="memory">35.7 of 48 GiB</span>
                  </p>
                  <i style={vars({ "--u": ".74375" })} data-bar="memory" aria-hidden="true" />
                </div>
                <dl className="facts">
                  <div>
                    <dt>One node</dt>
                    <dd data-out="one">$140.16 a month, $0.192 an hour</dd>
                  </div>
                  <div>
                    <dt>
                      <i className="calculator-kept" aria-hidden="true" />
                      Kubernetes keeps
                    </dt>
                    <dd data-out="keeps">0.14 vCPU and 4.1 GiB on each node</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </Sheet>
      </Top>
      <Side
        id="how-much-does-eks-cost"
        title="Cluster fees"
        line="Paid for each cluster, on top of its nodes."
      >
        <Facts
          items={[
            { name: "EKS, standard support", value: "$0.10 an hour, $73 a month." },
            { name: "EKS, extended support", value: "$0.60 an hour, $438 a month." },
            {
              name: (
                <>
                  <span id="how-azure-kubernetes-service-pricing-works">AKS Free</span>
                </>
              ),
              value:
                "No fee, and no financially backed SLA. Microsoft recommends it for clusters with fewer than 10 nodes.",
            },
            { name: "AKS Standard", value: "$0.10 an hour, $73 a month, with an uptime SLA." },
            {
              name: "AKS Premium",
              value: "$0.60 an hour, $438 a month, with an uptime SLA and Long Term Support.",
            },
          ]}
        />
      </Side>
      <Part
        id="azure-prices"
        title="Azure prices for AKS"
        line="The list price of one node for a month, and what is left for your pods at 250 pods a node."
      >
        <Table
          head={[
            "Machine type",
            "vCPUs",
            "Memory",
            "East US",
            "West Europe",
            "Central India",
            "vCPUs left",
            "Memory left",
          ]}
          rows={[
            [
              rich(
                <>
                  <span className="calculator-std">Standard_</span>D2s_v5
                </>,
              ),
              "2",
              "8 GiB",
              "$70.08",
              "$83.95",
              "$73.73",
              "1.9",
              "5.9 GiB",
            ],
            [
              rich(
                <>
                  <span className="calculator-std">Standard_</span>D4s_v5
                </>,
              ),
              "4",
              "16 GiB",
              "$140.16",
              "$167.90",
              "$147.46",
              "3.86",
              "11.9 GiB",
            ],
            [
              rich(
                <>
                  <span className="calculator-std">Standard_</span>D8s_v5
                </>,
              ),
              "8",
              "32 GiB",
              "$280.32",
              "$335.80",
              "$294.92",
              "7.82",
              "26.85 GiB",
            ],
            [
              rich(
                <>
                  <span className="calculator-std">Standard_</span>D16s_v5
                </>,
              ),
              "16",
              "64 GiB",
              "$560.64",
              "$671.60",
              "$589.84",
              "15.74",
              "58.85 GiB",
            ],
            [
              rich(
                <>
                  <span className="calculator-std">Standard_</span>D4as_v5
                </>,
              ),
              "4",
              "16 GiB",
              "$125.56",
              "$151.84",
              "$81.03",
              "3.86",
              "11.9 GiB",
            ],
            [
              rich(
                <>
                  <span className="calculator-std">Standard_</span>D8as_v5
                </>,
              ),
              "8",
              "32 GiB",
              "$251.12",
              "$303.68",
              "$162.06",
              "7.82",
              "26.85 GiB",
            ],
            [
              rich(
                <>
                  <span className="calculator-std">Standard_</span>F4s_v2
                </>,
              ),
              "4",
              "8 GiB",
              "$123.37",
              "$141.62",
              "$124.10",
              "3.86",
              "5.9 GiB",
            ],
            [
              rich(
                <>
                  <span className="calculator-std">Standard_</span>F8s_v2
                </>,
              ),
              "8",
              "16 GiB",
              "$246.74",
              "$283.24",
              "$248.20",
              "7.82",
              "11.9 GiB",
            ],
            [
              rich(
                <>
                  <span className="calculator-std">Standard_</span>F16s_v2
                </>,
              ),
              "16",
              "32 GiB",
              "$494.21",
              "$566.48",
              "$496.40",
              "15.74",
              "26.85 GiB",
            ],
            [
              rich(
                <>
                  <span className="calculator-std">Standard_</span>E4s_v5
                </>,
              ),
              "4",
              "32 GiB",
              "$183.96",
              "$221.92",
              "$189.80",
              "3.86",
              "26.85 GiB",
            ],
            [
              rich(
                <>
                  <span className="calculator-std">Standard_</span>E8s_v5
                </>,
              ),
              "8",
              "64 GiB",
              "$367.92",
              "$443.84",
              "$379.60",
              "7.82",
              "58.85 GiB",
            ],
            [
              rich(
                <>
                  <span className="calculator-std">Standard_</span>E16s_v5
                </>,
              ),
              "16",
              "128 GiB",
              "$735.84",
              "$887.68",
              "$759.20",
              "15.74",
              "122.85 GiB",
            ],
          ]}
          wide={1}
        />
      </Part>
      <Part
        id="aws-prices"
        title="AWS prices for EKS"
        line="The list price of one node for a month, the vCPUs left for your pods, and the memory Kubernetes keeps."
      >
        <Table
          head={[
            "Machine type",
            "vCPUs",
            "Memory",
            "US East (N. Virginia)",
            "EU (Ireland)",
            "Asia Pacific (Mumbai)",
            "vCPUs left",
            "Memory kept",
          ]}
          rows={[
            ["m6i.large", "2", "8 GiB", "$70.08", "$78.11", "$73.73", "1.93", "0.66 GiB"],
            ["m6i.xlarge", "4", "16 GiB", "$140.16", "$156.22", "$147.46", "3.92", "0.97 GiB"],
            ["m6i.2xlarge", "8", "32 GiB", "$280.32", "$312.44", "$294.92", "7.91", "0.97 GiB"],
            ["m6i.4xlarge", "16", "64 GiB", "$560.64", "$624.88", "$589.84", "15.89", "2.86 GiB"],
            ["m7i.xlarge", "4", "16 GiB", "$147.17", "$164.03", "$154.83", "3.92", "0.97 GiB"],
            ["m7i.2xlarge", "8", "32 GiB", "$294.34", "$328.06", "$309.67", "7.91", "0.97 GiB"],
            ["c6i.xlarge", "4", "8 GiB", "$124.10", "$133.15", "$124.10", "3.92", "0.97 GiB"],
            ["c6i.2xlarge", "8", "16 GiB", "$248.20", "$266.30", "$248.20", "7.91", "0.97 GiB"],
            ["c6i.4xlarge", "16", "32 GiB", "$496.40", "$532.61", "$496.40", "15.89", "2.86 GiB"],
            ["r6i.large", "2", "16 GiB", "$91.98", "$102.93", "$94.90", "1.93", "0.66 GiB"],
            ["r6i.xlarge", "4", "32 GiB", "$183.96", "$205.86", "$189.80", "3.92", "0.97 GiB"],
            ["r6i.2xlarge", "8", "64 GiB", "$367.92", "$411.72", "$379.60", "7.91", "0.97 GiB"],
          ]}
          wide={1}
        />
      </Part>
      <Side id="how-the-calculator-works" title="How it works">
        <Questions
          items={[
            {
              id: "what-is-in-the-price",
              question: "What is in the price?",
              answer: (
                <Blocks>
                  <p>
                    The hourly list price of a Linux machine × 730 hours × your nodes, in US
                    dollars. Discounts, reservations and savings plans are left&nbsp;out.
                  </p>
                  <p>
                    It covers the machine only, without its OS disk, network traffic, the cluster
                    fee or the extra charges of AKS&nbsp;Automatic.
                  </p>
                </Blocks>
              ),
            },
            {
              id: "what-does-kubernetes-keep-on-an-aks-node",
              question: "What does Kubernetes keep on an AKS node?",
              answer: (
                <Blocks>
                  <p>On AKS 1.29 and later:</p>
                  <ul>
                    <li>CPU: a fixed amount for each core count, 0.14 vCPU on a node with 4.</li>
                    <li>
                      Memory: 20 MB for each pod the node may run, plus 50 MB, or 25% of the node if
                      that is less. Another 100 Mi stays free.
                    </li>
                    <li>
                      Pods: 250 is the default with Azure CNI Overlay, 110 with kubenet and Azure
                      CNI Pod subnet, 30 with legacy Azure CNI.
                    </li>
                  </ul>
                  <p>
                    The node’s operating system and some AKS features keep some more, so the result
                    is the most your pods can&nbsp;use.
                  </p>
                </Blocks>
              ),
            },
            {
              id: "what-does-kubernetes-keep-on-an-eks-node",
              question: "What does Kubernetes keep on an EKS node?",
              answer: (
                <Blocks>
                  <p>With the Amazon Linux image that AWS optimizes for&nbsp;EKS:</p>
                  <ul>
                    <li>
                      CPU: 6% of the first core, 1% of the second, 0.5% of the third and fourth, and
                      0.25% of each core after that.
                    </li>
                    <li>
                      Memory: 11 MiB for each pod the machine type supports, plus 255 MiB. Another
                      100&nbsp;MiB stays free.
                    </li>
                    <li>
                      Pods: network interfaces × (addresses on each − 1) + 2. A managed node group
                      stops at 110 on nodes with fewer than 30 vCPUs.
                    </li>
                  </ul>
                </Blocks>
              ),
            },
            {
              id: "why-is-the-memory-for-eks-pods-not-shown",
              question: "Why is the memory for EKS pods not shown?",
              answer:
                "AWS works it out from the memory a node reports, which is less than the memory of its machine type. In AWS’s example, an 8 GB machine reports 7,748 MiB. AWS does not publish that figure for each type.",
            },
            {
              id: "can-my-pods-fill-what-is-left",
              question: "Can my pods fill what is left?",
              answer:
                "Yes, with what they request, DaemonSets included. Kubernetes places a pod only where its requests fit, even when the node is hardly used.",
            },
          ]}
        />
      </Side>
      <Side
        id="sources"
        title="Sources"
        line="Read on 30 October 2026, the cluster fees on 2 November. Prices change, so check your cloud’s list before you buy."
      >
        <Facts
          items={[
            {
              name: "Prices and machine types",
              value: (
                <>
                  <a
                    href="https://prices.azure.com/api/retail/prices"
                    target="_blank"
                    rel="noopener"
                  >
                    Azure Retail Prices API
                  </a>{" "}
                  and{" "}
                  <a
                    href="https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AmazonEC2/current/region_index.json"
                    target="_blank"
                    rel="noopener"
                  >
                    AWS Price List for Amazon EC2
                  </a>
                  .
                </>
              ),
            },
            {
              name: "Cluster fees",
              value: (
                <>
                  <a href="https://aws.amazon.com/eks/pricing/" target="_blank" rel="noopener">
                    Amazon EKS pricing
                  </a>
                  ,{" "}
                  <a
                    href="https://learn.microsoft.com/en-us/azure/aks/free-standard-pricing-tiers"
                    target="_blank"
                    rel="noopener"
                  >
                    AKS pricing tiers
                  </a>{" "}
                  and{" "}
                  <a
                    href="https://azure.microsoft.com/en-us/pricing/details/kubernetes-service/"
                    target="_blank"
                    rel="noopener"
                  >
                    AKS pricing
                  </a>
                  .
                </>
              ),
            },
            {
              name: "What AKS keeps",
              value: (
                <>
                  <a
                    href="https://learn.microsoft.com/en-us/azure/aks/node-resource-reservations"
                    target="_blank"
                    rel="noopener"
                  >
                    Node resource reservations
                  </a>{" "}
                  and{" "}
                  <a
                    href="https://learn.microsoft.com/en-us/azure/aks/concepts-network-ip-address-planning#maximum-pods-per-node"
                    target="_blank"
                    rel="noopener"
                  >
                    max pods per&nbsp;node
                  </a>
                  .
                </>
              ),
            },
            {
              name: "What EKS keeps",
              value: (
                <>
                  <a
                    href="https://docs.aws.amazon.com/batch/latest/userguide/memory-cpu-batch-eks.html"
                    target="_blank"
                    rel="noopener"
                  >
                    Node CPU and memory reservations
                  </a>{" "}
                  and{" "}
                  <a
                    href="https://docs.aws.amazon.com/eks/latest/userguide/choosing-instance-type.html"
                    target="_blank"
                    rel="noopener"
                  >
                    max pods per&nbsp;node
                  </a>
                  .
                </>
              ),
            },
            {
              name: "Scheduling",
              value: (
                <>
                  <a
                    href="https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/"
                    target="_blank"
                    rel="noopener"
                  >
                    Kubernetes requests and limits
                  </a>
                  .
                </>
              ),
            },
          ]}
        />
      </Side>
      <Side id="related-reading" title="Read more">
        <Rows
          items={[
            {
              title: "Allocatable and capacity",
              text: "Why your pods never get the whole node.",
              href: "/learn/kubernetes-allocatable-vs-capacity",
            },
            {
              title: "AKS and EKS cost",
              text: "What the two charge for, side by side.",
              href: "/learn/aks-vs-eks-cost",
            },
            {
              title: "Kubernetes cost estimation",
              text: "How to work out what a cluster will cost.",
              href: "/learn/kubernetes-cost-estimation",
            },
          ]}
        />
      </Side>
      <Close />
    </Shell>
  );
}
