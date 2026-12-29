import type { Metadata } from "next";

import { PageScript } from "@/design/behaviour/page-script";
import {
  Blocks,
  Byline,
  Close,
  Code,
  Doc,
  Figure,
  Note,
  Rows,
  Section,
  Side,
  Steps,
  Table,
  Top,
  rich,
  vars,
} from "@/design/kit";
import { pageMetadata } from "@/design/metadata";
import { Shell } from "@/design/shell";

import "@/styles/design/pages/kubernetes-cost-optimization.css";

const path = "/kubernetes-cost-optimization";

export const metadata: Metadata = pageMetadata(path);

export default function KubernetesCostOptimizationPage(): React.JSX.Element {
  return (
    <Shell path={path} script={<PageScript />}>
      <Top
        title="Kubernetes cost optimization"
        line="Smaller requests free room on your nodes, but only a node that goes reduces your cloud cost."
        kind="read"
        nav={
          <Byline
            path={path}
            name="Swapnil Srivastav"
            href="https://www.linkedin.com/in/swapnil-srivastav/"
            role="software development manager at Zoorik"
          />
        }
      />
      <Doc>
        <Section id="short-answer" title="Short answer">
          <p>
            Kubernetes cost optimization takes two steps. First, rebalance each container’s CPU and
            memory requests to what it uses, because node autoscalers count requests, not use. Then
            let the Cluster Autoscaler, Karpenter or AKS node auto provisioning (NAP) remove the
            spare&nbsp;nodes.
          </p>
        </Section>
        <Section id="you-pay-for-nodes-and-requests-decide" title="Requests set the node count">
          <p>
            On Azure Kubernetes Service (AKS) and Amazon Elastic Kubernetes Service (EKS), you pay
            for the virtual machines behind your nodes. AWS’s EKS Best Practices Guide says EC2
            instances are the bulk of the cost in most EKS clusters. So most Kubernetes cost savings
            come from running fewer&nbsp;nodes.
          </p>
          <p>
            Requests decide how many nodes you need. A request is what Kubernetes sets aside for a
            container, and a node’s allocatable is what it can give pods. The scheduler places a pod
            only where its requests fit in the allocatable not yet requested, however idle the
            node&nbsp;is.
          </p>
          <p>
            Node autoscalers count the same way. By default, the Cluster Autoscaler considers
            removing a node only when its pods’ CPU requests and memory requests are both under 50%
            of its&nbsp;allocatable.
          </p>
          <h3>A worked example</h3>
          <p>
            Picture three nodes, each with 4 CPU allocatable. The pods on each node request 3 CPU
            and use 1, and memory follows the same pattern. Each node is 75% requested, so no
            autoscaler removes any of them. You pay for three nodes while your pods use 3 of
            12&nbsp;CPU.
          </p>
          <p>
            Rebalance each node’s requests to 1.5 CPU, still above the 1 CPU the pods use, and
            memory by the same share. Every node drops to 37.5% (1.5 ÷ 4), under the 50% line.
            Node&nbsp;3’s pods move to nodes 1 and&nbsp;2, and node&nbsp;3 is&nbsp;removed.
          </p>
          <Figure caption="Illustration, not a measurement, showing CPU only: 3 nodes become 2.">
            <p className="learn-key">
              <span>
                <i style={vars({ "--k": "#0375DA" })} />
                Used
              </span>
              <span>
                <i style={vars({ "--k": "#FFC4AD" })} />
                Requested, not used
              </span>
              <span>
                <i className="is-free" />
                Free
              </span>
              <span>
                <i className="is-mark" />
                50% of the node
              </span>
            </p>
            <svg
              className="learn-fig"
              style={vars({ "--h": "338px" })}
              role="img"
              aria-label="Three nodes with 4 CPU each, drawn three times. Before: each node has 3 CPU requested, 75%, and 1 CPU used, so none is under 50%. After step 1: each node has 1.5 CPU requested, 37.5%, and 1 CPU used, so all are under 50% and one can go. After step 2: node 3 is removed, and nodes 1 and 2 each have 2.25 CPU requested, 56%, and 1.5 CPU used."
            >
              <text className="t" y="14">
                Before
              </text>
              <text y="37">75% requested: no node can go</text>
              <rect x="0.0%" y="56" width="31%" height="32" rx="3" fill="#fff" stroke="#C4C9DA" />
              <rect x="0.0%" y="56" width="23.25%" height="32" rx="3" fill="#FFC4AD" />
              <rect x="11.625%" y="56" width="11.625%" height="32" fill="#FFC4AD" />
              <rect x="0.0%" y="56" width="7.75%" height="32" rx="3" fill="#0375DA" />
              <rect x="3.875%" y="56" width="3.875%" height="32" fill="#0375DA" />
              <line
                x1="15.5%"
                x2="15.5%"
                y1="50"
                y2="94"
                stroke="#0B0E24"
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />
              <rect x="34.5%" y="56" width="31%" height="32" rx="3" fill="#fff" stroke="#C4C9DA" />
              <rect x="34.5%" y="56" width="23.25%" height="32" rx="3" fill="#FFC4AD" />
              <rect x="46.125%" y="56" width="11.625%" height="32" fill="#FFC4AD" />
              <rect x="34.5%" y="56" width="7.75%" height="32" rx="3" fill="#0375DA" />
              <rect x="38.375%" y="56" width="3.875%" height="32" fill="#0375DA" />
              <line
                x1="50.0%"
                x2="50.0%"
                y1="50"
                y2="94"
                stroke="#0B0E24"
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />
              <rect x="69.0%" y="56" width="31%" height="32" rx="3" fill="#fff" stroke="#C4C9DA" />
              <rect x="69.0%" y="56" width="23.25%" height="32" rx="3" fill="#FFC4AD" />
              <rect x="80.625%" y="56" width="11.625%" height="32" fill="#FFC4AD" />
              <rect x="69.0%" y="56" width="7.75%" height="32" rx="3" fill="#0375DA" />
              <rect x="72.875%" y="56" width="3.875%" height="32" fill="#0375DA" />
              <line
                x1="84.5%"
                x2="84.5%"
                y1="50"
                y2="94"
                stroke="#0B0E24"
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />
              <text className="t" y="136">
                After step 1
              </text>
              <text y="159">37.5% requested: one node can go</text>
              <rect x="0.0%" y="178" width="31%" height="32" rx="3" fill="#fff" stroke="#C4C9DA" />
              <rect x="0.0%" y="178" width="11.625%" height="32" rx="3" fill="#FFC4AD" />
              <rect x="5.8125%" y="178" width="5.8125%" height="32" fill="#FFC4AD" />
              <rect x="0.0%" y="178" width="7.75%" height="32" rx="3" fill="#0375DA" />
              <rect x="3.875%" y="178" width="3.875%" height="32" fill="#0375DA" />
              <line
                x1="15.5%"
                x2="15.5%"
                y1="172"
                y2="216"
                stroke="#0B0E24"
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />
              <rect x="34.5%" y="178" width="31%" height="32" rx="3" fill="#fff" stroke="#C4C9DA" />
              <rect x="34.5%" y="178" width="11.625%" height="32" rx="3" fill="#FFC4AD" />
              <rect x="40.3125%" y="178" width="5.8125%" height="32" fill="#FFC4AD" />
              <rect x="34.5%" y="178" width="7.75%" height="32" rx="3" fill="#0375DA" />
              <rect x="38.375%" y="178" width="3.875%" height="32" fill="#0375DA" />
              <line
                x1="50.0%"
                x2="50.0%"
                y1="172"
                y2="216"
                stroke="#0B0E24"
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />
              <rect x="69.0%" y="178" width="31%" height="32" rx="3" fill="#fff" stroke="#C4C9DA" />
              <rect x="69.0%" y="178" width="11.625%" height="32" rx="3" fill="#FFC4AD" />
              <rect x="74.8125%" y="178" width="5.8125%" height="32" fill="#FFC4AD" />
              <rect x="69.0%" y="178" width="7.75%" height="32" rx="3" fill="#0375DA" />
              <rect x="72.875%" y="178" width="3.875%" height="32" fill="#0375DA" />
              <line
                x1="84.5%"
                x2="84.5%"
                y1="172"
                y2="216"
                stroke="#0B0E24"
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />
              <text className="t" y="258">
                After step 2
              </text>
              <text y="281">56% requested on each node that stays</text>
              <rect x="0.0%" y="300" width="31%" height="32" rx="3" fill="#fff" stroke="#C4C9DA" />
              <rect x="0.0%" y="300" width="17.4375%" height="32" rx="3" fill="#FFC4AD" />
              <rect x="8.71875%" y="300" width="8.71875%" height="32" fill="#FFC4AD" />
              <rect x="0.0%" y="300" width="11.625%" height="32" rx="3" fill="#0375DA" />
              <rect x="5.8125%" y="300" width="5.8125%" height="32" fill="#0375DA" />
              <line
                x1="15.5%"
                x2="15.5%"
                y1="294"
                y2="338"
                stroke="#0B0E24"
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />
              <rect x="34.5%" y="300" width="31%" height="32" rx="3" fill="#fff" stroke="#C4C9DA" />
              <rect x="34.5%" y="300" width="17.4375%" height="32" rx="3" fill="#FFC4AD" />
              <rect x="43.21875%" y="300" width="8.71875%" height="32" fill="#FFC4AD" />
              <rect x="34.5%" y="300" width="11.625%" height="32" rx="3" fill="#0375DA" />
              <rect x="40.3125%" y="300" width="5.8125%" height="32" fill="#0375DA" />
              <line
                x1="50.0%"
                x2="50.0%"
                y1="294"
                y2="338"
                stroke="#0B0E24"
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />
              <rect
                x="69%"
                y="300"
                width="31%"
                height="32"
                rx="3"
                fill="#fff"
                stroke="#EE4B20"
                strokeDasharray="4 4"
              />
              <text className="on" x="84.5%" y="321" textAnchor="middle">
                Removed
              </text>
            </svg>
          </Figure>
          <p>
            Nodes 1 and 2 then each carry 2.25 CPU of requests (4.5 ÷ 2, or 56%) and 1.5 CPU of use.
            At 56% both are above the line again, and 4.5 CPU wouldn’t fit on one node anyway, so
            the autoscaler stops at&nbsp;two.
          </p>
          <p>
            AWS’s guide ranks the work the same way: size the workloads, reduce unused capacity,
            then choose capacity types such as <a href="/learn/glossary/spot-instance">Spot</a>.{" "}
            <a href="/learn/kubernetes-overprovisioning">Kubernetes overprovisioning</a> explains
            where padded requests come from and how to measure them.
          </p>
          <p>
            The <a href="/eks-and-aks-pricing-calculator">EKS and AKS pricing calculator</a> gives
            one node’s monthly list price, and{" "}
            <a href="/learn/kubernetes-cost-estimation">Kubernetes cost estimation</a> works out
            what a whole cluster costs.
          </p>
        </Section>
        <Section id="step-1-rebalance-requests-to-real-use" title="Step 1: rebalance requests">
          <p>
            First, see what each node has reserved:{" "}
            <code>{"kubectl describe nodes <node-name>"}</code> lists each pod’s requests and, under
            “Allocated resources”, their totals. Then, for each workload, in order:
          </p>
          <Steps
            items={[
              {
                title: "Read each container’s use over days",
                text: "Use a metrics store that keeps history, such as Prometheus. Pick a window that holds the nightly batch, or a week if load peaks weekly.",
              },
              {
                title: "Check for an HPA before you size CPU",
                text: (
                  <>
                    If a Horizontal Pod Autoscaler (HPA) scales the workload on CPU, a smaller
                    request changes what the HPA reads, as the{" "}
                    <a href="/learn/vpa-vs-hpa">VPA and HPA comparison</a> shows. Microsoft’s AKS
                    guidance says not to run the Vertical Pod Autoscaler (VPA) and the HPA on the
                    same CPU or memory metric.
                  </>
                ),
              },
              {
                title: "Size CPU and memory differently, and give each sidecar its own requests",
                text: (
                  <Blocks>
                    <p>
                      <b>CPU:</b> a high percentile of that window plus headroom. A container may
                      use more CPU than its request when the node has room, and at its CPU limit it
                      is <a href="/learn/glossary/kubernetes-cpu-throttling">throttled</a>, not
                      stopped.
                    </p>
                    <p>
                      <b>Memory:</b> the peak plus headroom. A container that goes past its memory
                      limit can be killed by the kernel’s out-of-memory (OOM) killer under memory
                      pressure.
                    </p>
                  </Blocks>
                ),
              },
              {
                title: "Leave limits alone until you know why they were set",
                text: "Watch for containers with a limit and no request. Unless an admission default applies, Kubernetes copies the limit into the request, so a ceiling becomes a reservation.",
              },
              {
                title: "Apply the new sizes",
                text: (
                  <>
                    <a href="/learn/in-place-pod-resize">In-place pod resize</a>, on by default from
                    Kubernetes 1.33 and stable since 1.35, changes a running container’s CPU and
                    memory without recreating the pod. Where pods must be recreated, roll the change
                    out a few at a time so enough replicas stay up.
                  </>
                ),
              },
            ]}
          />
          <p>
            <a href="/learn/kubernetes-pod-right-sizing">Kubernetes requests vs limits</a> shows how
            to pick the numbers.
          </p>
        </Section>
        <Section id="step-2-let-your-autoscaler-remove-the" title="Step 2: remove spare nodes">
          <p>
            Node consolidation is where smaller requests become savings: pods move off an underused
            node, and the empty node is removed. AWS’s guide advises against doing it by hand: “We
            recommend you do not try to optimize compute capacity manually.” Let your node
            autoscaler do it, and tune how it decides.{" "}
            <a href="/learn/kubernetes-bin-packing">Kubernetes bin packing</a> shows how the
            remaining nodes fill.
          </p>
          <Note>
            <b>Watch out.</b> The Cluster Autoscaler and Karpenter move a pod by evicting it, and
            its controller starts a new one elsewhere. An app with a single replica is briefly down
            each time its pod moves. See{" "}
            <a href="/learn/kubernetes-drain-node-without-downtime">
              how to drain a Kubernetes node without downtime
            </a>{" "}
            and <a href="/learn/cordon-vs-drain">what cordon and drain each do</a>.
          </Note>
          <h3 id="with-the-cluster-autoscaler">Cluster Autoscaler</h3>
          <p>The Cluster Autoscaler removes a node only when four main checks pass at&nbsp;once:</p>
          <ul>
            <li>
              Its pods’ requests are under the utilization threshold (
              <code>--scale-down-utilization-threshold</code>, 0.5 by default).
            </li>
            <li>Every pod on it can move to another node.</li>
            <li>
              It has stayed that way for the unneeded time (<code>--scale-down-unneeded-time</code>,
              10 minutes by default).
            </li>
            <li>
              Its <a href="/learn/glossary/node-pool">node pool</a> or Auto Scaling group is above
              its minimum count.
            </li>
          </ul>
          <p>
            It then checks that each pod’s{" "}
            <a href="/learn/glossary/pod-disruption-budget">PodDisruptionBudget (PDB)</a> allows at
            least one replica to go, and evicts the pods through the Eviction API. If an eviction
            fails, the node stays. Non-empty nodes go one at a time.
          </p>
          <Figure caption="The Cluster Autoscaler’s main scale-down checks, at their default settings. One no, and the node stays.">
            <svg
              className="learn-fig learn-wide"
              style={vars({ "--h": "68px" })}
              role="img"
              aria-label="The Cluster Autoscaler asks five questions. Are the CPU and memory requests both under 50%? Can every pod move? Has the node been unneeded for 10 minutes? Is the pool above its minimum? Were all pods evicted? Five times yes, and the node is removed. One no, and the node stays."
            >
              <line x1="5" x2="88%" y1="62" y2="62" stroke="#7DB5F0" strokeWidth="2" />
              <svg x="0.0%" overflow="visible">
                <text className="t" y="16">
                  Requests
                </text>
                <text y="38">under 50%</text>
                <circle
                  cx="5"
                  cy="62"
                  r="5"
                  fill="#0375DA"
                  stroke="#fff"
                  strokeWidth="5"
                  paintOrder="stroke"
                />
              </svg>
              <svg x="17.6%" overflow="visible">
                <text className="t" y="16">
                  Every pod
                </text>
                <text y="38">can move</text>
                <circle
                  cx="5"
                  cy="62"
                  r="5"
                  fill="#0375DA"
                  stroke="#fff"
                  strokeWidth="5"
                  paintOrder="stroke"
                />
              </svg>
              <svg x="35.2%" overflow="visible">
                <text className="t" y="16">
                  Unneeded
                </text>
                <text y="38">10 minutes</text>
                <circle
                  cx="5"
                  cy="62"
                  r="5"
                  fill="#0375DA"
                  stroke="#fff"
                  strokeWidth="5"
                  paintOrder="stroke"
                />
              </svg>
              <svg x="52.800000000000004%" overflow="visible">
                <text className="t" y="16">
                  Pool above
                </text>
                <text y="38">minimum</text>
                <circle
                  cx="5"
                  cy="62"
                  r="5"
                  fill="#0375DA"
                  stroke="#fff"
                  strokeWidth="5"
                  paintOrder="stroke"
                />
              </svg>
              <svg x="70.4%" overflow="visible">
                <text className="t" y="16">
                  All pods
                </text>
                <text y="38">evicted</text>
                <circle
                  cx="5"
                  cy="62"
                  r="5"
                  fill="#0375DA"
                  stroke="#fff"
                  strokeWidth="5"
                  paintOrder="stroke"
                />
              </svg>
              <svg x="88.0%" overflow="visible">
                <text className="t" y="16">
                  Node
                </text>
                <text y="38">removed</text>
                <circle
                  cx="5"
                  cy="62"
                  r="5"
                  fill="#EE4B20"
                  stroke="#fff"
                  strokeWidth="5"
                  paintOrder="stroke"
                />
              </svg>
            </svg>
            <svg
              className="learn-fig learn-tall"
              style={vars({ "--h": "226px" })}
              role="img"
              aria-label="The Cluster Autoscaler asks five questions. Are the CPU and memory requests both under 50%? Can every pod move? Has the node been unneeded for 10 minutes? Is the pool above its minimum? Were all pods evicted? Five times yes, and the node is removed. One no, and the node stays."
            >
              <line x1="5" x2="5" y1="12" y2="212" stroke="#7DB5F0" strokeWidth="2" />
              <circle
                cx="5"
                cy="12"
                r="5"
                fill="#0375DA"
                stroke="#fff"
                strokeWidth="5"
                paintOrder="stroke"
              />
              <text x="26" y="17">
                <tspan className="t">Requests</tspan> under 50%
              </text>
              <circle
                cx="5"
                cy="52"
                r="5"
                fill="#0375DA"
                stroke="#fff"
                strokeWidth="5"
                paintOrder="stroke"
              />
              <text x="26" y="57">
                <tspan className="t">Every pod</tspan> can move
              </text>
              <circle
                cx="5"
                cy="92"
                r="5"
                fill="#0375DA"
                stroke="#fff"
                strokeWidth="5"
                paintOrder="stroke"
              />
              <text x="26" y="97">
                <tspan className="t">Unneeded</tspan> 10 minutes
              </text>
              <circle
                cx="5"
                cy="132"
                r="5"
                fill="#0375DA"
                stroke="#fff"
                strokeWidth="5"
                paintOrder="stroke"
              />
              <text x="26" y="137">
                <tspan className="t">Pool above</tspan> minimum
              </text>
              <circle
                cx="5"
                cy="172"
                r="5"
                fill="#0375DA"
                stroke="#fff"
                strokeWidth="5"
                paintOrder="stroke"
              />
              <text x="26" y="177">
                <tspan className="t">All pods</tspan> evicted
              </text>
              <circle
                cx="5"
                cy="212"
                r="5"
                fill="#EE4B20"
                stroke="#fff"
                strokeWidth="5"
                paintOrder="stroke"
              />
              <text x="26" y="217">
                <tspan className="t">Node</tspan> removed
              </text>
            </svg>
          </Figure>
          <p>
            On AKS these settings live in the cluster autoscaler profile, which applies to every
            node pool that uses the autoscaler. The 0.6 below is only an&nbsp;example:
          </p>
          <Code
            text={
              "$ az aks update \\\n    --resource-group <resource-group> \\\n    --name <cluster-name> \\\n    --cluster-autoscaler-profile scale-down-utilization-threshold=0.6"
            }
          />
          <p>
            A higher threshold makes more nodes eligible for removal and runs the rest fuller, so
            test a new value&nbsp;first.
          </p>
          <h3 id="with-karpenter-or-nap">Karpenter and NAP</h3>
          <p>
            By default, Karpenter consolidates both empty and underused nodes, with no waiting
            period. It disrupts at most 10% of a pool’s nodes at once, rounded up to whole nodes. A
            NodePool’s <code>disruption</code> block sets how far it goes, and NAP on AKS uses the
            same <code>consolidationPolicy</code> field and budgets. The defaults, written out:
          </p>
          <Code
            name="NodePool"
            text={
              'spec:\n  disruption:\n    consolidationPolicy: WhenEmptyOrUnderutilized\n    consolidateAfter: 0s\n    budgets:\n      - nodes: "10%"'
            }
          />
          <p>
            Karpenter consolidates in two ways. It deletes a node whose pods fit in other nodes’
            free capacity. Or it replaces the node with one cheaper node, when that node plus the
            free capacity elsewhere holds all its&nbsp;pods.
          </p>
          <p>
            <code>WhenEmpty</code> removes only nodes with no workload pods.{" "}
            <code>consolidateAfter</code> is how long a node must go without a pod being added or
            removed before Karpenter considers it. <code>Never</code> turns consolidation off for
            the pool. Karpenter’s current docs (v1.15) also describe a <code>Balanced</code> policy,
            which skips moves whose saving is small next to the disruption.{" "}
            <a href="/learn/karpenter-consolidation">Karpenter consolidation</a> covers each
            setting.
          </p>
        </Section>
        <Section id="what-keeps-a-spare-node-running" title="What blocks node removal">
          <p>
            When a node stays up with little on it, one of its pods usually can’t move. These cases
            come from the Cluster Autoscaler FAQ, with Karpenter and AKS where they&nbsp;differ:
          </p>
          <Table
            head={["What holds the node", "Why", "What frees it"]}
            rows={[
              [
                "A strict PDB",
                "It allows no pod to be evicted right now. Karpenter also leaves a node alone while such a PDB is on it.",
                rich(
                  <>
                    Give every PDB room for at least one disruption. For a Deployment of 6 pods that
                    must keep 4 running, AWS’s example sets <code>minAvailable</code> to 4.
                  </>,
                ),
              ],
              [
                "A kube-system pod with no PDB",
                "It holds the node unless it runs on every node by default, as DaemonSet pods do.",
                "Add PDBs to kube-system pods that can safely run elsewhere.",
              ],
              ["A bare pod", "No controller would recreate it.", "Run it under a Deployment."],
              [
                "Data on the node",
                rich(
                  <>
                    The pod keeps it in a <code>hostPath</code> or an <code>emptyDir</code> that
                    isn’t in memory. On AKS this doesn’t hold the node for the cluster autoscaler:
                    its default profile sets <code>skip-nodes-with-local-storage</code> to false.
                  </>,
                ),
                "Move node-local data to a persistent volume.",
              ],
              [
                "Nowhere else to go",
                rich(
                  <>
                    No other node has room for the pod’s requests, a free <code>hostPort</code> or
                    the labels its node selector needs.
                  </>,
                ),
                "Make room with step 1’s smaller requests, or make the port or labels available on another node.",
              ],
              [
                "An annotation",
                "It tells the autoscaler not to move the pod.",
                rich(
                  <>
                    Remove <a href="/learn/safe-to-evict-do-not-disrupt">the annotation</a> unless
                    the pod really can’t move.
                  </>,
                ),
              ],
            ]}
          />
          <p>
            The annotation is{" "}
            <code>{'cluster-autoscaler.kubernetes.io/safe-to-evict: "false"'}</code>, or, for
            Karpenter and NAP, <code>{'karpenter.sh/do-not-disrupt: "true"'}</code>.
          </p>
          <p>
            <a href="/learn/pod-disruption-budget-best-practices">
              Pod disruption budget best practices
            </a>{" "}
            and{" "}
            <a href="/learn/cluster-autoscaler-not-scaling-down">
              Cluster Autoscaler not scaling down
            </a>{" "}
            go through each case.
          </p>
        </Section>
        <Section id="other-ways-to-reduce-kubernetes-cost-after" title="Other ways to reduce cost">
          <p>
            Buy commitments last: one bought before you rebalance and consolidate covers capacity
            you’re about to remove. AWS suggests working out your cluster’s minimum and maximum
            capacity. Cover the minimum with a{" "}
            <a href="/learn/glossary/savings-plan">Savings Plan</a>, and run on Spot the capacity
            your availability doesn’t depend on. These pay off most on the nodes you keep:
          </p>
          <ul>
            <li>
              <b>Spot capacity:</b> Azure Spot node pools run on spare capacity in a single fault
              domain, with no service-level agreement. Azure evicts the nodes when it needs that
              capacity back. EC2 Spot instances can be reclaimed with a 2-minute notice. Both suit
              interruptible work.
            </li>
            <li>
              <b>Commitments:</b> Azure Reservations, the Azure savings plan for compute and AWS
              Savings Plans all run for one or three years.
            </li>
            <li>
              <b>Schedules:</b> AKS start/stop shuts down all system and user node pools of a
              cluster that doesn’t need to run all the time. Its state is kept for when you start it
              again.
            </li>
            <li>
              <b>Visibility:</b> on AKS, <a href="/learn/aks-cost-analysis">AKS cost analysis</a>{" "}
              breaks cluster cost down by Kubernetes constructs in Microsoft Cost Management. On
              EKS, tag your worker nodes so AWS Cost Explorer can show what they cost.
            </li>
          </ul>
        </Section>
        <Section id="how-coral-does-both-steps" title="How Zoorik does both steps">
          <p>
            <a href="/how-zoorik-works">Zoorik</a> takes the same two steps on AKS and EKS clusters
            running Kubernetes 1.30 or later, autonomously and without downtime.{" "}
            <a href="/aks-cost-optimization">Zoorik for AKS</a> and{" "}
            <a href="/eks-cost-optimization">Zoorik for EKS</a> show what it does on each cloud.
          </p>
          <ul>
            <li>
              <b>Requests.</b> Zoorik rebalances each container’s CPU and memory requests to real
              use, from its own usage history. With a CPU-utilization HPA, it sizes CPU by replaying
              past load through your HPA’s own settings. Nothing is resized until you switch on
              “Automatically optimize”, and your manifests stay as they are.
            </li>
            <li>
              <b>Nodes.</b> Zoorik checks that every pod on a spare node fits on another Ready node,
              then empties and removes one node at a time. If a drain can’t finish, the node goes
              back into service.
            </li>
            <li>
              <b>Machines.</b> Zoorik chooses which machines are cheaper and still fit your apps.
              Karpenter or NAP launches them.
            </li>
            <li>
              <b>Moves.</b> When another copy of the app runs, that one serves. An app with a single
              copy gets a new copy on another node first, or moves live while it runs.
            </li>
            <li>
              <b>Held nodes.</b> A pod or node marked not to be disrupted stays. Where a PDB allows
              no disruption, Zoorik starts a new copy first. In the console’s Node list, “What’s
              holding them” gives each held node’s reason and fix.
            </li>
          </ul>
          <p>
            On our own AKS development cluster, machine cost went from $368.65 to $154.76 a month
            between 4 and 12 October 2026, 58% less. On 6 October, once we let Zoorik remove
            machines, it removed one spare 4-CPU node on its own, and the cost went to $221.19. On
            12 October it swapped a worker for a cheaper one. The figures are Azure pay-as-you-go
            list prices for a month of 730 hours. <a href="/coral-value-lab">The Value Lab study</a>{" "}
            has the full timeline.
          </p>
        </Section>
        <Section id="sources" title="Sources">
          <ul>
            <li>
              Kubernetes:{" "}
              <a
                href="https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/"
                target="_blank"
                rel="noopener"
              >
                Resource Management for Pods and Containers
              </a>
            </li>
            <li>
              Kubernetes:{" "}
              <a
                href="https://kubernetes.io/docs/reference/command-line-tools-reference/feature-gates/"
                target="_blank"
                rel="noopener"
              >
                Feature Gates
              </a>
            </li>
            <li>
              Kubernetes autoscaler:{" "}
              <a
                href="https://github.com/kubernetes/autoscaler/blob/master/cluster-autoscaler/FAQ.md"
                target="_blank"
                rel="noopener"
              >
                Cluster Autoscaler FAQ
              </a>
            </li>
            <li>
              Karpenter:{" "}
              <a
                href="https://karpenter.sh/docs/concepts/disruption/"
                target="_blank"
                rel="noopener"
              >
                Disruption
              </a>
            </li>
            <li>
              Microsoft Learn:{" "}
              <a
                href="https://learn.microsoft.com/en-us/azure/aks/cluster-autoscaler"
                target="_blank"
                rel="noopener"
              >
                Use the cluster autoscaler in Azure Kubernetes Service (AKS)
              </a>
            </li>
            <li>
              Microsoft Learn:{" "}
              <a
                href="https://learn.microsoft.com/en-us/azure/aks/node-auto-provisioning-disruption"
                target="_blank"
                rel="noopener"
              >
                Configure disruption policies for node auto-provisioning (NAP) nodes in Azure
                Kubernetes Service (AKS)
              </a>
            </li>
            <li>
              Microsoft Learn:{" "}
              <a
                href="https://learn.microsoft.com/en-us/azure/aks/best-practices-cost"
                target="_blank"
                rel="noopener"
              >
                Best practices for cost optimization in Azure Kubernetes Service (AKS)
              </a>
            </li>
            <li>
              Amazon EKS Best Practices Guide:{" "}
              <a
                href="https://docs.aws.amazon.com/eks/latest/best-practices/cost-opt-compute.html"
                target="_blank"
                rel="noopener"
              >
                Compute and Autoscaling
              </a>
            </li>
          </ul>
        </Section>
      </Doc>
      <Side id="next" title="Read next">
        <Rows
          items={[
            {
              title: "Kubernetes requests vs limits",
              text: "What each one controls, and how to set requests from real use.",
              href: "/learn/kubernetes-pod-right-sizing",
            },
            {
              title: "Cluster Autoscaler not scaling down",
              text: "Why it keeps an underused node, and the fix for each reason.",
              href: "/learn/cluster-autoscaler-not-scaling-down",
            },
            {
              title: "58% less on our own cluster",
              text: "The full timeline of our AKS study.",
              href: "/coral-value-lab",
            },
          ]}
        />
      </Side>
      <Close />
    </Shell>
  );
}
