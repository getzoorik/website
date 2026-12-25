import type { Metadata } from "next";

import { PageScript } from "@/design/behaviour/page-script";
import { Blocks, Doc, HelpLine, Questions, Section, Siblings, Top } from "@/design/kit";
import { pageMetadata } from "@/design/metadata";
import { Shell } from "@/design/shell";

const path = "/coral-faq";

export const metadata: Metadata = pageMetadata(path);

export default function FaqPage(): React.JSX.Element {
  return (
    <Shell path={path} script={<PageScript />}>
      <Top
        title="FAQ"
        line="Short answers about sizing, safety, autoscalers, nodes and security."
        kind="read"
        nav={
          <Siblings
            on="FAQ"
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
        <Section id="about-coral" title="About Zoorik">
          <Questions
            items={[
              {
                id: "what-is-coral",
                question: "What is Zoorik?",
                answer: (
                  <Blocks>
                    <p>
                      Zoorik is one platform for Azure Kubernetes Service (AKS) and Amazon Elastic
                      Kubernetes Service (EKS). It reduces the cost of your cluster and keeps your
                      apps secure, autonomously, without&nbsp;downtime.
                    </p>
                    <p>
                      It rebalances CPU and memory requests to real use, removes the nodes you do
                      not need, patches known flaws and stops attacks. Your code does not change.{" "}
                      <span className="whole">
                        More in <a href="/coral">How Zoorik works</a>.
                      </span>
                    </p>
                  </Blocks>
                ),
              },
              {
                id: "which-clusters-does-coral-work-on",
                question: "Which clusters does Zoorik work on?",
                answer: (
                  <Blocks>
                    <p>
                      AKS and EKS on Kubernetes 1.30 or later, with at least one Linux node (amd64
                      or&nbsp;arm64).
                    </p>
                    <p>
                      On 1.33+ nodes, running pods are resized in place. On older nodes, they
                      restart one at a time. Windows nodes are listed and priced, but Zoorik does
                      not resize or move their&nbsp;workloads.
                    </p>
                  </Blocks>
                ),
              },
              {
                id: "what-does-connecting-a-cluster-change",
                question: "What does connecting a cluster change?",
                answer: (
                  <Blocks>
                    <p>
                      One zoorikctl command sets up what you switched on in the Connect dialog. It
                      lists every change in your cloud before it starts, and{" "}
                      <code>
                        <span className="whole">--dry-run</span>
                      </code>{" "}
                      shows them all and changes nothing.
                    </p>
                    <ul>
                      <li>
                        It installs the agent, its webhook, the live-migration daemon, two CRDs and
                        admission policies.
                      </li>
                      <li>
                        It creates one cloud identity. On AKS, it can read the cluster and delete
                        its machines. On EKS, it can terminate instances in the cluster’s Auto
                        Scaling groups.
                      </li>
                      <li>
                        It sets up node auto provisioning (NAP) on AKS or Karpenter on EKS, if the
                        cluster does not run it yet.
                      </li>
                      <li>
                        It adds a node pool named{" "}
                        <code>
                          <span className="whole">zoorik</span>
                        </code>
                        , moves your apps onto it one node at a time, and turns the Cluster
                        Autoscaler off if it runs.
                      </li>
                      <li>
                        On AKS, it turns on workload identity and the OIDC issuer if they are off.
                        The OIDC issuer cannot be turned off again.
                      </li>
                      <li>
                        On an EKS cluster that uses only aws-auth, installing Karpenter switches
                        authentication to{" "}
                        <code>
                          <span className="whole">API_AND_CONFIG_MAP</span>
                        </code>{" "}
                        for good.
                      </li>
                    </ul>
                    <p>
                      These cloud changes come with Node optimization, which starts at connect.
                      Security adds access to your registries, and storage for evidence in your own
                      account. Pod sizing waits until you turn on “Automatically&nbsp;optimize”.
                    </p>
                  </Blocks>
                ),
              },
              {
                id: "what-leaves-my-cluster",
                question: "What leaves my cluster?",
                answer: (
                  <Blocks>
                    <p>
                      Usage summaries per container, an inventory of the cluster, events with pod
                      and node names, and a regular heartbeat. With security on, also the names of
                      your images and what Zoorik&nbsp;finds.
                    </p>
                    <p>
                      Env var values and request payloads are never sent, and the agent cannot read
                      your Secrets, or your ConfigMaps other than the cluster autoscaler’s status.
                      The full list:{" "}
                      <a href="/coral-guide#what-leaves-your-cluster">What leaves your cluster</a>.
                    </p>
                  </Blocks>
                ),
              },
              {
                id: "how-is-the-saving-worked-out",
                question: "How is the saving worked out?",
                answer: (
                  <Blocks>
                    <p>
                      At your cloud’s list price for the region, with spot nodes at the spot rate
                      and a 730-hour month. Discounts, reservations and savings plans are
                      left&nbsp;out.
                    </p>
                    <p>
                      A smaller request reduces your cloud cost only when the freed capacity lets a
                      node go. Every figure shows where it comes from. Until there is data, figures
                      read&nbsp;“Calculating”.
                    </p>
                  </Blocks>
                ),
              },
              {
                id: "do-i-need-coral-with-karpenter",
                question: "Do I need Zoorik with Karpenter or NAP?",
                answer: (
                  <Blocks>
                    <p>
                      Yes, they do different jobs. Karpenter and NAP launch machines for what your
                      pods request. They do not change the&nbsp;requests.
                    </p>
                    <p>
                      Zoorik rebalances requests to real use, so the same autoscaler can run fewer
                      or smaller nodes. It also chooses which machines are cheaper and still fit,
                      and which spare ones go. Compared in full:{" "}
                      <a href="/learn/kubernetes-autoscaling">Kubernetes autoscaling</a>.
                    </p>
                  </Blocks>
                ),
              },
              {
                id: "how-much-can-coral-save",
                question: "How much can Zoorik save?",
                answer: (
                  <Blocks>
                    <p>
                      Up to 60%. On our own AKS development cluster, the machine cost went from
                      $368.65 to $154.76 a month, 58% less, between 4 and 12 October 2026 at Azure
                      list&nbsp;prices.
                    </p>
                    <p>
                      The <a href="/assessment">free AKS and EKS cost assessment</a> works out your
                      own figure from your clusters, at list price.
                    </p>
                  </Blocks>
                ),
              },
              {
                id: "where-can-i-buy-coral",
                question: "Where can I buy Zoorik?",
                answer: (
                  <Blocks>
                    <p>
                      In <a href="/marketplaces">AWS Marketplace and Microsoft Marketplace</a>. Your
                      order or marketplace purchase sets the price, how often you pay and the
                      payment terms.
                    </p>
                  </Blocks>
                ),
              },
            ]}
          />
        </Section>
        <Section id="how-coral-sizes-workloads" title="Workload sizing">
          <p>
            Pod sizing is opt-in. Zoorik only recommends until you turn on “Automatically optimize”
            for a policy or a&nbsp;workload.
          </p>
          <Questions
            items={[
              {
                id: "is-the-recommendation-based-on-average",
                question: "Is sizing based on average, P95, P99 or max?",
                answer: (
                  <Blocks>
                    <p>
                      <b>CPU:</b> a percentile of recent use, plus headroom. The default is P80 of
                      the last 3 days, plus 10%. With a CPU-based HPA, Zoorik picks the CPU request
                      by replaying recent load through your HPA’s own settings.
                    </p>
                    <p>
                      <b>Memory:</b> the highest use of the last 8 days, plus 10% by default. It
                      uses the peak because running out of memory kills the container.
                    </p>
                    <p>
                      During a surge or CPU pressure, Zoorik raises the CPU request for a while. A
                      custom policy or a per-workload setting can target any percentile up to P99.9,
                      or&nbsp;max.
                    </p>
                  </Blocks>
                ),
              },
              {
                id: "what-does-each-coral-policy-do",
                question: "What does each policy do?",
                answer: (
                  <Blocks>
                    <p>
                      A policy sets how Zoorik sizes CPU and memory requests. Six are built in.
                      Memory is the highest use of the last 8 days, plus 10 to&nbsp;15%.
                    </p>
                    <ul>
                      <li>
                        <b>balanced:</b> CPU at P80 of the last 3 days, plus 10%. The default for
                        most workloads.
                      </li>
                      <li>
                        <b>stability:</b> CPU at P90, plus 15%. For latency-sensitive apps.
                      </li>
                      <li>
                        <b>cost-savings:</b> CPU at P70, plus 5%. For dev and non-critical work.
                      </li>
                      <li>
                        <b>burstable:</b> CPU at P60 of the last 8 days, plus 20%. The default for
                        Jobs and CronJobs.
                      </li>
                      <li>
                        <b>resiliency:</b> sizes like balanced and keeps Guaranteed pods Guaranteed.
                        The default for StatefulSets.
                      </li>
                      <li>
                        <b>readonly:</b> recommends and never changes anything. Always used for
                        Zoorik’s own namespace and for components labelled{" "}
                        <code>
                          <span className="whole">addonmanager.kubernetes.io/mode: </span>
                          <wbr />
                          <span className="whole">Reconcile</span>
                        </code>
                        .
                      </li>
                    </ul>
                    <p>
                      You can give any of your workloads another policy, or create your&nbsp;own.
                    </p>
                  </Blocks>
                ),
              },
              {
                id: "how-much-history-is-needed-before",
                question: "How much history does Zoorik need?",
                answer: (
                  <Blocks>
                    <p>
                      A first recommendation appears within the first hour. Zoorik trusts it after
                      24 hours of data. Jobs and CronJobs need 3&nbsp;runs.
                    </p>
                    <p>The look-back then grows to 3 days for CPU and 8 days for&nbsp;memory.</p>
                  </Blocks>
                ),
              },
              {
                id: "cpu-is-100m-at-night-and",
                question: "What if CPU is 100m at night and 2000m from 10 AM to 2 PM?",
                answer: (
                  <Blocks>
                    <p>
                      Without an HPA, the request sits near the night level. The 4 busy hours are
                      17% of the day, and P80 leaves out the busiest 20%. At 10 AM, Zoorik sees the
                      surge within minutes and raises the request. It drops back a few hours after
                      the&nbsp;peak.
                    </p>
                    <p>
                      With a CPU-based HPA, Zoorik sizes CPU by replaying recent load through your
                      HPA instead. To reserve 2000m all day, set a CPU minimum or use the
                      stability&nbsp;policy.
                    </p>
                  </Blocks>
                ),
              },
              {
                id: "a-workload-is-idle-for-6",
                question: "Will Zoorik reduce a workload that is busy only on Mondays?",
                answer: (
                  <Blocks>
                    <p>
                      <b>Memory:</b> no. Zoorik sizes memory from the highest use of the last 8
                      days, so last Monday’s peak holds unless too much of that data is missing.
                    </p>
                    <p>
                      <b>CPU:</b> yes. A short Monday peak does not hold the CPU request up, so it
                      drops to the idle level after the peak. On Monday, Zoorik raises CPU within
                      minutes. To be ready from the first minute, set a CPU minimum.
                    </p>
                  </Blocks>
                ),
              },
              {
                id: "how-are-workloads-handled-that-spike",
                question: "What about month-end or quarter-end spikes?",
                answer: (
                  <Blocks>
                    <p>
                      Zoorik looks back at most 8 days, so it does not remember last month’s peak.
                      When the spike comes, it raises CPU within minutes, and memory after any
                      OOM&nbsp;kill.
                    </p>
                    <p>
                      For known month-end workloads, set minimums or use a more
                      conservative&nbsp;policy.
                    </p>
                  </Blocks>
                ),
              },
              {
                id: "how-does-coral-learn-black-friday",
                question: "Does Zoorik plan for Black Friday or Diwali?",
                answer: (
                  <Blocks>
                    <p>
                      No. It does not forecast or read a calendar. It reacts to live usage: your HPA
                      adds pods, your autoscaler adds nodes, and Zoorik raises requests that
                      run&nbsp;hot.
                    </p>
                    <p>
                      Before a known event, set minimums on critical workloads, and pause Node
                      optimization for the event&nbsp;window.
                    </p>
                  </Blocks>
                ),
              },
              {
                id: "a-workload-needs-4-cpus-during",
                question: "What if startup needs 4 CPUs, then only 500m?",
                answer: (
                  <Blocks>
                    <p>
                      By default, Zoorik leaves out CPU use just after a container starts, so the
                      request lands near 500m. Startup can still use more than the request, from
                      free CPU on the node, because Zoorik does not reduce CPU limits on
                      regular&nbsp;pods.
                    </p>
                    <p>
                      If startup must be fast, set a CPU minimum or use a policy that counts startup
                      CPU. Guaranteed StatefulSet pods and workloads with a CPU-based HPA are
                      sized&nbsp;differently.
                    </p>
                  </Blocks>
                ),
              },
            ]}
          />
        </Section>
        <Section id="safety-memory-and-rollback" title="Safety and rollback">
          <Questions
            items={[
              {
                id: "how-does-coral-decide-a-change",
                question: "How does Zoorik decide a change is safe?",
                answer: (
                  <Blocks>
                    <p>
                      Zoorik changes only workloads with “Automatically optimize” on, and never its
                      own namespace. Reductions start small while data builds up. After that, it
                      applies a size only when it has enough&nbsp;data.
                    </p>
                    <p>
                      Every change stays within your minimums, LimitRanges and quotas. Small routine
                      changes are skipped. Pods are resized in place where possible. Otherwise they
                      are replaced one at a time, within your PodDisruptionBudgets.
                    </p>
                  </Blocks>
                ),
              },
              {
                id: "how-does-a-change-reach-the",
                question: "How does a new size reach my pods?",
                answer: (
                  <Blocks>
                    <p>
                      New pods always start at the new size. Running pods are resized in place where
                      the node allows it (Kubernetes 1.33+).&nbsp;Otherwise:
                    </p>
                    <ul>
                      <li>
                        <b>Deployment:</b> one pod at a time, each after the last is Ready, within
                        your PodDisruptionBudgets.
                      </li>
                      <li>
                        <b>StatefulSet:</b> one pod at a time, highest ordinal first, and never an
                        extra pod.
                      </li>
                      <li>
                        <b>DaemonSet:</b> one node at a time.
                      </li>
                      <li>
                        <b>Job and CronJob:</b> a running job is left alone, and the next run gets
                        the new size.
                      </li>
                    </ul>
                    <p>
                      Pods with no controller, and standalone ReplicaSets, are not&nbsp;resized.
                    </p>
                  </Blocks>
                ),
              },
              {
                id: "is-there-a-warm-up-period",
                question: "Is there a warm-up period?",
                answer: (
                  <Blocks>
                    <p>
                      For pod sizing, yes. When you turn on a policy, reductions start small while
                      data builds up. Workloads that already have 24 hours of good data get the full
                      recommendation at once. Turning on a single workload skips the&nbsp;warm-up.
                    </p>
                    <p>Node optimization has no warm-up. It starts at&nbsp;connect.</p>
                  </Blocks>
                ),
              },
              {
                id: "memory-spikes-can-cause-oom-kills",
                question: "How much memory headroom does Zoorik keep?",
                answer: (
                  <Blocks>
                    <p>
                      Memory is sized from the highest use of the last 8 days, plus 10% on balanced
                      and up to 15% on other&nbsp;policies.
                    </p>
                    <p>
                      On the built-in policies, Zoorik never reduces the memory limit of a regular
                      pod. So the limit at which a container is OOM-killed never goes down. A
                      container with no memory limit can be evicted sooner if its node runs short
                      of&nbsp;memory.
                    </p>
                    <p>
                      If an OOM kill still happens, Zoorik raises that container’s memory
                      straight&nbsp;away.
                    </p>
                  </Blocks>
                ),
              },
              {
                id: "what-happens-if-an-optimized-pod",
                question: "What if a pod gets OOM-killed?",
                answer: (
                  <Blocks>
                    <p>
                      Zoorik raises that container’s memory request straight away, and again with
                      each further kill. A crash-looping pod is recreated at the new size. The extra
                      memory fades once the kills&nbsp;stop.
                    </p>
                    <p>
                      Raises stop at a cap. If the kills look like a memory leak, Zoorik stops
                      raising and holds memory at the cap. A leak needs a fix in the&nbsp;app.
                    </p>
                    <p>With automation off, Zoorik records the kill and changes&nbsp;nothing.</p>
                  </Blocks>
                ),
              },
              {
                id: "if-optimization-causes-performance-degradation-how",
                question: "How does rollback work?",
                answer: (
                  <Blocks>
                    <p>
                      Zoorik raises requests again by itself on OOM kills, failing probes and CPU
                      pressure. If a pod cannot be scheduled at its new size, Zoorik caps the
                      request to fit. A replacement pod that is not Ready in time goes back to its
                      original size, except in StatefulSets. Zoorik does not read latency or
                      error&nbsp;rates.
                    </p>
                    <p>
                      To roll back by hand, turn automation off. New pods start at your manifest’s
                      size. Running pods keep theirs until they&nbsp;restart.
                    </p>
                  </Blocks>
                ),
              },
              {
                id: "does-coral-change-my-git-or",
                question: "Does Zoorik change my Git manifests?",
                answer: (
                  <Blocks>
                    <p>
                      No. Zoorik never edits Git or your workload’s template. It sizes pods as they
                      are created, or resizes running pods in place, so Argo CD and Flux see no
                      drift. Its one change to a Deployment, a temporary extra replica while a node
                      drains, is skipped when Argo CD or Flux own the replica&nbsp;count.
                    </p>
                    <p>
                      A limit in your manifest does not cap Zoorik. Where it sits below the new
                      request, Zoorik raises the pod’s limit above it. Without a limit, Zoorik adds
                      none unless the namespace requires&nbsp;one.
                    </p>
                    <p>
                      What caps Zoorik: a policy or annotation maximum, the namespace’s LimitRange
                      and its ResourceQuota. The annotation can live in&nbsp;Git.
                    </p>
                  </Blocks>
                ),
              },
            ]}
          />
        </Section>
        <Section
          id="stateful-and-single-replica-workloads"
          title={
            <>
              Stateful and <span className="whole">single-replica</span> apps
            </>
          }
        >
          <Questions
            items={[
              {
                id: "how-are-databases-kafka-elasticsearch-redis",
                question: "How does Zoorik handle databases and StatefulSets?",
                answer: (
                  <Blocks>
                    <p>
                      Zoorik changes only CPU and memory, never app settings such as JVM heap or
                      Redis maxmemory. StatefulSet pods are resized in place, or replaced one at a
                      time, highest ordinal first, within the PodDisruptionBudget.
                    </p>
                    <p>
                      When a node is removed, a StatefulSet pod moves live where both nodes support
                      it, or else restarts on another node within its PodDisruptionBudget. A node
                      stays if a volume attaches only to it, or if a pod on it is marked{" "}
                      <span className="whole">do-not-disrupt</span>.
                    </p>
                    <p>
                      For a careful start, put databases on the readonly policy and mark them{" "}
                      <span className="whole">do-not-disrupt</span>.
                    </p>
                  </Blocks>
                ),
              },
              {
                id: "can-optimization-happen-without-downtime-for",
                question: "Can single-replica apps be optimized without downtime?",
                answer: (
                  <Blocks>
                    <p>
                      Yes. Zoorik resizes the pod in place (Kubernetes 1.33+), or starts a new pod
                      and waits until it is Ready before removing the old one. Where a new pod
                      cannot start first, as with the Recreate strategy or a ReadWriteOnce volume,
                      the new size waits for the pod’s next&nbsp;restart.
                    </p>
                    <p>
                      When a node is removed, a new pod starts on another node first, or the running
                      pod moves there live. Mark it <span className="whole">do-not-disrupt</span> to
                      keep it in place.
                    </p>
                  </Blocks>
                ),
              },
            ]}
          />
        </Section>
        <Section id="working-with-hpa" title="Working with HPA">
          <Questions
            items={[
              {
                id: "if-the-hpa-wants-to-scale",
                question: "Do Zoorik and the HPA conflict?",
                answer: (
                  <Blocks>
                    <p>
                      No. The HPA decides how many pods run. Zoorik decides how big each
                      pod&nbsp;is.
                    </p>
                    <p>
                      While the HPA is still scaling and below its max, Zoorik holds back its own
                      CPU raises. OOM raises still apply. In that time, Zoorik also waits for every
                      pod to be Ready before it replaces&nbsp;any.
                    </p>
                  </Blocks>
                ),
              },
              {
                id: "could-reducing-cpu-requests-make-the",
                question: "Can smaller requests make the HPA scale more?",
                answer: (
                  <Blocks>
                    <p>
                      They can. HPA utilization is usage divided by request, so the same load reads
                      higher on a smaller&nbsp;request.
                    </p>
                    <p>
                      So for a CPU-based HPA, Zoorik replays recent load through your HPA’s own
                      settings before it picks the request. A smaller request wins only if its
                      saving beats the cost of unserved load and extra scaling. KEDA ScaledObjects
                      with a CPU trigger get the same&nbsp;replay.
                    </p>
                  </Blocks>
                ),
              },
              {
                id: "does-optimization-ever-modify-hpa-minreplicas",
                question: "Does Zoorik change HPA minReplicas or maxReplicas?",
                answer: (
                  <Blocks>
                    <p>
                      Only on HPAs Zoorik manages: ones it creates for safe Deployments, with{" "}
                      <code>
                        <span className="whole">minReplicas</span>
                      </code>{" "}
                      of 2 or more, and hand-made ones it takes over. On an HPA it takes over,
                      Zoorik keeps{" "}
                      <code>
                        <span className="whole">minReplicas</span>
                      </code>
                      , only raises{" "}
                      <code>
                        <span className="whole">maxReplicas</span>
                      </code>
                      , and restores your values when it hands it back. An HPA that Zoorik creates
                      can scale a steady Deployment down to its minimum.
                    </p>
                    <p>
                      There is one exception. While a pod moves to another node, Zoorik may raise
                      the minimum of an HPA from Helm, KEDA or{" "}
                      <code>
                        <span className="whole">kubectl </span>
                        <wbr />
                        <span className="whole">apply</span>
                      </code>{" "}
                      for a moment, and then puts it back. It never does this where Argo CD or Flux
                      own the bounds.
                    </p>
                  </Blocks>
                ),
              },
              {
                id: "what-happens-when-demand-goes-past",
                question: "What if demand goes past maxReplicas?",
                answer: (
                  <Blocks>
                    <p>
                      Your{" "}
                      <code>
                        <span className="whole">maxReplicas</span>
                      </code>{" "}
                      stays. Zoorik never changes min or max on an HPA managed from Git.
                    </p>
                    <p>
                      For a CPU-based HPA, Zoorik’s replay includes your max. When the HPA cannot
                      add pods, each pod gets more CPU instead. Zoorik’s own CPU raises, held back
                      while the HPA scales, resume once it reaches its max. Each raise stays within
                      your LimitRange and&nbsp;ResourceQuota.
                    </p>
                  </Blocks>
                ),
              },
            ]}
          />
        </Section>
        <Section id="nodes-and-spare-capacity" title="Nodes and spare capacity">
          <p>
            Node optimization starts at connect, if it is on in the Connect dialog. You can switch
            it off in&nbsp;Settings.
          </p>
          <Questions
            items={[
              {
                id: "if-workload-optimization-reduces-requests-how",
                question: "How soon are spare nodes removed?",
                answer: (
                  <Blocks>
                    <p>
                      Within minutes of running pods taking the smaller requests. Zoorik drains one
                      node at a time, never in&nbsp;bulk.
                    </p>
                    <p>
                      It removes an empty node after the time in “Wait before removing or replacing
                      a node”, 5&nbsp;minutes by&nbsp;default.
                    </p>
                  </Blocks>
                ),
              },
              {
                id: "how-do-you-make-sure-node",
                question: "How does Zoorik avoid scheduling failures?",
                answer: (
                  <Blocks>
                    <p>
                      Before draining a node, Zoorik simulates the scheduler on the live cluster.
                      Every pod must fit elsewhere, with its affinity, taints, spread, ports and
                      zones. A pod or node marked <span className="whole">do-not-disrupt</span>{" "}
                      stays. Where a PodDisruptionBudget allows no disruption, Zoorik starts a new
                      copy first.
                    </p>
                    <p>Room for future growth is your autoscaler’s&nbsp;job.</p>
                  </Blocks>
                ),
              },
              {
                id: "how-much-spare-capacity-is-kept",
                question: "How much spare capacity does Zoorik keep?",
                answer: (
                  <Blocks>
                    <p>
                      No idle spare nodes. The headroom sits inside each pod’s request, and your
                      autoscaler adds nodes for sudden&nbsp;growth.
                    </p>
                    <p>
                      To keep warm spare capacity, run a low-priority placeholder deployment on the
                      readonly policy, so Zoorik does not make it smaller. How to set one up:{" "}
                      <a href="/learn/cluster-autoscaler-overprovisioning">
                        Cluster Autoscaler overprovisioning
                      </a>
                      .
                    </p>
                  </Blocks>
                ),
              },
              {
                id: "during-cluster-upgrades-is-optimization-paused",
                question: "Does Zoorik pause during cluster upgrades?",
                answer: (
                  <Blocks>
                    <p>
                      No, it works around the upgrade. It skips cordoned, NotReady or deleting
                      nodes, and never drains a node someone else&nbsp;cordoned.
                    </p>
                    <p>We recommend pausing Node optimization for the upgrade&nbsp;window.</p>
                  </Blocks>
                ),
              },
            ]}
          />
        </Section>
        <Section id="autoscalers-and-traffic-surges" title="Autoscalers and surges">
          <Questions
            items={[
              {
                id: "how-does-coral-interact-with-cluster",
                question: "How does Zoorik work with Karpenter or the Cluster Autoscaler?",
                answer: (
                  <Blocks>
                    <p>
                      Karpenter on EKS and node auto provisioning (NAP) on AKS launch the machines.
                      Zoorik chooses which ones are cheaper and still fit, and which spare
                      ones&nbsp;go.
                    </p>
                    <p>
                      If your cluster runs the Cluster Autoscaler, connect turns it off and sets up
                      NAP or Karpenter instead. With Node optimization off, connect leaves it as
                      it&nbsp;is.
                    </p>
                  </Blocks>
                ),
              },
              {
                id: "after-node-and-workload-optimization-move",
                question: "How do we get bigger machines back in a surge?",
                answer: (
                  <Blocks>
                    <p>
                      Your node autoscaler adds them. In a surge, the HPA adds pods, pending pods
                      trigger Karpenter or NAP, and it can pick bigger machines. Zoorik does not
                      hold it&nbsp;back.
                    </p>
                    <p>
                      If your cluster runs neither, connect sets up NAP on AKS or Karpenter on EKS.
                      NAP does not work with kubenet networking. On such a cluster without another
                      autoscaler, nothing adds nodes until you set one&nbsp;up.
                    </p>
                  </Blocks>
                ),
              },
            ]}
          />
        </Section>
        <Section id="keep-apps-secure" title="Security">
          <Questions
            items={[
              {
                id: "does-zoorik-block-deployments",
                question: "Does Zoorik ever block a deployment?",
                answer: (
                  <Blocks>
                    <p>
                      No. Zoorik finds risks in what already runs, and fixes them there. Your
                      deployments always go&nbsp;through.
                    </p>
                  </Blocks>
                ),
              },
              {
                id: "does-patching-change-my-code",
                question: "Does patching change my code?",
                answer: (
                  <Blocks>
                    <p>
                      No. Zoorik fixes operating system flaws in the images, third-party images too,
                      without a rebuild. The fixed images are saved in your own registry: Azure
                      Container Registry or Amazon&nbsp;ECR.
                    </p>
                  </Blocks>
                ),
              },
              {
                id: "what-happens-when-an-app-is-attacked",
                question: "What happens when an app is attacked?",
                answer: (
                  <Blocks>
                    <p>
                      Zoorik blocks attacks before they run and catches them live. It starts a clean
                      copy, cuts the attacked one off, and keeps the evidence in your own storage.
                      High risks reach you by&nbsp;email.
                    </p>
                  </Blocks>
                ),
              },
            ]}
          />
        </Section>
        <Section id="getting-started" title="Getting started">
          <Questions
            items={[
              {
                id: "can-optimization-be-restricted-to-one",
                question: "Can I start with one namespace or app?",
                answer: (
                  <Blocks>
                    <p>
                      Yes. Create a policy with automation on, and assign it to a namespace or by
                      labels. Everything else stays recommendation-only. That policy can also create
                      HPAs. Set its Optimization type to “Vertical” to size pods&nbsp;only.
                    </p>
                    <p>
                      Node optimization works for the whole cluster, not for one namespace. Leave it
                      off in the Connect dialog until you want&nbsp;it.
                    </p>
                  </Blocks>
                ),
              },
            ]}
          />
        </Section>
      </Doc>
      <HelpLine />
    </Shell>
  );
}
