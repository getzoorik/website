import type { Metadata } from "next";

import { PageScript } from "@/design/behaviour/page-script";
import {
  Blocks,
  Button,
  Buttons,
  Close,
  Code,
  Facts,
  More,
  Questions,
  Side,
  Table,
  Top,
  rich,
} from "@/design/kit";
import { pageMetadata } from "@/design/metadata";
import { Shell } from "@/design/shell";

import "@/styles/design/pages/security.css";

const path = "/security";

export const metadata: Metadata = pageMetadata(path);

export default function SecurityPage(): React.JSX.Element {
  return (
    <Shell path={path} script={<PageScript />}>
      <Top
        title="Safe to run in your cluster"
        line="What Zoorik runs, what it may do, and what leaves your cluster."
        kind="dark"
        buttons={
          <Buttons>
            <Button href="/trust" kind="white">
              Visit the trust center
            </Button>
          </Buttons>
        }
      />
      <Side id="coral-in-your-cluster" title="What runs in your cluster">
        <Facts
          items={[
            {
              name: "zoorik-agent",
              value: (
                <>
                  Reads the cluster, sends usage summaries and makes the changes your settings
                  allow. A Deployment in namespace <code>zoorik-agent</code>:{" "}
                  <span className="keep">non-root</span>, read-only root file system, no Linux
                  capabilities.
                </>
              ),
            },
            {
              name: "zoorik-agent-webhook",
              value:
                "Sizes new pods as they start, and lets a pod leave a machine only when its app’s new copy is ready. It fails open, so it never blocks a pod.",
            },
            {
              name: "zoorik-lm-daemon, with live migration",
              value: (
                <>
                  Moves running pods between nodes without a restart, by checkpoint and restore. It
                  has no connection to Zoorik. A privileged DaemonSet in namespace{" "}
                  <code>zoorik-lm</code> (root, host PID, SYS_ADMIN) that places CRIU at{" "}
                  <code>/usr/local/bin/criu</code> and a second container runtime,{" "}
                  <code>zoorik-runc</code>, on each Linux node except Fargate, EKS Auto Mode and
                  virtual nodes.
                </>
              ),
            },
            {
              name: "Scan and patch pods, with scanning and patching",
              value: (
                <>
                  Check your images and build the fixed ones, in namespace <code>zoorik-guard</code>
                  . Building an image needs a privileged namespace. Each pod ends within 30 minutes.
                </>
              ),
            },
            {
              name: "zoorik-threat-sensor, with threat protection",
              value:
                "Shows an attack while it happens inside a pod. One pod on each Linux node, with the open-source Tetragon engine and five Linux capabilities, SYS_ADMIN among them. It passes on only what matches a rule, with secret values in commands blanked.",
            },
            {
              name: "Two CRDs",
              value: (
                <>
                  <code>recommendations.coral.zoorik.com</code> and{" "}
                  <code>actionrequests.coral.zoorik.com</code>
                </>
              ),
            },
            {
              name: "Admission policies",
              value:
                "Limit what the agent may change and how it updates itself. One of them lets only the agent change Zoorik’s own node pools.",
            },
            {
              name: "The label on all of it",
              value: (
                <>
                  <code>app.kubernetes.io/part-of=zoorik-agent</code>
                </>
              ),
            },
            {
              name: "Updates",
              value:
                "The agent updates itself to each Zoorik release and rolls back a failed update. It can’t widen its own permissions: a release that needs more waits until you run connect again.",
            },
            {
              name: "To review each release first",
              value: (
                <>
                  Install the agent with our <a href="/coral-works-with-helm">Helm chart</a>. An
                  agent that Helm, Argo CD or Flux manages doesn’t update itself.
                </>
              ),
            },
          ]}
        />
      </Side>
      <Side id="coral-permissions" title="What it may do in Kubernetes">
        <Facts
          items={[
            {
              name: "Secrets and ConfigMaps",
              value:
                "The agent can’t read your Secrets, or your ConfigMaps other than the cluster autoscaler’s status.",
            },
            {
              name: "Shells",
              value: (
                <>
                  It has no <code>pods/exec</code>, <code>pods/attach</code> or{" "}
                  <code>pods/portforward</code> permission.
                </>
              ),
            },
            {
              name: "Logs",
              value:
                "Only with containment on, it may read the logs of an attacked pod, for the snapshot in your own storage.",
            },
            {
              name: "Kubelet metrics",
              value: (
                <>
                  It holds <code>get</code> on <code>nodes/proxy</code> to read them. That
                  permission can also reach the kubelet’s log and exec endpoints, which Zoorik never
                  calls.
                </>
              ),
            },
          ]}
        />
      </Side>
      <Side
        id="cloud"
        title="What it may do in your cloud"
        line="Each part brings its own access, and only when you switch it on."
      >
        <Table
          head={["", "On AKS", "On EKS"]}
          rows={[
            [
              "What connect creates",
              rich(
                <>
                  A managed identity, <code className="keep">{"zoorik-agent-<cluster>"}</code>, with
                  the role “Zoorik Node Manager&nbsp;v1” on that cluster only.
                </>,
              ),
              rich(
                <>
                  An IAM role, <code className="keep">{"zoorik-agent-<cluster>"}</code>, bound with
                  EKS Pod Identity.
                </>,
              ),
            ],
            [
              "It can read",
              "The cluster, its pools and machines. On the subscription: machine sizes on offer, compute quotas, spot placement scores, and whether Azure Policy allows a size.",
              "Auto Scaling groups, instances and their volumes, instance types on offer, vCPU quotas and spot placement scores.",
            ],
            [
              "It can remove",
              "This cluster’s machines.",
              "Instances, only in this cluster’s Auto Scaling groups.",
            ],
            [
              "Your node pools",
              "Connect adds Zoorik’s own pool, turns node auto provisioning on and the cluster autoscaler off. The other pools are emptied, never deleted. The system pool keeps one machine.",
              "Connect adds Zoorik’s own pool, installs Karpenter where neither it nor EKS Auto Mode runs, and stops the Cluster Autoscaler. The minimum of each node group becomes 0, except the group that runs Karpenter.",
            ],
            [
              "With scanning",
              "Pull images from the registries your apps use (AcrPull).",
              "Read the Amazon ECR repositories your apps use.",
            ],
            [
              "With patching",
              "Push fixed images to the registry you name (AcrPush).",
              rich(
                <>
                  Push fixed images under <code>guard/</code> in the registry you name.
                </>,
              ),
            ],
            [
              "With threat protection",
              "Read the cluster’s audit logs, where you send them to Log Analytics.",
              "Read the cluster’s audit logs, where you send them to CloudWatch.",
            ],
            [
              "With containment",
              "Add snapshots to a storage account of yours. It can’t read, replace or delete them.",
              "Add snapshots to a bucket of yours. It can’t read, replace or delete them.",
            ],
            [
              "Cluster settings that change",
              "Connect turns on workload identity and the OIDC issuer if they are off. The OIDC issuer can’t be turned off again.",
              rich(
                <>
                  On a cluster that uses only <code className="keep">aws-auth</code>, installing
                  Karpenter switches authentication to <code>API_AND_CONFIG_MAP</code> for good.
                </>,
              ),
            ],
          ]}
        />
      </Side>
      <Side
        id="connect"
        title="How access is granted"
        line="In your cloud, Zoorik acts only through a role you create and can remove."
        more={
          <More href="/coral-guide#what-connect-asks-to-change">What connect asks to change</More>
        }
      >
        <Facts
          items={[
            {
              name: "You see it first",
              value: (
                <>
                  zoorikctl prints every change before it makes it.{" "}
                  <code className="keep">--dry-run</code> prints the full plan and changes nothing.
                </>
              ),
            },
            {
              name: "With your own sign-in",
              value: (
                <>
                  Cloud changes run through your own <code>az</code> or <code>aws</code> sign-in.
                  zoorikctl never stores a cloud credential.
                </>
              ),
            },
            { name: "The connect token", value: "Works once and expires after 60 minutes." },
            { name: "The agent’s cluster credential", value: "Is replaced automatically." },
            {
              name: "What Zoorik stores",
              value:
                "Only a SHA-256 fingerprint of each. It never receives your kubeconfig or a cloud credential.",
            },
            {
              name: "When you disconnect",
              value:
                "Your node pools come back as connect found them, and zoorikctl offers to remove the access it created.",
            },
          ]}
        />
      </Side>
      <Side
        id="coral-data"
        title="What leaves your cluster"
        line="The agent opens every connection itself, over HTTPS, and accepts none from outside the cluster."
      >
        <Facts
          items={[
            {
              name: "Usage",
              value:
                "For each container: CPU, memory, out-of-memory kills, probe failures and CPU pressure.",
            },
            {
              name: "An inventory",
              value:
                "Such as nodes, namespaces, workloads with their requests and limits, autoscalers, PodDisruptionBudgets, quotas and labels.",
            },
            { name: "Events", value: "With pod and node names, and what Zoorik did and why." },
            {
              name: "With security on",
              value: "The names of your images, and the flaws, settings and attacks Zoorik finds.",
            },
            { name: "A heartbeat", value: "With the agent’s status." },
            { name: "At registration", value: "The cluster’s name and cloud account." },
            {
              name: "If Zoorik can’t be reached",
              value: "The agent keeps its summaries in its own pod and sends them later.",
            },
          ]}
        />
      </Side>
      <Side id="stays" title="What never leaves">
        <Facts
          items={[
            { name: "Your Secrets", value: "Zoorik can’t read them." },
            {
              name: "From your pods",
              value: "Pod logs, env var values, request payloads and the contents of your images.",
            },
            {
              name: "Snapshots of an attacked pod",
              value: "They stay in your own storage for 30 days. Nothing of them reaches Zoorik.",
            },
            {
              name: "Event text",
              value:
                "Except the message Kubernetes or the cloud gives when it refuses a change Zoorik makes.",
            },
            {
              name: "Pod memory",
              value:
                "A live-migration checkpoint stays inside the cluster, moves between two nodes over mutual TLS and is deleted when the move ends.",
            },
          ]}
        />
      </Side>
      <Side id="sign-in" title="Sign-in and access">
        <Facts
          items={[
            {
              name: "Sign-in",
              value:
                "With Microsoft or Google. Zoorik never sees your password and keeps no Microsoft or Google token.",
            },
            {
              name: "Protocol",
              value:
                "OpenID Connect with PKCE and a nonce. Cookies are Secure and HttpOnly, with anti-forgery tokens.",
            },
            {
              name: "A session ends",
              value: "After 30 minutes idle, after 12 hours, or at sign-out.",
            },
            {
              name: "Separation",
              value:
                "Row-level security in our database keeps each organisation’s data apart. Every agent upload is tied to the organisation of its credential.",
            },
            {
              name: "People at Zoorik",
              value:
                "Only a small number can access or change the systems that run Zoorik. So can the automated tools that build and deploy them.",
            },
          ]}
        />
      </Side>
      <Side
        id="where-data-is-kept"
        title="Where data is kept"
        more={<More href="/privacy#retention">Every retention period</More>}
      >
        <Facts
          items={[
            {
              name: "Place",
              value:
                "Zoorik’s databases, backups, key vault and container registry are in Microsoft Azure, Central India.",
            },
            { name: "Backups", value: "Kept for 7 days. They are not copied to another region." },
            { name: "Encryption at rest", value: "Azure encrypts the database and disks." },
            {
              name: "Encryption in transit",
              value:
                "Every connection from the internet uses HTTPS, with HSTS. Cloudflare re-encrypts traffic to our servers, and our gateway accepts connections only from Cloudflare. Zoorik’s connection to its database is encrypted.",
            },
            {
              name: "On its way to Zoorik",
              value: "Data passes through Cloudflare’s network, which may route it outside India.",
            },
            {
              name: "How long",
              value:
                "We keep cluster data while the cluster reports, and for 30 days after it stops.",
            },
          ]}
        />
      </Side>
      <Side
        id="sub-processors"
        title="Sub-processors"
        line="These three handle the cluster data we process for you."
        more={<More href="/privacy#sharing">Every company we use</More>}
      >
        <Table
          head={["Company", "What it does for us", "What it handles"]}
          rows={[
            ["Microsoft Azure", "Hosts Zoorik in Central India.", "Everything Zoorik stores."],
            [
              "Cloudflare",
              "DNS and the secure proxy in front of Zoorik.",
              "Every request in transit, agent uploads included. It decrypts and re-encrypts each request.",
            ],
            [
              "Google (Workspace)",
              "Zoorik’s email.",
              "Our emails with you, such as the pilot report and support replies. They can name your clusters, nodes and workloads.",
            ],
          ]}
        />
      </Side>
      <Side
        id="security-and-compliance"
        title="Software you can verify"
        line="Every Zoorik image in your cluster is signed."
      >
        <p>
          Each one carries a signed SBOM in SPDX and in CycloneDX for each platform, and a signed
          record of how it was built. They sit next to the image in GitHub Container Registry. We
          sign in GitHub Actions with no stored key, and Sigstore’s public log records
          each&nbsp;signing.
        </p>
        <Questions
          items={[
            {
              id: "how-do-i-check-an-image",
              question: "How do I check an image?",
              answer: (
                <Blocks>
                  <p>
                    With cosign 3.1 or later and jq. You need no account and no request to us. This
                    is the agent’s image; the others are <code>coral/lm</code>,{" "}
                    <code>coral/threat-sensor</code> and <code>coral/guard-helper</code>.
                  </p>
                  <Code
                    text={
                      '$ ID=\'^https://github\\.com/getzoorik/coral-(agent|lm|threat-sensor)/\\.github/workflows/(unified-ci|guard-helpers|ci)\\.yaml@refs/heads/main$\'\n$ cosign verify-attestation --type spdxjson --certificate-identity-regexp "$ID" \\\n  --certificate-oidc-issuer https://token.actions.githubusercontent.com ghcr.io/getzoorik/coral/agent:<tag> \\\n  | jq -n \'first(inputs | .payload | @base64d | fromjson | .predicate | select(any(.packages[]; .primaryPackagePurpose == "CONTAINER" and any(.externalRefs[]; .referenceLocator | test("[?&]arch=amd64(&|$)")))))\'\n$ cosign download attestation --predicate-type https://spdx.dev/Document ghcr.io/getzoorik/coral/agent:<tag>'
                    }
                  />
                  <p>
                    The first command prints the verified SPDX SBOM of the linux/amd64 image; for
                    arm64, change amd64. The second prints the signed SBOMs as they are stored, to
                    keep for audit. For CycloneDX use <code>--type cyclonedx</code>, and for the
                    build record <code>--type slsaprovenance1</code>, each with{" "}
                    <code>{"jq '.payload | @base64d | fromjson | .predicate'"}</code>. Name the
                    image by its release tag, or by the digest of the whole image rather than of one
                    platform.
                  </p>
                </Blocks>
              ),
            },
            {
              id: "and-the-images-of-the-hosted-service",
              question: "And the images of the hosted service?",
              answer: (
                <>
                  They are in our private registry. Their SBOMs and build records are available on
                  request at <a href="mailto:founders@zoorik.com">founders@zoorik.com</a>.
                </>
              ),
            },
          ]}
        />
      </Side>
      <Side id="report" title="Report a security issue">
        <Facts
          items={[
            {
              name: "Email",
              value: (
                <>
                  <a href="mailto:founders@zoorik.com">founders@zoorik.com</a>
                </>
              ),
            },
            {
              name: "Tests",
              value: "Please don’t test Zoorik’s security without our written permission.",
            },
            {
              name: "A breach",
              value:
                "If one affects your personal data, we tell you, and the authorities the law requires us to tell.",
            },
            {
              name: "Your questions",
              value:
                "If we process personal data for you, we answer your reasonable written security questions once a year.",
            },
          ]}
        />
      </Side>
      <Close />
    </Shell>
  );
}
