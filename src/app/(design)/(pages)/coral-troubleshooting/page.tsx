import type { Metadata } from "next";

import { PageScript } from "@/design/behaviour/page-script";
import {
  Code,
  Doc,
  Facts,
  HelpLine,
  Rows,
  Section,
  Siblings,
  Table,
  Top,
  rich,
} from "@/design/kit";
import { pageMetadata } from "@/design/metadata";
import { Shell } from "@/design/shell";

const path = "/coral-troubleshooting";

export const metadata: Metadata = pageMetadata(path);

export default function TroubleshootingPage(): React.JSX.Element {
  return (
    <Shell path={path} script={<PageScript />}>
      <Top
        title="Troubleshooting"
        line="What to check, in order, when a cluster does not connect or a node is not removed."
        kind="read"
        nav={
          <Siblings
            on="Troubleshooting"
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
        <Section id="coral-is-not-connecting-to-my-cluster" title="Cluster not connecting">
          <p>
            A cluster connects when it is supported, you have the right access, the connect command
            is new, and the cluster can reach Zoorik. It then appears on Overview, and its figures
            follow within&nbsp;minutes.
          </p>
          <h3>Supported cluster</h3>
          <p>
            Zoorik works on AKS and EKS, on Kubernetes 1.30 or later, with at least one Linux node
            on amd64 or&nbsp;arm64.
          </p>
          <h3>Cluster access</h3>
          <p>
            Run connect as a user with{" "}
            <code>
              <span className="whole">cluster-admin</span>
            </code>
            . Add{" "}
            <code>
              <span className="whole">--kube-context </span>
              <wbr />
              <span className="whole">{"<name>"}</span>
            </code>{" "}
            to pick the cluster.
          </p>
          <h3 id="connect-token">Connect token</h3>
          <p>
            The command carries a connect token that works once and expires after one hour. Copy a
            new command from “Connect cluster” on Overview. With Helm, pass a new&nbsp;token:
          </p>
          <Code
            whole
            text={
              "$ helm upgrade coral-agent \\\n    oci://ghcr.io/getzoorik/charts/coral-agent \\\n    --kube-context <context> \\\n    --namespace default \\\n    --reuse-values \\\n    --set connectToken.value=<new connect token>"
            }
          />
          <p>
            With{" "}
            <code>
              <span className="whole">connectToken.existingSecret</span>
            </code>
            , replace the token in the Secret, then restart the agent:
          </p>
          <Code
            whole
            text={
              "$ kubectl --context <context> \\\n    -n zoorik-agent rollout restart \\\n    deployment/zoorik-agent"
            }
          />
          <h3>Cloud tools and permissions</h3>
          <p>Connect needs these tools and permissions:</p>
          <Table
            head={["Cluster", "Tool", "Permissions"]}
            rows={[
              [
                "AKS",
                rich(
                  <>
                    <span className="whole">
                      Azure CLI (
                      <code>
                        <span className="whole">az</span>
                      </code>
                      ),
                    </span>{" "}
                    signed&nbsp;in
                  </>,
                ),
                "Owner, or Contributor with User Access Administrator, on the cluster’s subscription",
              ],
              [
                "EKS",
                rich(
                  <>
                    <span className="whole">
                      AWS CLI (
                      <code>
                        <span className="whole">aws</span>
                      </code>
                      ),
                    </span>{" "}
                    signed&nbsp;in
                  </>,
                ),
                "Create IAM roles and EKS Pod Identity associations",
              ],
              [
                "EKS, when connect installs Karpenter",
                "No other tool",
                "Also SQS, EventBridge, a Fargate profile and cluster updates, and a private subnet in the cluster",
              ],
            ]}
          />
          <p>
            Sign in or get these permissions, then run the command again. zoorikctl lists every
            change in your cloud before it starts. To review them first, add{" "}
            <code>
              <span className="whole">--dry-run</span>
            </code>
            : it prints every cloud command and everything the agent setup installs, and changes
            nothing.
          </p>
          <h3 id="network-access">Network access</h3>
          <p>
            The agent starts its connection to Zoorik itself, and nothing connects into the cluster.
            Allow outbound HTTPS&nbsp;to:
          </p>
          <ul>
            <li>Zoorik, for the agent’s connection.</li>
            <li>
              <code>
                <span className="whole">ghcr.io</span>
              </code>{" "}
              and{" "}
              <code>
                <span className="whole">pkg-containers.</span>
                <wbr />
                <span className="whole">githubusercontent.com</span>
              </code>
              , for the images.
            </li>
            <li>
              Your cloud’s APIs, for node removal: Azure Resource Manager and Entra ID, or AWS STS
              and Auto Scaling.
            </li>
            <li>
              Your registry and the package servers of your images’ operating systems, for patching.
            </li>
            <li>
              <code>
                <span className="whole">public.ecr.aws</span>
              </code>
              , when connect installs Karpenter.
            </li>
          </ul>
          <h3>Cloud changes</h3>
          <p>
            Connect changes your cloud only for what is switched on in the Connect dialog. With Node
            optimization off, the agent still installs and sizes your pods, but Zoorik removes no
            nodes. When you are ready, copy a new command from “Connect cluster” with Node
            optimization on, and connect the cluster&nbsp;again.
          </p>
          <p>
            On AKS, connect turns on node auto provisioning (NAP) if it is off. NAP needs Azure CNI
            and does not work with kubenet. On a kubenet cluster without another autoscaler, nothing
            adds nodes until you set one up. To see what your cluster has today, run{" "}
            <code>
              <span className="whole">zoorikctl </span>
              <wbr />
              <span className="whole">cluster </span>
              <wbr />
              <span className="whole">prepare</span>
            </code>
            . It changes nothing.
          </p>
          <h3>Waiting for the first report</h3>
          <p>
            zoorikctl installs the agent and waits for it to register. Until data arrives, pages
            read “Waiting for the agent’s first report…”, then “Calculating” or “Fetching prices”.
            They update by themselves. If a page keeps waiting, check{" "}
            <a href="#network-access">network access</a>.
          </p>
          <h3>Helm install problems</h3>
          <p>
            If you installed with the{" "}
            <code>
              <span className="whole">coral-agent</span>
            </code>{" "}
            Helm chart instead of zoorikctl:
          </p>
          <Table
            head={["If", "Why", "Fix"]}
            rows={[
              [
                "You installed into zoorik-agent, or another namespace of Zoorik",
                "The chart creates those namespaces itself, so the install fails with an ownership error.",
                rich(
                  <>
                    Install the release in another namespace, such as{" "}
                    <code>
                      <span className="whole">default</span>
                    </code>
                    .
                  </>,
                ),
              ],
              [
                "zoorikctl connected the cluster before",
                "Helm does not take over the objects zoorikctl created.",
                rich(
                  <>
                    Run{" "}
                    <code>
                      <span className="whole">zoorikctl </span>
                      <wbr />
                      <span className="whole">cluster </span>
                      <wbr />
                      <span className="whole">disconnect</span>
                    </code>
                    , then install with a new connect token.
                  </>,
                ),
              ],
              [
                "controlPlaneUrl has a path or a trailing slash",
                "It takes the base address only, as the console shows it.",
                "Remove the path and the slash.",
              ],
              [
                "You set connectToken.existingSecret",
                "The agent pod waits until that Secret exists.",
                rich(
                  <>
                    Create it in{" "}
                    <code>
                      <span className="whole">zoorik-agent</span>
                    </code>
                    , with the token under the key{" "}
                    <code>
                      <span className="whole">bootstrap-token</span>
                    </code>
                    .
                  </>,
                ),
              ],
              [
                "EKS, with Pod Identity",
                "The agent gets AWS credentials only if the association exists when its pod starts.",
                rich(
                  <>
                    Create the association first. If the agent already runs, restart it once with
                    the command under <a href="#connect-token">Connect token</a>.
                  </>,
                ),
              ],
              [
                "helm install --wait is slow to return",
                "It waits until the agent has stayed ready for a while.",
                "Nothing. This is expected.",
              ],
            ]}
          />
          <h3>“Not reporting”</h3>
          <p>
            The agent has stopped answering. The console keeps the data Zoorik already received.
            Check <a href="#network-access">network access</a>, then connect the cluster again with
            a new command from “Connect cluster”. If that does not help,{" "}
            <a href="mailto:founders@zoorik.com">email us</a>.
          </p>
          <h3>“Re-run connect”</h3>
          <p>
            The agent updates itself to each Zoorik release, but cannot give itself new permissions.
            When a release needs more, the “Agent release” card on the cluster’s Dashboard shows
            “Re-run connect”. Run the connect command&nbsp;again.
          </p>
          <p>
            An agent that Argo CD, Flux or Helm manages does not update itself. With Helm,{" "}
            <code>
              <span className="whole">helm </span>
              <wbr />
              <span className="whole">upgrade</span>
            </code>{" "}
            to a newer chart version updates it.
          </p>
        </Section>
        <Section id="coral-is-not-removing-a-node" title="Node not removed">
          <p>
            A node usually stays because Node optimization is off, a pod cannot move safely, or
            other nodes lack room. In Node list, “What’s holding them” gives the reason for each
            held&nbsp;node.
          </p>
          <h3>Switches</h3>
          <p>
            Check that Node optimization is on in Settings. While it is off, no node removal
            is&nbsp;planned.
          </p>
          <p>
            Zoorik also needs its permission to remove nodes. If Node optimization was off when you
            connected, connect the cluster again with it on. If you installed with Helm, Terraform
            or as a Kubernetes extension, run the connect command once as well: it gives Zoorik
            this&nbsp;permission.
          </p>
          <h3 id="held-nodes">Held nodes</h3>
          <p>
            A held node has a pod that cannot move safely. The common reasons, and the fix
            for&nbsp;each:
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
          <p>These markers keep a pod, or its node, in&nbsp;place:</p>
          <ul>
            <li>
              <code>
                <span className="whole">karpenter.sh/do-not-disrupt: </span>
                <wbr />
                <span className="whole">{'"true"'}</span>
              </code>
              , on a pod or a node.
            </li>
            <li>
              <code>
                <span className="whole">cluster-autoscaler.</span>
                <wbr />
                <span className="whole">kubernetes.io/</span>
                <wbr />
                <span className="whole">safe-to-evict: </span>
                <wbr />
                <span className="whole">{'"false"'}</span>
              </code>
              , on a pod.
            </li>
            <li>
              <code>
                <span className="whole">coral.</span>
                <wbr />
                <span className="whole">zoorik.com/</span>
                <wbr />
                <span className="whole">removal-disabled: </span>
                <wbr />
                <span className="whole">{'"true"'}</span>
              </code>
              , on a node or a pod.
            </li>
          </ul>
          <p>
            How each reason holds a node in Kubernetes:{" "}
            <a href="/learn/cluster-autoscaler-not-scaling-down">
              Cluster Autoscaler not scaling down
            </a>
            . Which autoscaler reads which marker:{" "}
            <a href="/learn/safe-to-evict-do-not-disrupt">
              Safe-to-evict and <span className="whole">do-not-disrupt</span>
            </a>
            .
          </p>
          <h3>Room on other nodes</h3>
          <p>
            Before it moves anything, the agent checks the live cluster. Every pod on the node must
            fit on another Ready node, with its affinity, taints, spread, ports and zones. If one
            does not fit, the node is still needed and&nbsp;stays.
          </p>
          <p>
            If placement rules hold a pod, open Optimization constraints. It lists workload setups
            that make optimization risky, such as topology spread, with the fix for&nbsp;each.
          </p>
          <h3>Pool minimum</h3>
          <p>
            The AKS system pool keeps at least one node, so its last node stays. If Terraform
            manages your node pools, each apply undoes Zoorik’s changes to them. Tell Terraform to
            ignore those fields, as{" "}
            <a href="/coral-works-with-terraform#setup">Zoorik works with Terraform</a> shows.
          </p>
          <h3>Empty node still running</h3>
          <p>
            Zoorik removes an empty node after “Wait before removing or replacing a node”. The
            setting is in Node pools, and is 5 minutes by default. A pod that starts or stops on the
            node begins the wait&nbsp;again.
          </p>
          <h3>Cordoned nodes</h3>
          <p>
            Zoorik skips cordoned, NotReady and deleting nodes, and never drains a node someone else
            cordoned. If you cordoned the node and Zoorik may empty it, uncordon&nbsp;it.
          </p>
          <p>
            During a cluster upgrade, Zoorik keeps working but stays out of the upgrade’s way. We
            recommend pausing Node optimization for the upgrade&nbsp;window.
          </p>
          <h3>Drain not finished</h3>
          <p>
            Zoorik cordons and drains one node at a time. If a drain cannot finish in time, the node
            goes back into service. Find the node in the Event log, which lists everything Zoorik
            did or saw, newest first. For what keeps it, see <a href="#held-nodes">Held nodes</a>.
          </p>
        </Section>
        <Section id="still-stuck" title="What to send us">
          <p>
            Email <a href="mailto:founders@zoorik.com">founders@zoorik.com</a>, or{" "}
            <a href="https://cal.com/zoorik/talk" target="_blank" rel="noopener">
              pick a time to talk
            </a>
            . Tell us what you ran and what the console shows. For a node, add what Node list and
            the Event log show. Remove tokens, keys and other secrets first.
          </p>
        </Section>
        <Section id="read-more" title="Read more">
          <Rows
            items={[
              {
                title: "Before you start",
                text: "What Zoorik needs from the cluster and from you.",
                href: "/coral-guide#before-you-start",
              },
              {
                title: "Connect a cluster",
                text: "Every step, and every change in your cloud.",
                href: "/coral-guide#connect-a-cluster",
              },
              {
                title: "Nodes held",
                text: "Why a node stays, and the fix.",
                href: "/coral-guide#nodes-held",
              },
              {
                title: "Stay in control",
                text: "Switches, labels and annotations.",
                href: "/coral-guide#stay-in-control",
              },
              {
                title: "How does Zoorik avoid scheduling failures?",
                text: "What Zoorik checks before it empties a node.",
                href: "/coral-faq#how-do-you-make-sure-node",
              },
              {
                title: "Install with Helm",
                text: "The chart, its values and Argo CD.",
                href: "/coral-works-with-helm",
              },
              {
                title: "Install with Terraform",
                text: "The cloud permissions and the agent, as code.",
                href: "/coral-works-with-terraform",
              },
            ]}
          />
        </Section>
      </Doc>
      <HelpLine />
    </Shell>
  );
}
