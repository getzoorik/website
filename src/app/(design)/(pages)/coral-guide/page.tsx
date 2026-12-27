import type { Metadata } from "next";

import { PageScript } from "@/design/behaviour/page-script";
import {
  Blocks,
  Code,
  Doc,
  Facts,
  HelpLine,
  Section,
  Siblings,
  Steps,
  Systems,
  Table,
  Top,
  rich,
} from "@/design/kit";
import { pageMetadata } from "@/design/metadata";
import { Shell } from "@/design/shell";

import "@/styles/design/pages/guide.css";

const path = "/coral-guide";

export const metadata: Metadata = pageMetadata(path);

export default function GuidePage(): React.JSX.Element {
  return (
    <Shell path={path} script={<PageScript />}>
      <Top
        title="Product guide"
        line="Connect a cluster, choose what Zoorik may do, and stay in control."
        kind="read"
        nav={
          <Siblings
            on="Guide"
            items={[
              { name: "Guide", href: "/coral-guide" },
              { name: "FAQ", href: "/coral-faq" },
              { name: "Troubleshooting", href: "/coral-troubleshooting" },
              { name: "Open source", href: "/open-source" },
            ]}
          />
        }
      />
      <Doc>
        <Section id="how-coral-works" title="How Zoorik works">
          <p>
            Zoorik sets requests and nodes to what your apps really use, and keeps the apps secure.
            It never changes your pod templates or your Git sources, and never reads
            your&nbsp;Secrets.
          </p>
          <p>
            Zoorik sets up what you switch on in the Connect dialog. Nothing is resized until you
            switch on “Automatically optimize”. To begin slowly, see{" "}
            <a href="#a-careful-start">A careful start</a>.
          </p>
          <h3 id="how-coral-works-the-four-steps">The four steps</h3>
          <Steps
            items={[
              {
                title: "Connect",
                text: "One command installs the Zoorik agent. It lists every change in your cloud before it starts.",
              },
              {
                title: "Watch",
                text: "The agent reads usage and sends summaries to Zoorik. Figures appear within minutes.",
              },
              {
                title: "Recommend",
                text: "Zoorik works out the request each workload needs, the nodes you do not need, and the saving.",
              },
              {
                title: "Optimize",
                text: "Zoorik removes the nodes you do not need. With automation on, it also applies the new requests.",
              },
            ]}
          />
          <h3 id="two-engines">The engines</h3>
          <Facts
            items={[
              {
                name: "Monitoring",
                value:
                  "Shows what each cluster, node and workload costs, what it uses, and what was saved. Always on.",
              },
              {
                name: "Workload optimization",
                value:
                  "Sets each container’s CPU and memory requests to real use, and can manage HPAs. It only recommends until you switch on “Automatically optimize”.",
              },
              {
                name: "Node optimization",
                value:
                  "Moves apps onto fewer and cheaper nodes, and removes the ones left empty. It starts at connect, if it is on in the Connect dialog.",
              },
            ]}
          />
          <p>
            Scanning, patching, hardening and threat protection are under{" "}
            <a href="#keep-apps-secure">Security</a>.
          </p>
        </Section>
        <Section id="before-you-start" title="Before you start">
          <p id="before-you-start-what-you-need">Have these ready before you connect a cluster.</p>
          <Facts
            items={[
              {
                name: "A supported cluster",
                value:
                  "AKS or EKS on Kubernetes 1.30 or later, with at least one Linux node (amd64 or arm64). Windows nodes are listed and priced, but their workloads are not resized or moved.",
              },
              {
                name: "Nodes on 1.33 or later",
                value:
                  "Only to resize running pods in place. On older nodes, Zoorik applies a new size by restarting pods one at a time, within their PodDisruptionBudget.",
              },
              {
                name: "Cluster access",
                value: (
                  <>
                    <code>
                      <span className="whole">cluster-admin</span>
                    </code>
                    , through a kubeconfig context.
                  </>
                ),
              },
              {
                name: "Command-line tools",
                value: (
                  <>
                    The Azure CLI (
                    <code>
                      <span className="whole">az</span>
                    </code>
                    ) for AKS, or the AWS CLI (
                    <code>
                      <span className="whole">aws</span>
                    </code>
                    ) for EKS, signed in.
                  </>
                ),
              },
              {
                name: "Cloud rights on AKS",
                value:
                  "Owner, or Contributor with User Access Administrator, on the cluster’s subscription.",
              },
              {
                name: "Cloud rights on EKS",
                value:
                  "Rights to create IAM roles and EKS Pod Identity associations. To install Karpenter, also SQS, EventBridge, a Fargate profile and cluster updates, and a private subnet in the cluster.",
              },
              {
                name: "Network",
                value: (
                  <>
                    Outbound HTTPS to Zoorik, and to{" "}
                    <code>
                      <span className="whole">ghcr.io</span>
                    </code>{" "}
                    and{" "}
                    <code>
                      <span className="whole">pkg-containers.</span>
                      <wbr />
                      <span className="whole">githubusercontent.com</span>
                    </code>{" "}
                    for images. For node removal, also to Azure Resource Manager and Entra ID, or
                    AWS STS and Auto Scaling. For patching, also to your registry and to the package
                    servers of your images’ operating systems. To install Karpenter, also to{" "}
                    <code>
                      <span className="whole">public.ecr.aws</span>
                    </code>
                    .
                  </>
                ),
              },
              {
                name: "An account",
                value: "Sign-in with Microsoft or Google, with permission to connect clusters.",
              },
            ]}
          />
        </Section>
        <Section id="connect-a-cluster" title="Connect a cluster">
          <p>
            One command connects a cluster. These are the steps, from sign-in to the
            first&nbsp;figures.
          </p>
          <h3 id="connect-a-cluster-step-by-step">Step by step</h3>
          <Steps
            items={[
              {
                title: "Sign in",
                text: (
                  <>
                    Open <a href="/login">Login</a>, and continue with Microsoft or Google.
                  </>
                ),
              },
              {
                title: "Open “Connect cluster”",
                text: "On Overview, click “Connect cluster”. Workload optimization and Node optimization start on. What you leave on is what connect sets up.",
              },
              {
                title: "Install zoorikctl",
                text: (
                  <Blocks>
                    <p>zoorikctl is Zoorik’s command-line&nbsp;tool.</p>
                    <div className="guide-do">
                      <Systems
                        mac={
                          "$ brew tap getzoorik/tap\n$ brew trust getzoorik/tap\n$ brew install zoorikctl"
                        }
                        linux={"$ curl -fsSL https://get.zoorik.com/linux | sh"}
                        windows={"$ irm https://get.zoorik.com/windows.ps1 | iex"}
                      />
                    </div>
                  </Blocks>
                ),
              },
              {
                title: "Run the connect command",
                text: (
                  <Blocks>
                    <p>
                      Copy it from the dialog, and add{" "}
                      <code>
                        <span className="whole">--kube-context </span>
                        <wbr />
                        <span className="whole">{"<name>"}</span>
                      </code>{" "}
                      to pick the cluster. The connect token works once and expires after one hour.
                    </p>
                    <div className="guide-do">
                      <Code
                        text={
                          '$ zoorikctl cluster connect \\\n    --connect-token="zoorik_v1_…" \\\n    --api-region="us"'
                        }
                      />
                      <p>
                        To review everything first, add{" "}
                        <code>
                          <span className="whole">--dry-run</span>
                        </code>
                        . It prints every cloud command and every object the setup installs, and
                        changes nothing.
                      </p>
                    </div>
                  </Blocks>
                ),
              },
              {
                title: "Let it finish",
                text: "zoorikctl first lists every change in your cloud. Then it makes them, installs the agent and waits for it to register. The cluster appears on Overview, with its figures within minutes.",
              },
            ]}
          />
          <p>
            You can also install Zoorik as a <a href="/marketplaces">Kubernetes extension</a> from
            Microsoft Azure or AWS, with <a href="/coral-works-with-helm">Helm</a> or with{" "}
            <a href="/coral-works-with-terraform">Terraform</a>. Then run the connect command once
            as well, so that Zoorik can run your nodes too.
          </p>
          <h3 id="what-connect-asks-to-change">Cloud changes</h3>
          <p>Connect makes these changes for Node optimization, and the last one for security.</p>
          <Facts
            items={[
              {
                name: "Permission to remove nodes on AKS",
                value: (
                  <>
                    A managed identity,{" "}
                    <code>
                      <span className="whole">{"zoorik-agent-<cluster>"}</span>
                    </code>
                    . It can read this cluster, its pools and its machines, and delete machines in
                    this cluster only. On the subscription it can only read the machine sizes on
                    offer, your quotas, spot placement scores, and whether Azure Policy allows a
                    size. Workload identity and the OIDC issuer are turned on if they are off.
                  </>
                ),
              },
              {
                name: "Permission to remove nodes on EKS",
                value: (
                  <>
                    An IAM role,{" "}
                    <code>
                      <span className="whole">{"zoorik-agent-<cluster>"}</span>
                    </code>
                    , bound with EKS Pod Identity. It can terminate instances only in this cluster’s
                    Auto Scaling groups. In your account it can read Auto Scaling groups, instances
                    and their volumes, instance types on offer, vCPU quotas and spot placement
                    scores. The EKS Pod Identity Agent is installed if it is missing.
                  </>
                ),
              },
              {
                name: "NAP on AKS",
                value:
                  "Node auto provisioning is turned on if it is off. It needs Azure CNI (not kubenet).",
              },
              {
                name: "Karpenter on EKS",
                value:
                  "Installed if neither Karpenter nor EKS Auto Mode runs: Karpenter 1.8.1 with its IAM roles, an access entry, an SQS queue with EventBridge rules, and discovery tags on the subnets and the security group.",
              },
              {
                name: "Zoorik’s node pool",
                value: (
                  <>
                    A node pool named{" "}
                    <code>
                      <span className="whole">zoorik</span>
                    </code>
                    . Zoorik moves your apps onto it one node at a time, and turns the Cluster
                    Autoscaler off if it runs.
                  </>
                ),
              },
              {
                name: "For security",
                value:
                  "The right to pull from the registries your apps use, to push fixed images to the one you name, and to add snapshots to a storage account or bucket of yours.",
              },
            ]}
          />
          <ul>
            <li>On AKS, the OIDC issuer cannot be turned off once it is on.</li>
            <li>
              On an EKS cluster that uses only aws-auth, installing Karpenter switches
              authentication to{" "}
              <code>
                <span className="whole">API_AND_CONFIG_MAP</span>
              </code>
              . This cannot be undone.
            </li>
            <li>
              With Node optimization off, the agent still installs and sizes your pods. To let
              Zoorik run the nodes later, connect the cluster again with Node optimization on.
            </li>
            <li>
              <code>
                <span className="whole">zoorikctl </span>
                <wbr />
                <span className="whole">cluster </span>
                <wbr />
                <span className="whole">prepare</span>
              </code>{" "}
              shows which autoscaler and which node pools a cluster has. It changes nothing.
            </li>
          </ul>
        </Section>
        <Section id="what-gets-installed" title="What gets installed">
          <p id="what-gets-installed-the-components">
            Everything the agent setup installs carries the label{" "}
            <code>
              <span className="whole">app.</span>
              <wbr />
              <span className="whole">kubernetes.io/</span>
              <wbr />
              <span className="whole">part-of=zoorik-agent</span>
            </code>
            .
          </p>
          <Facts
            items={[
              {
                name: "zoorik-agent",
                value: (
                  <>
                    A Deployment in the namespace{" "}
                    <code>
                      <span className="whole">zoorik-agent</span>
                    </code>
                    . It reads the cluster, sends usage summaries and carries out Zoorik’s changes.
                    It runs as non-root, with a read-only filesystem.
                  </>
                ),
              },
              {
                name: "zoorik-agent-webhook",
                value:
                  "A Deployment that sizes new pods as they start. It fails open, so it never blocks a pod from starting. It refuses hand edits and deletes of the HPAs Zoorik manages: change those through the policy or “Hand back”.",
              },
              {
                name: "zoorik-lm-daemon",
                value: (
                  <>
                    The live-migration daemon, a DaemonSet in the namespace{" "}
                    <code>
                      <span className="whole">zoorik-lm</span>
                    </code>
                    , on every Linux node except Fargate, EKS Auto Mode and virtual nodes. It saves
                    a running pod and restores it on another node. It runs privileged (root, host
                    PID, SYS_ADMIN) and installs CRIU, the open-source checkpoint and restore tool,
                    at{" "}
                    <code>
                      <span className="whole">/usr/local/bin/criu</span>
                    </code>
                    . It also adds a second container runtime,{" "}
                    <code>
                      <span className="whole">zoorik-runc</span>
                    </code>
                    , to the node’s containerd.
                  </>
                ),
              },
              {
                name: "CRDs and admission policies",
                value: (
                  <>
                    <code>
                      <span className="whole">recommendations.coral.zoorik.com</span>
                    </code>{" "}
                    and{" "}
                    <code>
                      <span className="whole">actionrequests.coral.zoorik.com</span>
                    </code>{" "}
                    hold Zoorik’s recommendations and action requests. Admission policies limit what
                    the agent may change.
                  </>
                ),
              },
            ]}
          />
          <p>
            With <a href="#keep-apps-secure">threat protection</a> on, a sensor also runs on every
            machine.
          </p>
          <h3 id="updates">Updates</h3>
          <ul>
            <li>
              The agent updates itself to each Zoorik release, and rolls back a failed update.
            </li>
            <li>
              It cannot widen its own permissions. A release that needs more shows “Re-run connect”
              on the Dashboard’s “Agent release” card.
            </li>
            <li>If Argo CD, Flux or Helm manages the agent, it does not update itself.</li>
          </ul>
        </Section>
        <Section id="the-console" title="The console">
          <p id="the-console-the-pages">Pick a cluster on Overview to open its pages.</p>
          <Facts
            items={[
              {
                name: "Overview",
                value:
                  "Every connected cluster, with its running cost, what is recoverable and its score. “Connect cluster” starts here.",
              },
              {
                name: "Dashboard",
                value: "The cluster’s status, capacity, nodes, pods, OOM kills and agent release.",
              },
              {
                name: "Optimization constraints",
                value:
                  "Workload setups that make optimization risky, such as health probes, PodDisruptionBudgets and topology spread, with a fix for each. Advisory only.",
              },
              {
                name: "Settings",
                value:
                  "The switches for Workload optimization and Node optimization, and “What this cluster supports”.",
              },
            ]}
          />
          <h3>Workload optimization</h3>
          <Facts
            items={[
              {
                name: "Optimization",
                value:
                  "Each workload’s request against its recommendation, with confidence, saving and status. Switch on “Automatically optimize” for one workload.",
              },
              {
                name: "Scaling policies",
                value:
                  "Built-in and custom policies. Switch on “Automatically optimize” for a policy.",
              },
              { name: "Impact", value: "What Zoorik already saves you each month, at list price." },
              { name: "Event log", value: "Everything Zoorik did or saw, newest first." },
            ]}
          />
          <h3>Node optimization</h3>
          <Facts
            items={[
              {
                name: "Node list",
                value: "Every node and its cost, and the nodes held, with the reason for each.",
              },
              { name: "Rebalancing", value: "Plan, run and schedule moves to cheaper machines." },
              {
                name: "Node pools",
                value:
                  "Every node pool, and the setting “Wait before removing or replacing a node”.",
              },
              {
                name: "Live migration",
                value: "Every running app that moved to another node, and what each move saved.",
              },
            ]}
          />
          <p>
            While data arrives, pages show “Waiting for the agent’s first report…”, then
            “Calculating”. They update by&nbsp;themselves.
          </p>
        </Section>
        <Section id="workload-optimization" title="Workload optimization">
          <p>
            Every workload has a scaling policy. It says how Zoorik sets the CPU and memory requests
            of each&nbsp;container.
          </p>
          <h3 id="how-sizes-are-worked-out">How sizing works</h3>
          <ul>
            <li>
              CPU: a percentile of recent use, plus extra room. The balanced policy uses the 80th
              percentile (P80) of the last 3 days, plus 10%.
            </li>
            <li>
              Memory: the highest recent use, plus extra room. The balanced policy uses the highest
              use in the last 8 days, plus 10%.
            </li>
            <li>A usage surge or an OOM kill raises the request within minutes.</li>
            <li>
              With a CPU-based HPA, Zoorik picks the CPU request by replaying past load through your
              HPA’s own settings.
            </li>
            <li>
              On the built-in policies, Zoorik never reduces a CPU or memory limit, except to keep
              Guaranteed pods Guaranteed.
            </li>
            <li>
              Your manifest never changes. Zoorik sizes pods as they start. It applies a new size by
              resizing running pods in place on 1.33+ nodes, or else by restarting them one at a
              time.
            </li>
          </ul>
          <h3 id="turn-it-on">Turn on automation</h3>
          <Facts
            items={[
              {
                name: "On a policy (recommended)",
                value:
                  "In Scaling policies, switch on “Automatically optimize” and confirm with “Turn on”. Reductions start small while data builds up. After that, Zoorik applies a size only when it has enough data.",
              },
              {
                name: "On one workload",
                value:
                  "In Optimization, switch on the workload’s “Automatically optimize”. Its size applies at once, with no wait for confidence.",
              },
            ]}
          />
          <h3 id="built-in-policies">Built-in policies</h3>
          <Table
            head={["Policy", "Use it for", "Sizing"]}
            rows={[
              [
                "balanced",
                "Most apps. The default for Deployments, DaemonSets and Argo Rollouts.",
                rich(
                  <>
                    <span className="whole">CPU P80 + 10%</span>,{" "}
                    <span className="whole">memory peak + 10%</span>
                  </>,
                ),
              ],
              [
                "resiliency",
                "Databases and stateful apps. The default for StatefulSets.",
                "Like balanced, and keeps Guaranteed pods Guaranteed",
              ],
              [
                "stability",
                "Latency-sensitive apps.",
                rich(
                  <>
                    <span className="whole">CPU P90 + 15%</span>,{" "}
                    <span className="whole">memory peak + 15%</span>,{" "}
                    <span className="whole">one pod at a time</span>
                  </>,
                ),
              ],
              [
                "cost-savings",
                "Dev and non-critical work.",
                rich(
                  <>
                    <span className="whole">CPU P70 + 5%</span>
                  </>,
                ),
              ],
              [
                "burstable",
                "Jobs, CronJobs and spiky work. The default for Jobs and CronJobs.",
                rich(
                  <>
                    <span className="whole">CPU P60 of 8 days + 20%</span>,{" "}
                    <span className="whole">memory peak + 15%</span>
                  </>,
                ),
              ],
              ["readonly", "Recommendations only. Always used for Zoorik’s own namespace.", "None"],
            ]}
          />
          <ul>
            <li>
              Every built-in policy except readonly has the Optimization type “Both”: it sizes pods
              and manages HPAs.
            </li>
            <li>
              On a built-in policy, you can change only “Automatically optimize” and the
              Optimization type. Set the type to “Vertical” to size pods only. For anything else,
              use “Duplicate…”.
            </li>
          </ul>
          <h3 id="custom-policies">Custom policies</h3>
          <p>
            Go to Scaling policies and click “Create scaling policy”. It starts as a copy
            of&nbsp;balanced.
          </p>
          <Steps
            items={[
              {
                title: "Settings",
                text: "Name the policy, then choose its settings. They are listed below.",
              },
              {
                title: "Assignment rules",
                text: (
                  <Blocks>
                    <p>
                      Add one or more rules. A rule can name namespaces (names, or patterns that
                      match the whole name, for example{" "}
                      <code>
                        <span className="whole">prod-.*</span>
                      </code>
                      ), namespace labels, workload kinds (tick none for any kind) and workload
                      labels.
                    </p>
                    <p>
                      A workload only needs to match one rule, and it matches a rule only if it fits
                      every field you filled in. The preview shows which workloads&nbsp;match.
                    </p>
                  </Blocks>
                ),
              },
              {
                title: "Review",
                text: "Check the policy and create it. Matching workloads move to it within the hour.",
              },
            ]}
          />
          <p>The settings of a policy:</p>
          <Facts
            items={[
              {
                name: "Automatically optimize",
                value:
                  "On: Zoorik resizes the workloads that get this policy. Off: recommendations only.",
              },
              {
                name: "Optimization type",
                value: "“Vertical” sizes pods only. “Both” also manages HPAs.",
              },
              {
                name: "CPU",
                value:
                  "The percentile to size for. P80 means the app used this much or less 80% of the time. Go higher, up to P99.9 or max, for more room. Go below P80 to save more. Also set the extra room, and how far back Zoorik looks: 3 hours to 8 days.",
              },
              { name: "Memory", value: "By default, the most the app has used, plus extra room." },
              {
                name: "Bounds and rollout",
                value: "Minimums, maximums, limits, startup CPU, and how new sizes roll out.",
              },
              {
                name: "Guaranteed pods",
                value: "Kept Guaranteed by changing requests and limits together.",
              },
              {
                name: "HPA converter",
                value:
                  "If your HPA scales on a percentage of CPU, Zoorik changes its target to a fixed amount, so smaller pods do not make it add pods.",
              },
            ]}
          />
          <ul>
            <li>
              Custom policies are checked from top to bottom, and the first match wins. You can
              change the order later.
            </li>
            <li>
              A policy picked for a workload, or named in its annotation, stays. Rules do not change
              it.
            </li>
            <li>
              To make Zoorik leave workloads alone, create a policy with “Automatically optimize”
              off and a rule that matches them.
            </li>
            <li>
              For a new workload, Zoorik reduces requests step by step while it learns, only as far
              as its data allows. If a workload needs more, it gets more at once.
            </li>
          </ul>
          <h3 id="how-a-workload-gets-its-policy">Which policy applies</h3>
          <p>Zoorik uses the first of these that&nbsp;applies:</p>
          <ol>
            <li>
              Zoorik’s own namespace, and components labelled{" "}
              <code>
                <span className="whole">addonmanager.kubernetes.io/mode: </span>
                <wbr />
                <span className="whole">Reconcile</span>
              </code>
              , always get readonly. Other kube-system workloads go on down this list.
            </li>
            <li>
              A policy named in the workload’s{" "}
              <code>
                <span className="whole">coral.zoorik.com/configuration</span>
              </code>{" "}
              annotation. See{" "}
              <a className="whole" href="#per-workload-settings">
                Per-workload settings
              </a>
              .
            </li>
            <li>A policy picked on the workload’s page.</li>
            <li>The first custom policy whose rules match.</li>
            <li>The default for its kind.</li>
          </ol>
          <h3 id="status-words">Workload statuses</h3>
          <Facts
            items={[
              { name: "Applied", value: "Pods run at the recommended size." },
              { name: "Applying", value: "Zoorik is rolling out the new size." },
              {
                name: "At next restart",
                value: "The new size applies when the pod next restarts.",
              },
              {
                name: "Waiting for confidence",
                value: "Automation is on. Zoorik is waiting for enough data.",
              },
              {
                name: "Recommendation only",
                value: "Zoorik works out sizes but does not apply them.",
              },
              { name: "No data yet", value: "No usage has arrived for this workload yet." },
              { name: "Blocked", value: "Zoorik cannot apply right now, and retries by itself." },
              {
                name: "Stopped",
                value: "A safety hold has frozen sizing, for example after repeated OOM kills.",
              },
              {
                name: "Not supported",
                value: "Zoorik cannot size this workload. The page shows why.",
              },
            ]}
          />
          <h3 id="per-workload-settings">Per-workload settings</h3>
          <p>
            Add the{" "}
            <code>
              <span className="whole">coral.zoorik.com/configuration</span>
            </code>{" "}
            annotation to the workload. Set only what you want to change.
          </p>
          <div className="guide-yaml">
            <Code
              name="Workload manifest"
              text={
                "metadata:\n  annotations:\n    coral.zoorik.com/configuration: |\n      scalingPolicyName: stability\n      vertical:\n        optimization: on\n        cpu:\n          target: p95\n          min: 250m\n        memory:\n          max: 4Gi\n        excludedContainers:\n          - istio-proxy\n      horizontal:\n        optimization: off"
              }
            />
          </div>
          <p>
            A workload with this annotation is managed from its manifest, so its console controls
            are&nbsp;locked.
          </p>
          <h3 id="hpas-and-vpas">HPAs and VPAs</h3>
          <ul>
            <li>
              Zoorik creates an HPA only for a Deployment or Argo Rollout that has none. It needs
              enough history, enough CPU per pod and two or more ready replicas. The new HPA keeps
              at least two replicas.
            </li>
            <li>
              It takes over only HPAs nothing else manages. It keeps{" "}
              <code>
                <span className="whole">minReplicas</span>
              </code>
              , only raises{" "}
              <code>
                <span className="whole">maxReplicas</span>
              </code>
              , and restores your values on “Hand back”.
            </li>
            <li>
              It takes over no HPA from Helm, KEDA or{" "}
              <code>
                <span className="whole">kubectl </span>
                <wbr />
                <span className="whole">apply</span>
              </code>
              . While a pod moves to another node, it may raise the HPA’s minimum for a moment, and
              then puts it back. It never does this where Argo CD or Flux own the bounds.
            </li>
            <li>
              With automation on, Zoorik switches an active VPA to Off, and restores it when you
              switch automation off.
            </li>
            <li>
              Switching automation off removes the HPAs Zoorik created and hands back the ones it
              took over.
            </li>
          </ul>
          <p>
            Related: <a href="/learn/vpa-vs-hpa">HPA vs VPA in Kubernetes</a> and{" "}
            <a href="/learn/kubernetes-autoscaling">Kubernetes autoscaling</a>.
          </p>
        </Section>
        <Section id="node-optimization" title="Node optimization">
          <p>
            Node auto provisioning (NAP) on AKS or Karpenter on EKS launches the machines. Zoorik
            chooses which ones are cheaper and still fit, and which spare ones&nbsp;go.
          </p>
          <h3 id="consolidation">Consolidation</h3>
          <ul>
            <li>Zoorik uses pod requests to work out how many nodes the cluster needs.</li>
            <li>
              Before it moves anything, the agent checks on the live cluster that every pod on the
              node fits on another Ready node.
            </li>
            <li>
              It cordons and drains one node at a time. If a drain cannot finish in time, the node
              goes back into service.
            </li>
            <li>
              It removes an empty node after the time in “Wait before removing or replacing a node”,
              5&nbsp;minutes by default.
            </li>
            <li>The AKS system pool keeps at least one node.</li>
          </ul>
          <h3 id="the-evictor">Underused nodes</h3>
          <p>
            Zoorik also moves pods off lightly used nodes, so that these nodes can go too. It never
            overrides a PodDisruptionBudget. The Event log shows every move, and the Node
            optimization switch in Settings stops&nbsp;it.
          </p>
          <h3 id="how-pods-are-moved">How pods are moved</h3>
          <Facts
            items={[
              {
                name: "Another copy runs",
                value:
                  "The other copy serves while Zoorik moves this one, within the PodDisruptionBudget.",
              },
              {
                name: "A single copy",
                value:
                  "A new copy starts on another node and becomes Ready. Only then does the old one go.",
              },
              {
                name: "A single copy that cannot run twice",
                value:
                  "The pod moves live to the other node while it runs. Clients see a short pause, longer for pods with more memory.",
              },
            ]}
          />
          <p>A new copy cannot start first for:</p>
          <ul>
            <li>The Recreate strategy.</li>
            <li>Replica counts set by Argo CD or Flux.</li>
            <li>Pods with ReadWriteOnce volumes.</li>
            <li>GPU pods.</li>
            <li>Pods of other kinds, such as StatefulSets.</li>
          </ul>
          <p>
            These pods move live where both nodes have passed a live-migration check, or else
            restart on the other node within their PodDisruptionBudget.
          </p>
          <h3 id="nodes-held">Nodes held</h3>
          <p>
            A held node is one Zoorik will not empty, because a pod on it cannot move safely. In
            Node list, “What’s holding them” gives each reason and its fix. The common&nbsp;ones:
          </p>
          <Facts
            items={[
              {
                name: "The PodDisruptionBudget allows no disruption",
                value: "Add replicas, or relax the PodDisruptionBudget.",
              },
              {
                name: "Its volume attaches only to this node",
                value: "Use storage that another node can attach.",
              },
              {
                name: "Nothing would recreate the pod",
                value: "Run it under a Deployment or StatefulSet.",
              },
              {
                name: (
                  <>
                    Marked <span className="whole">do-not-disrupt</span>, not safe to evict, or
                    excluded
                  </>
                ),
                value: "Remove the marker if moving it is fine.",
              },
            ]}
          />
          <h3 id="rebalancing">Rebalancing</h3>
          <p>Rebalancing replaces nodes with cheaper machines that still fit the&nbsp;work.</p>
          <Facts
            items={[
              {
                name: "What it needs",
                value: "Karpenter or NAP, Node optimization on, and permission to remove nodes.",
              },
              {
                name: "Steps",
                value:
                  "Click “Prepare new plan”, compare the current and the rebalanced cost, then click “Rebalance”. A plan expires after one hour.",
              },
              {
                name: "How it runs",
                value:
                  "Karpenter or NAP launches the new machines. Zoorik then drains and removes the old nodes one by one.",
              },
              {
                name: "Schedules",
                value:
                  "On weekdays, at the weekend or both, at the time you set. A rebalance starts when its savings target is met.",
              },
            ]}
          />
        </Section>
        <Section id="keep-apps-secure" title="Security">
          <p>
            Zoorik finds the risks in your cluster, fixes them, and stops attacks while your apps
            keep running. It never blocks a&nbsp;deployment.
          </p>
          <Facts
            items={[
              {
                name: "Vulnerability scanning",
                value:
                  "Checks every image, every day. Flaws that attackers use right now come first.",
              },
              {
                name: "Vulnerability patching",
                value:
                  "Fixes operating system flaws in the images, third-party images too, without a rebuild or a change to your code. The fixed images are saved in your own registry: Azure Container Registry or Amazon ECR.",
              },
              {
                name: "Security hardening",
                value:
                  "Checks apps, control plane and access against the CIS benchmarks for AKS and EKS. “Fix now” fixes a setting. It is tried on one copy first and undone by itself if it fails. Zoorik also writes network policies from the apps’ real traffic.",
              },
              {
                name: "Threat protection",
                value:
                  "A sensor on every machine learns how each app normally behaves. It blocks attacks before they run and catches them live. Zoorik starts a clean copy, cuts the attacked one off, keeps the evidence in your own storage, and sends you an email about high risks.",
              },
            ]}
          />
        </Section>
        <Section id="stay-in-control" title="Stay in control">
          <p>
            Workload optimization and Node optimization each have their own switch, and any pod or
            node can be&nbsp;protected.
          </p>
          <h3 id="switches">Switches</h3>
          <p>
            Both engines have their switch in Settings. Each scaling policy and each workload has
            its own “Automatically&nbsp;optimize”.
          </p>
          <Table
            head={["Switch", "Default", "When it is off"]}
            rows={[
              ["Automatically optimize", "Off", "Recommendations only."],
              [
                "Workload optimization",
                "On",
                "Nothing is resized or scaled. Recommendations still show.",
              ],
              [
                "Node optimization",
                "On",
                "No node removal is planned, and steps under way are cancelled.",
              ],
            ]}
          />
          <p>
            “Wait before removing or replacing a node” is a time, not a switch. Set it in Node
            pools, from 0&nbsp;minutes to&nbsp;7&nbsp;days.
          </p>
          <h3 id="labels-and-annotations">Labels and annotations</h3>
          <Table
            head={["Key and value", "Where it goes", "Effect"]}
            rows={[
              [
                rich(
                  <>
                    <code>
                      <span className="whole">coral.zoorik.com/</span>
                      <wbr />
                      <span className="whole">{'ignore: "true"'}</span>
                    </code>
                  </>,
                ),
                "Label: namespace, workload or pod template",
                "Zoorik never changes its sizes or HPAs.",
              ],
              [
                rich(
                  <>
                    <code>
                      <span className="whole">coral.zoorik.com/</span>
                      <wbr />
                      <span className="whole">configuration</span>
                    </code>
                  </>,
                ),
                "Annotation: workload",
                rich(
                  <>
                    <a href="#per-workload-settings">Per-workload settings</a>.
                  </>,
                ),
              ],
              [
                rich(
                  <>
                    <code>
                      <span className="whole">karpenter.sh/</span>
                      <wbr />
                      <span className="whole">{'do-not-disrupt: "true"'}</span>
                    </code>
                  </>,
                ),
                "Annotation: pod or node",
                "On a pod: never moved, and its node is kept. On a node: the node is kept.",
              ],
              [
                rich(
                  <>
                    <code>
                      <span className="whole">cluster-autoscaler.</span>
                      <wbr />
                      <span className="whole">kubernetes.io/</span>
                      <wbr />
                      <span className="whole">{'safe-to-evict: "false"'}</span>
                    </code>
                  </>,
                ),
                "Annotation: pod",
                "Never moved, and its node is kept.",
              ],
              [
                rich(
                  <>
                    <code>
                      <span className="whole">coral.zoorik.com/</span>
                      <wbr />
                      <span className="whole">{'removal-disabled: "true"'}</span>
                    </code>
                  </>,
                ),
                "Label or annotation: node or pod",
                "Kept out of every Zoorik move.",
              ],
              [
                rich(
                  <>
                    <code>
                      <span className="whole">coral.zoorik.com/</span>
                      <wbr />
                      <span className="whole">live-migration: disabled</span>
                    </code>
                  </>,
                ),
                "Annotation: pod",
                "No live migration. The pod can still move with a new copy or a restart.",
              ],
              [
                rich(
                  <>
                    <code>
                      <span className="whole">coral.zoorik.com/</span>
                      <wbr />
                      <span className="whole">ignore-optimization-</span>
                      <wbr />
                      <span className="whole">{'constraints: "true"'}</span>
                    </code>
                  </>,
                ),
                "Annotation: pod template",
                "Hidden from Optimization constraints only.",
              ],
            ]}
          />
          <ul>
            <li>
              Where a PodDisruptionBudget allows no disruption, Zoorik starts a new copy first, or
              moves the pod live. Where it can do neither, consolidation leaves the pod and its node
              in place, and a rebalance waits 20 minutes, then moves the pod. To keep a pod in
              place, mark it{" "}
              <code>
                <span className="whole">karpenter.sh/</span>
                <wbr />
                <span className="whole">do-not-disrupt</span>
              </code>
              .
            </li>
            <li>The ignore label stops workload changes only (sizes and HPAs), not node moves.</li>
          </ul>
          <h3 id="a-careful-start">A careful start</h3>
          <ol>
            <li>
              For recommendations only at first, switch off Node optimization in the Connect dialog.
            </li>
            <li>
              Mark the pods and nodes you want left alone with the labels and annotations above.
            </li>
            <li>
              Create a scaling policy for one namespace, set its Optimization type to “Vertical”,
              and switch on “Automatically optimize”.
            </li>
            <li>
              Watch the Event log and the Impact page. Then widen step by step: more namespaces
              first, and Node optimization at the end.
            </li>
          </ol>
        </Section>
        <Section id="savings-and-figures" title="Savings and figures">
          <p id="savings-and-figures-the-figures">
            Every figure says where it comes from. Zoorik never shows a made-up number.
          </p>
          <Table
            head={["Figure", "Where", "What it means"]}
            rows={[
              [
                "Running cost today, At the optimum, Recoverable",
                "Overview",
                "Monthly cost now, after optimization, and the difference.",
              ],
              [
                "Score",
                "Overview",
                "10 × optimal ÷ current monthly cost. 10 means nothing is left to recover.",
              ],
              [
                "Estimated monthly savings",
                "Optimization",
                "The compute saved if every recommendation is applied.",
              ],
              [
                "Already removed",
                "Impact",
                "The saving you already have each month, at list price.",
              ],
              [
                "Fleet cost, Unclaimed capacity, Nodes held",
                "Node list",
                "Each node’s monthly price, the capacity no pod has claimed, and the nodes Zoorik cannot empty.",
              ],
            ]}
          />
          <ul>
            <li>
              Prices are the cloud’s published list price for the region, refreshed nightly. Spot
              nodes use the spot rate.
            </li>
            <li>
              Discounts, reservations and savings plans are not included. A month is 730 hours.
            </li>
            <li>Until data exists, figures read “Calculating” or “Fetching prices”.</li>
          </ul>
          <p>
            Related: <a href="/assessment">Free AKS and EKS cost assessment</a>.
          </p>
        </Section>
        <Section id="security-and-data" title="Your data">
          <p>
            The agent sends summaries to Zoorik. Zoorik’s replies carry instructions,
            recommendations and updates. Your data is kept in Central India, encrypted at rest and
            in&nbsp;transit.
          </p>
          <h3 id="what-leaves-your-cluster">What leaves your cluster</h3>
          <ul>
            <li>
              Usage summaries per container: CPU, memory, OOM kills, probe failures and CPU
              pressure.
            </li>
            <li>
              An inventory: nodes, namespaces, workloads with their requests and limits,
              autoscalers, PodDisruptionBudgets, quotas, and workload and namespace labels.
            </li>
            <li>
              Events, with pod and node names: OOM kills, probe failures, spot interruptions, and
              Zoorik’s own actions.
            </li>
            <li>
              With security on: the names of your images, and the flaws, settings and attacks Zoorik
              finds.
            </li>
            <li>A regular heartbeat.</li>
            <li>
              At registration, the cloud account: the Azure subscription and resource group, or the
              AWS account and region.
            </li>
          </ul>
          <h3 id="what-never-leaves">What never leaves</h3>
          <ul>
            <li>
              Your Secrets. The agent cannot read them, or your ConfigMaps other than the cluster
              autoscaler’s status.
            </li>
            <li>
              Env var values, request payloads and the contents of your images. The only event text
              sent is the message Kubernetes or the cloud gives when it refuses a change Zoorik
              makes.
            </li>
            <li>
              The agent has no{" "}
              <code>
                <span className="whole">pods/exec</span>
              </code>{" "}
              or{" "}
              <code>
                <span className="whole">pods/portforward</span>
              </code>{" "}
              permission. It holds{" "}
              <code>
                <span className="whole">get</span>
              </code>{" "}
              on{" "}
              <code>
                <span className="whole">nodes/proxy</span>
              </code>{" "}
              to read kubelet metrics. That permission can also reach the kubelet’s log and exec
              endpoints, which Zoorik never calls.
            </li>
          </ul>
          <h3 id="how-it-connects">How it connects</h3>
          <ul>
            <li>
              The agent opens every connection to Zoorik, over HTTPS, and accepts none from outside
              the cluster. Inside it, the API server calls the webhook, and the node daemons talk to
              each other over mutual TLS.
            </li>
            <li>
              The agent swaps the one-time connect token for a cluster credential that rotates by
              itself. Zoorik never holds your cloud keys.
            </li>
            <li>
              Admission policies limit the agent’s changes. For example, it may change only the HPAs
              and NodePools Zoorik manages.
            </li>
          </ul>
          <h3 id="the-live-migration-daemon">Live-migration checkpoints</h3>
          <p>
            A checkpoint holds the pod’s memory, secrets included. It stays inside your cluster,
            moves between the two nodes over mutual TLS, and is deleted when the move&nbsp;ends.
          </p>
          <h3 id="sign-in">Sign-in</h3>
          <p>
            Zoorik never sees your Microsoft or Google password. A session ends after 30 minutes of
            inactivity, or after 12&nbsp;hours.
          </p>
        </Section>
        <Section id="disconnect" title="Disconnect">
          <p id="disconnect-the-command">
            Disconnect from the command line, with your own credentials.
          </p>
          <Code text={"$ zoorikctl cluster disconnect \\\n    --kube-context <name>"} />
          <ul>
            <li>
              Add{" "}
              <code>
                <span className="whole">--dry-run</span>
              </code>{" "}
              to see everything it would change first.
            </li>
            <li>It is safe to run again, and carries on where an earlier run stopped.</li>
            <li>
              It puts your node pools back as connect found them, moves your apps onto them, and
              removes Zoorik’s node pool.
            </li>
            <li>
              It removes the agent, the webhook, the live-migration daemon, Zoorik’s roles, policies
              and CRDs, and Zoorik’s taints and annotations on nodes.
            </li>
            <li>
              It deletes the HPAs Zoorik created, hands back the ones it took over, and restores the
              VPAs it switched off.
            </li>
            <li>It offers to remove the cloud identity and role assignment it created.</li>
            <li>Running pods keep their current sizes until they restart.</li>
          </ul>
          <h3 id="what-stays">What stays</h3>
          <ul>
            <li>
              NAP or Karpenter, even if connect set it up. On AKS, the Cluster Autoscaler stays off.
            </li>
            <li>Workload identity, the OIDC issuer and the EKS Pod Identity Agent.</li>
            <li>
              CRIU on the nodes, and the folder{" "}
              <code>
                <span className="whole">/var/lib/zoorik/checkpoints</span>
              </code>
              , which can hold a checkpoint from an interrupted move. Delete that folder yourself.
            </li>
            <li>
              The runtime{" "}
              <code>
                <span className="whole">zoorik-runc</span>
              </code>{" "}
              in containerd’s configuration, with its files and its RuntimeClass. Remove them only
              after the pods that a live move restored are gone.
            </li>
            <li>The fixed images in your own registry.</li>
            <li>
              The storage for evidence, if containment was on. Each snapshot deletes itself after 30
              days.
            </li>
            <li>The data Zoorik has already received, which we delete within 30 days.</li>
            <li id="network-policies-stay">
              The network policies that Threat protection wrote from your apps’ traffic, if it was
              on. Put them back in Zoorik before you disconnect or remove the add-on, or delete them
              afterwards, on that cluster only:
            </li>
          </ul>
          <Code
            text={
              "$ kubectl delete networkpolicy --context <name> -A \\\n    -l app.kubernetes.io/part-of=zoorik-agent"
            }
          />
        </Section>
      </Doc>
      <HelpLine />
    </Shell>
  );
}
