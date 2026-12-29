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

import "@/styles/design/pages/karpenter-vs-cluster-autoscaler.css";

const path = "/learn/karpenter-vs-cluster-autoscaler";

export const metadata: Metadata = pageMetadata(path);

export default function KarpenterVsClusterAutoscalerPage(): React.JSX.Element {
  return (
    <Shell path={path} script={<PageScript />}>
      <Top
        title="Karpenter vs Cluster Autoscaler"
        line="How each node autoscaler removes nodes, which to run on AWS or Azure, and whether to run both."
        kind="read"
        nav={
          <Byline
            path={path}
            name="Sushant Phulsundar"
            href="https://www.linkedin.com/in/sushant-phulsundar-sp/"
            role="guest author and software developer"
          />
        }
      />
      <Doc>
        <Section id="short-answer" title="Short answer">
          <p>
            The Cluster Autoscaler grows and shrinks node groups you set up in advance. It removes a
            node when its pods request under 50% of its CPU and memory. Karpenter launches
            individual machines to fit pending pods, and can swap a node for a cheaper&nbsp;one.
          </p>
          <p>
            On AWS, Karpenter suits spiky or varied workloads, and on Azure, node auto provisioning
            (NAP) runs it for you. Both count pod requests, not real&nbsp;use.
          </p>
        </Section>
        <Section id="karpenter-vs-cluster-autoscaler" title="Key differences">
          <p>
            The Cluster Autoscaler adds and removes nodes in node groups set up in advance, which
            usually map to cloud groups of virtual machines (VMs).{" "}
            <a href="/learn/what-is-karpenter">Karpenter</a> works with individual VMs. The
            Kubernetes docs say both should feel alike to a cluster user.
          </p>
          <p>
            Kubernetes SIG Autoscaling sponsors both, and both run on Amazon Elastic Kubernetes
            Service (EKS) and Azure Kubernetes Service (AKS). AWS builds EKS Auto Mode on Karpenter,
            and Azure builds node auto provisioning (NAP) on it. Both sit below the pod autoscalers,
            which the guide to <a href="/learn/kubernetes-autoscaling">Kubernetes autoscaling</a>{" "}
            compares.
          </p>
          <Table
            head={["What differs", "Cluster Autoscaler", "Karpenter"]}
            rows={[
              [
                "What it changes",
                "The node count of groups you set up in advance: Auto Scaling groups on EKS, node pools on AKS.",
                "Individual machines, within the rules of a NodePool you write.",
              ],
              [
                "Machine types",
                "Fixed per group: every machine in a group is the same size.",
                "Chosen per batch of pending pods from the types the NodePool allows. On AWS it passes up to 60 instance types to EC2 Fleet.",
              ],
              [
                "Adding nodes",
                "When a pod is unschedulable. It checks every 10 seconds and picks a group with an expander (upstream default: the group left with the least idle CPU).",
                "When a pod is unschedulable. It batches pending pods and packs them by the CPU, memory and GPUs they request.",
              ],
              [
                "Removing nodes",
                "When CPU and memory requests are both under 50% of allocatable, every pod can move, and the node has been unneeded for 10 minutes.",
                rich(
                  <>
                    When its pods fit on other nodes (delete), or on those plus one cheaper node
                    (replace). No wait by default (<code>consolidateAfter: 0s</code>).
                  </>,
                ),
              ],
              ["Cheaper machine swap", "No.", "Yes, the replace action."],
              [
                "Pace of removal",
                "One non-empty node at a time. Empty nodes up to 10 at once.",
                "A disruption budget per NodePool: 10% of its nodes by default.",
              ],
              [
                "Node lifecycle",
                "Node count only.",
                rich(
                  <>
                    Also replaces nodes that drift from their NodePool, drains nodes past{" "}
                    <code>expireAfter</code> (720h by default), and repairs unhealthy nodes (alpha,
                    off by default).
                  </>,
                ),
              ],
              [
                "Kubernetes versions",
                "More tightly coupled, per AWS’s best practices.",
                "Less tightly coupled. A compatibility matrix lists the supported versions per release.",
              ],
              [
                "On EKS",
                "You run it against Auto Scaling groups.",
                "You install and run it, or use EKS Auto Mode, which builds on it.",
              ],
              ["On AKS", "Built in: you switch it on per node pool.", "NAP runs it for you."],
            ]}
          />
        </Section>
        <Section id="which-autoscaler-to-choose-on-eks-and" title="Which to choose">
          <h3 id="eks-karpenter-vs-cluster-autoscaler">AWS autoscalers on EKS</h3>
          <p>AWS documents three ways to scale EKS&nbsp;nodes:</p>
          <ul>
            <li>
              <b>EKS Auto Mode,</b> which AWS says “builds upon Karpenter.”
            </li>
            <li>
              <b>Karpenter</b> itself, open-source software you install and manage. AWS gives
              technical support when it runs unmodified at a compatible version, but no Service
              Level Agreement (SLA).
            </li>
            <li>
              <b>The Cluster Autoscaler,</b> which works through Auto Scaling groups.
            </li>
          </ul>
          <Note>
            <b>Rule of thumb.</b> AWS’s best practices say Karpenter suits clusters “with workloads
            that encounter periods of high, spiky demand or have diverse compute requirements”.
            Managed node groups and Auto Scaling groups suit workloads “that tend to be more static
            and consistent”.
          </Note>
          <p>
            The same guide says to consider other autoscalers if you need a feature
            Karpenter&nbsp;lacks.
          </p>
          <p>
            Karpenter also handles Spot capacity. With an Amazon Simple Queue Service (SQS)
            interruption queue, it starts a new node when a Spot instance gets its 2-minute
            interruption notice. Pods can then move before the instance is&nbsp;reclaimed.
          </p>
          <h3 id="karpenter-vs-aks-autoscaler-nap-or-the">Azure autoscalers on AKS</h3>
          <p>
            On AKS, the cluster autoscaler is built in. You switch it on per node pool and tune it
            with <code>az aks update --cluster-autoscaler-profile</code>. Microsoft lists the same
            defaults as upstream: a 0.5 utilization threshold, a 10-minute unneeded time and a
            10-second scan interval.
          </p>
          <p>
            NAP is Microsoft’s managed Karpenter. You write NodePool and AKSNodeClass resources, and
            NAP picks VM sizes from pending pods’&nbsp;requests.
          </p>
          <p>
            Microsoft’s comparison sets the cluster autoscaler’s “Preexisting node pools with single
            VM size per pool” against NAP’s “Dynamic provisioning of mixed VM sizes”. It adds that
            the cluster autoscaler “is maintained, with minimal feature enhancements”.{" "}
            <a href="/learn/aks-node-auto-provisioning">AKS node auto provisioning</a> covers
            enabling it.
          </p>
        </Section>
        <Section id="two-underused-nodes-what-each-autoscaler-leaves" title="A worked example">
          <p>
            Take a node group of two on-demand nodes, minimum size 1. Each has 8 CPU allocatable,
            the share of its capacity offered to pods. Pods request 1.5 CPU per node, and memory and
            DaemonSet requests are&nbsp;small.
          </p>
          <p>
            Each node starts at 1.5 ÷ 8, about 19% of its CPU requested. Both sit under the Cluster
            Autoscaler’s 50% threshold, and either node’s pods fit on the&nbsp;other.
          </p>
          <p>
            Once one node has been unneeded for 10 minutes, the Cluster Autoscaler evicts its pods
            onto the other. The survivor holds 1.5 + 1.5 = 3 CPU of requests, 37.5% of 8. It stays,
            because its pods have nowhere else to&nbsp;go.
          </p>
          <p>
            Karpenter, on its default policy, can delete one node the same way. It can then replace
            the survivor with one cheaper node that still fits its pods, such as 4 CPU, if the
            NodePool allows that type. Its default budget, 10% of 2 nodes rounded up to 1, lets it
            disrupt one node at a&nbsp;time.
          </p>
          <Figure caption="Illustration, not a measurement.">
            <p className="learn-key">
              <span>
                <i style={vars({ "--k": "#0375DA" })} />
                CPU requested
              </span>
              <span>
                <i className="is-free" />
                Free
              </span>
            </p>
            <svg
              className="learn-fig"
              style={vars({ "--h": "334px" })}
              role="img"
              aria-label="Two nodes with 8 CPU each, drawn three times to one scale. At the start each node has 1.5 CPU requested, 19%. The Cluster Autoscaler removes node A after 10 minutes unneeded and keeps node B with 3 of 8 CPU requested, 37.5%, because its pods have nowhere else to go. Karpenter deletes node A too, and replaces node B with one cheaper node of 4 CPU that holds the same 3 CPU of requests."
            >
              <text className="t" y="14">
                Start
              </text>
              <text y="37">2 nodes, 8 CPU each, 19% requested</text>
              <rect x="0%" y="56" width="48%" height="32" rx="3" fill="#fff" stroke="#C4C9DA" />
              <rect x="0%" y="56" width="9.0%" height="32" rx="3" fill="#0375DA" />
              <rect x="4.5%" y="56" width="4.5%" height="32" fill="#0375DA" />
              <rect x="52%" y="56" width="48%" height="32" rx="3" fill="#fff" stroke="#C4C9DA" />
              <rect x="52%" y="56" width="9.0%" height="32" rx="3" fill="#0375DA" />
              <rect x="56.5%" y="56" width="4.5%" height="32" fill="#0375DA" />
              <text className="t" y="136">
                Cluster Autoscaler
              </text>
              <text y="159">1 node, 8 CPU, 37.5% requested</text>
              <rect
                x="0%"
                y="178"
                width="48%"
                height="32"
                rx="3"
                fill="#fff"
                stroke="#8B90A8"
                strokeDasharray="4 4"
              />
              <text x="24.0%" y="199" textAnchor="middle">
                Removed
              </text>
              <rect x="52%" y="178" width="48%" height="32" rx="3" fill="#fff" stroke="#C4C9DA" />
              <rect x="52%" y="178" width="18.0%" height="32" rx="3" fill="#0375DA" />
              <rect x="61.0%" y="178" width="9.0%" height="32" fill="#0375DA" />
              <text className="t" y="258">
                Karpenter
              </text>
              <text y="281">1 cheaper node, 4 CPU, 75% requested</text>
              <rect
                x="0%"
                y="300"
                width="48%"
                height="32"
                rx="3"
                fill="#fff"
                stroke="#8B90A8"
                strokeDasharray="4 4"
              />
              <text x="24.0%" y="321" textAnchor="middle">
                Removed
              </text>
              <rect
                x="52%"
                y="300"
                width="48%"
                height="32"
                rx="3"
                fill="#fff"
                stroke="#8B90A8"
                strokeDasharray="4 4"
              />
              <rect x="52%" y="300" width="24%" height="32" rx="3" fill="#fff" stroke="#C4C9DA" />
              <rect x="52%" y="300" width="18%" height="32" rx="3" fill="#0375DA" />
              <rect x="61.0%" y="300" width="9.0%" height="32" fill="#0375DA" />
              <rect
                x="52%"
                y="300"
                width="24%"
                height="32"
                rx="3"
                fill="none"
                stroke="#EE4B20"
                strokeWidth="2"
              />
            </svg>
          </Figure>
          <p>
            The <a href="/eks-and-aks-pricing-calculator">EKS and AKS pricing calculator</a> prices
            an 8-CPU and a 4-CPU node per month, so you can see what the swap is worth.
          </p>
          <p>
            Both autoscalers counted requests. The Kubernetes docs say consolidation “only considers
            Pod resource requests and not real resource usage when making&nbsp;decisions”.
          </p>
          <p>
            If those pods use 0.3 CPU per node, neither autoscaler sees the gap. Requests set from
            measured use change the result, as{" "}
            <a href="/learn/kubernetes-pod-right-sizing">Kubernetes requests vs limits</a> and{" "}
            <a href="/learn/karpenter-cost-optimization">the requests Karpenter can’t fix</a>{" "}
            explain.
          </p>
        </Section>
        <Section
          id="the-cluster-autoscaler-removes-whole-nodes-and"
          title="Cluster Autoscaler scale-down"
        >
          <p>
            Every 10 seconds, when no scale-up is needed, the Cluster Autoscaler looks for unneeded
            nodes. A node is unneeded only when all three&nbsp;hold:
          </p>
          <ul>
            <li>
              <b>Requests under half.</b> Its pods’ CPU requests and memory requests each add up to
              under 50% of its allocatable. The flag is{" "}
              <code>--scale-down-utilization-threshold</code>, 0.5 by default.
            </li>
            <li>
              <b>Pods that can move.</b> Every pod apart from DaemonSet and mirror pods can move to
              another node.
            </li>
            <li>
              <b>No opt-out.</b> The node doesn’t carry the scale-down-disabled annotation.
            </li>
          </ul>
          <p>
            A node unneeded for 10 minutes is removed. The autoscaler taints it so pods aren’t
            scheduled back, and evicts its pods through the eviction API, which respects
            PodDisruptionBudgets&nbsp;(PDBs).
          </p>
          <p>
            Non-empty nodes go one at a time, and empty ones up to 10 at once. Scale-down stops at
            the node group’s minimum size, and waits 10 minutes after any&nbsp;scale-up.
          </p>
          <p>
            It never resizes a node. Its FAQ assumes that inside a group “all machines have
            identical capacity”, so oversized nodes can only go whole. Moving to smaller machines is
            a change you make yourself, usually a new group and a drain. The steps are covered for{" "}
            <a href="/learn/change-eks-node-group-instance-type">EKS node groups</a> and{" "}
            <a href="/learn/change-aks-node-pool-vm-size">AKS node pools</a>.
          </p>
          <p>
            <a href="/learn/cluster-autoscaler-not-scaling-down">
              Cluster Autoscaler not scaling down
            </a>{" "}
            lists the reasons an expected removal doesn’t happen.
          </p>
        </Section>
        <Section id="karpenter-deletes-or-replaces-nodes-with-no" title="Karpenter consolidation">
          <p>
            Karpenter calls node removal disruption. Consolidation is its disruption method aimed at
            cost, with two&nbsp;actions:
          </p>
          <ul>
            <li>
              <b>Delete,</b> when all of a node’s pods fit on free capacity of other nodes.
            </li>
            <li>
              <b>Replace,</b> when they fit on that free capacity plus one cheaper node.
            </li>
          </ul>
          <p>Karpenter looks for candidates in this&nbsp;order:</p>
          <ol>
            <li>Empty nodes, deleted in parallel.</li>
            <li>Two or more nodes at once.</li>
            <li>Each node on its own.</li>
          </ol>
          <h3 id="which-nodes-count-and-how-fast-they">Policy and pace</h3>
          <p>
            <code>consolidationPolicy</code> decides which nodes count. Microsoft’s migration guide
            maps the Cluster Autoscaler’s utilization threshold to it.
          </p>
          <p>
            The default, <code>WhenEmptyOrUnderutilized</code>, considers any node that can be
            removed or replaced to reduce cost. <code>WhenEmpty</code> considers only nodes left
            with pods that have no disruption cost, such as DaemonSet pods.{" "}
            <a href="/learn/karpenter-consolidation">Karpenter consolidation</a> covers the third
            value, <code>Balanced</code>, and the other settings.
          </p>
          <p>
            Two fields set the pace. <code>consolidateAfter</code> is how long a node must go
            without pods arriving or leaving before it becomes a candidate, <code>0s</code> by
            default. A disruption budget caps how many of a NodePool’s nodes go at once:{" "}
            <code>nodes: 10%</code>, rounded up, when you set none.
          </p>
          <p>
            Each removal taints the node <code>karpenter.sh/disrupted:NoSchedule</code> and starts
            any replacement. Once that’s ready, Karpenter drains the node through the eviction API,
            which respects PDBs.
          </p>
          <h3 id="drift-and-expiry">Drift and expiry</h3>
          <p>
            In the Kubernetes docs’ words, Karpenter “handles all aspects of node lifecycle, not
            just autoscaling”. It replaces nodes that drift from a changed NodePool or
            node&nbsp;class.
          </p>
          <p>
            It also drains nodes older than <code>expireAfter</code>, 720 hours (30 days) by
            default. Disruption budgets don’t hold expiry back.
          </p>
        </Section>
        <Section
          id="can-karpenter-and-cluster-autoscaler-work-together"
          title="Running both at once"
        >
          <p>
            Karpenter’s FAQ says it “can work alongside Cluster Autoscaler”, and its NodePools are
            designed to sit beside static capacity such as EKS managed node groups. The catch is
            that both react to a pod “the Kubernetes scheduler has marked as unschedulable.” So each
            workload must land on only one autoscaler’s&nbsp;nodes.
          </p>
          <Note>
            <b>Watch out.</b> Microsoft warns that the AKS cluster autoscaler and NAP both “react to
            pending pod pressure, and can lead to double provisioning of nodes”. Its fix is a taint
            on each side, and a toleration that sends each workload to one of them.
          </Note>
          <Figure caption="Illustration based on Microsoft’s AKS migration guide.">
            <p className="learn-key">
              <span>
                <i style={vars({ "--k": "#0375DA" })} />
                New node
              </span>
              <span>
                <i style={vars({ "--k": "#EE4B20" })} />
                One node too many
              </span>
            </p>
            <svg
              className="learn-fig"
              style={vars({ "--h": "338px" })}
              role="img"
              aria-label="With no taints, both the cluster autoscaler and NAP react to one pending pod, and each adds a node: double provisioning. With a taint on each side, the pod tolerates only taint A, on the cluster autoscaler’s node pool. Only the cluster autoscaler reacts, and one node is added."
            >
              <text className="t" y="14">
                No taints
              </text>
              <text y="37">Both answer the same pod</text>
              <g transform="translate(5 0)">
                <line x1="0" y1="88" x2="98%" y2="88" stroke="#7DB5F0" strokeWidth="2" />
                <line x1="0" y1="88" x2="0" y2="142" stroke="#7DB5F0" strokeWidth="2" />
                <line x1="-1" y1="142" x2="98%" y2="142" stroke="#7DB5F0" strokeWidth="2" />
              </g>
              <text y="71">Pending pod</text>
              <text x="30%" y="71">
                Cluster autoscaler
              </text>
              <text x="30%" y="125">
                NAP
              </text>
              <svg x="0" y="88" overflow="visible">
                <circle
                  cx="5"
                  cy="0"
                  r="5"
                  fill="#0B0E24"
                  stroke="#fff"
                  strokeWidth="5"
                  paintOrder="stroke"
                />
              </svg>
              <svg x="30%" y="88" overflow="visible">
                <circle
                  cx="5"
                  cy="0"
                  r="5"
                  fill="#0375DA"
                  stroke="#fff"
                  strokeWidth="5"
                  paintOrder="stroke"
                />
              </svg>
              <svg x="30%" y="142" overflow="visible">
                <circle
                  cx="5"
                  cy="0"
                  r="5"
                  fill="#0375DA"
                  stroke="#fff"
                  strokeWidth="5"
                  paintOrder="stroke"
                />
              </svg>
              <svg x="100%" y="88" overflow="visible">
                <rect
                  x="-20"
                  y="-10"
                  width="20"
                  height="20"
                  rx="3"
                  fill="#0375DA"
                  stroke="#fff"
                  strokeWidth="5"
                  paintOrder="stroke"
                />
              </svg>
              <svg x="100%" y="142" overflow="visible">
                <rect
                  x="-20"
                  y="-10"
                  width="20"
                  height="20"
                  rx="3"
                  fill="#EE4B20"
                  stroke="#fff"
                  strokeWidth="5"
                  paintOrder="stroke"
                />
              </svg>
              <text className="t" y="202">
                A taint on each side
              </text>
              <text y="225">The pod tolerates only taint A</text>
              <g transform="translate(5 0)">
                <line x1="0" y1="276" x2="98%" y2="276" stroke="#7DB5F0" strokeWidth="2" />
                <line
                  x1="0"
                  y1="276"
                  x2="0"
                  y2="330"
                  stroke="#8B90A8"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                />
                <line
                  x1="0"
                  y1="330"
                  x2="30%"
                  y2="330"
                  stroke="#8B90A8"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                />
              </g>
              <text y="259">Pending pod</text>
              <text x="30%" y="259">
                Cluster autoscaler, taint A
              </text>
              <text x="30%" y="313">
                NAP, taint B
              </text>
              <svg x="0" y="276" overflow="visible">
                <circle
                  cx="5"
                  cy="0"
                  r="5"
                  fill="#0B0E24"
                  stroke="#fff"
                  strokeWidth="5"
                  paintOrder="stroke"
                />
              </svg>
              <svg x="30%" y="276" overflow="visible">
                <circle
                  cx="5"
                  cy="0"
                  r="5"
                  fill="#0375DA"
                  stroke="#fff"
                  strokeWidth="5"
                  paintOrder="stroke"
                />
              </svg>
              <svg x="30%" y="330" overflow="visible">
                <circle
                  cx="5"
                  cy="0"
                  r="5"
                  fill="#8B90A8"
                  stroke="#fff"
                  strokeWidth="5"
                  paintOrder="stroke"
                />
              </svg>
              <svg x="100%" y="276" overflow="visible">
                <rect
                  x="-20"
                  y="-10"
                  width="20"
                  height="20"
                  rx="3"
                  fill="#0375DA"
                  stroke="#fff"
                  strokeWidth="5"
                  paintOrder="stroke"
                />
              </svg>
            </svg>
          </Figure>
          <p>
            Running both on AKS needs the <code>AllowClusterAutoscalerAndNAP</code> feature flag.
            Microsoft treats the pairing as a migration step, and warns that keeping it indefinitely
            can make scaling unpredictable.
          </p>
          <h3 id="how-to-migrate-from-cluster-autoscaler-to">Migrating to Karpenter on EKS</h3>
          <p>Karpenter’s migration guide ends the overlap once Karpenter is&nbsp;running:</p>
          <Steps
            items={[
              {
                title: "Stop the Cluster Autoscaler",
                text: (
                  <Blocks>
                    <p>
                      Scaling it to zero replicas stops all of its scaling, so do it only after
                      Karpenter&nbsp;works.
                    </p>
                    <Code
                      text={"$ kubectl scale deploy/cluster-autoscaler -n kube-system --replicas=0"}
                    />
                  </Blocks>
                ),
              },
              {
                title: "Shrink the old node group",
                text: "Give it a fixed size for Karpenter and critical services such as CoreDNS: 2 instances for one group across Availability Zones. The shrink drains the extra nodes. Without PDBs, the guide warns, workloads will be unavailable.",
              },
              {
                title: "Keep that group",
                text: "AWS’s best practices say to run Karpenter’s controller on a node group or EKS Fargate, never on a node Karpenter manages.",
              },
            ]}
          />
        </Section>
        <Section id="how-coral-works-with-either-autoscaler" title="Zoorik with either autoscaler">
          <p>
            <a href="/how-zoorik-works">Zoorik</a> works with whichever node autoscaler you have. It
            rebalances CPU and memory requests to real use, without downtime, so the same apps need
            fewer or smaller nodes. What happens to the nodes is your choice when you connect the
            cluster.
          </p>
          <ul>
            <li>
              <b>Without Node optimization:</b> your Cluster Autoscaler, Karpenter or NAP stays in
              charge of the nodes, and removes the ones that the smaller requests free.
            </li>
            <li>
              <b>With Node optimization:</b> connecting turns the Cluster Autoscaler off, and sets
              up NAP on AKS (which needs Azure CNI) or Karpenter on EKS where neither runs yet.
              Zoorik chooses cheaper machines, Karpenter or NAP launches them, and the old nodes are
              emptied and removed one by one.
            </li>
          </ul>
          <p>
            When another copy of an app runs, that one serves during a move. An app with a single
            copy gets a new copy on the other node first, or moves live while it&nbsp;runs.
          </p>
          <p>
            Each pairing has its own page:{" "}
            <a href="/works-with-cluster-autoscaler">Cluster Autoscaler</a>,{" "}
            <a href="/works-with-karpenter">Karpenter</a> and{" "}
            <a href="/works-with-aks-node-auto-provisioning">NAP</a>.
          </p>
          <p>
            On <a href="/coral-value-lab">our own AKS development cluster</a>, Zoorik removed a
            spare 4-CPU worker, $147.46 a month. Rebalancing then swapped the other worker for a
            cheaper one of the same size, $66.43 a month less.
          </p>
        </Section>
        <Section id="sources" title="Sources">
          <ul>
            <li>
              Kubernetes:{" "}
              <a
                href="https://kubernetes.io/docs/concepts/cluster-administration/node-autoscaling/"
                target="_blank"
                rel="noopener"
              >
                Node Autoscaling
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
              Karpenter:{" "}
              <a href="https://karpenter.sh/docs/faq/" target="_blank" rel="noopener">
                FAQs
              </a>
            </li>
            <li>
              Karpenter:{" "}
              <a
                href="https://karpenter.sh/docs/getting-started/migrating-from-cas/"
                target="_blank"
                rel="noopener"
              >
                Migrating from Cluster Autoscaler
              </a>
            </li>
            <li>
              AWS:{" "}
              <a
                href="https://docs.aws.amazon.com/eks/latest/userguide/autoscaling.html"
                target="_blank"
                rel="noopener"
              >
                Scale cluster compute with Karpenter and Cluster Autoscaler
              </a>
            </li>
            <li>
              Amazon EKS Best Practices Guide:{" "}
              <a
                href="https://docs.aws.amazon.com/eks/latest/best-practices/karpenter.html"
                target="_blank"
                rel="noopener"
              >
                Karpenter
              </a>
            </li>
            <li>
              Microsoft Learn:{" "}
              <a
                href="https://learn.microsoft.com/en-us/azure/aks/migrate-from-autoscaler-to-node-auto-provisioning"
                target="_blank"
                rel="noopener"
              >
                Migrate from cluster autoscaler to node auto-provisioning
              </a>
            </li>
            <li>
              Microsoft Learn:{" "}
              <a
                href="https://learn.microsoft.com/en-us/azure/aks/node-auto-provisioning-networking"
                target="_blank"
                rel="noopener"
              >
                Understand Networking Configurations for Node Auto-Provisioning (NAP) in Azure
                Kubernetes Service (AKS)
              </a>
            </li>
          </ul>
        </Section>
      </Doc>
      <Side id="next" title="Read next">
        <Rows
          items={[
            {
              title: "What is Karpenter?",
              text: "How it launches and removes nodes, and what a NodePool controls.",
              href: "/learn/what-is-karpenter",
            },
            {
              title: "Karpenter consolidation",
              text: "Its three policies and its budgets, and why a node won’t go.",
              href: "/learn/karpenter-consolidation",
            },
            {
              title: "AKS node auto provisioning (NAP)",
              text: "What it is, what it needs, and how to enable it.",
              href: "/learn/aks-node-auto-provisioning",
            },
          ]}
        />
      </Side>
      <Close />
    </Shell>
  );
}
