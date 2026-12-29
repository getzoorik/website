import type { Metadata } from "next";

import { PageScript } from "@/design/behaviour/page-script";
import {
  Blocks,
  Byline,
  Close,
  Code,
  Doc,
  Figure,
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

import "@/styles/design/pages/kubernetes-requests-vs-limits.css";

const path = "/learn/kubernetes-pod-right-sizing";

export const metadata: Metadata = pageMetadata(path);

export default function KubernetesRequestsVsLimitsPage(): React.JSX.Element {
  return (
    <Shell path={path} script={<PageScript />}>
      <Top
        title="Kubernetes requests vs limits"
        line="The scheduler and the Cluster Autoscaler count requests, not use, so requests decide how many nodes you pay for."
        kind="read"
        nav={
          <Byline
            path={path}
            name="Shreya Shukla"
            href="https://www.linkedin.com/in/shreya-shukla-74737b178/"
            role="backend engineer at Zoorik"
          />
        }
      />
      <Doc>
        <Section id="short-answer" title="Short answer">
          <p>
            A <a href="/learn/glossary/kubernetes-resource-requests">request</a> is what the
            scheduler reserves for a container. A{" "}
            <a href="/learn/glossary/kubernetes-resource-limits">limit</a> is the ceiling the kernel
            enforces. Set requests from real use: CPU at a high percentile and memory at the peak,
            both plus headroom. Don’t reduce limits until you know why they were set.
          </p>
        </Section>
        <Section id="kubernetes-requests-vs-limits-what-each-one" title="Requests vs limits">
          <p>
            Requests and limits do different jobs, and CPU and memory behave differently once a
            container goes past&nbsp;them:
          </p>
          <Table
            head={["Setting", "What Kubernetes uses it for", "When the container goes above it"]}
            rows={[
              [
                "CPU request",
                "Scheduling, and a weight when containers compete for CPU.",
                "It can use idle CPU on the node.",
              ],
              [
                "CPU limit",
                "A hard ceiling the kernel enforces.",
                "It is throttled. Runtimes don’t kill containers for CPU use.",
              ],
              [
                "Memory request",
                rich(
                  <>
                    Scheduling. On cgroup v2 nodes, the runtime may also use it as a hint to set{" "}
                    <code>memory.min</code> and <code>memory.low</code>.
                  </>,
                ),
                "Allowed while the node has memory free. If the node runs short, the pod is likely to be evicted.",
              ],
              [
                "Memory limit",
                "A memory ceiling the kernel enforces.",
                "The kernel may kill the container (an OOM kill) once it detects memory pressure.",
              ],
            ]}
          />
          <p>
            Only the request decides where a pod can run. Going past a CPU request costs nothing
            while the node has idle CPU. Memory limits are “enforced reactively”, in the
            documentation’s words: a container may pass its limit for a while, then be&nbsp;killed.
          </p>
          <p>
            Write CPU below one core in millicpu: 100m is 0.1 CPU, and 1m is the finest Kubernetes
            accepts. Write memory with binary suffixes such as Mi and Gi. Case matters: a memory
            request of 400m is 0.4 bytes, and 400Mi is 400&nbsp;mebibytes.
          </p>
          <p>
            If a container sets a limit but no request, and nothing applies a default at admission,
            Kubernetes copies the limit into the&nbsp;request.
          </p>
        </Section>
        <Section id="why-requests-not-use-set-what-you" title="Why requests drive cost">
          <p>
            Picture a Deployment of 20 replicas, each requesting 1 CPU and using 150m (0.15 CPU).
            Together they use 3 CPU but reserve 20 CPU of node capacity, and you pay for the nodes
            that provide&nbsp;it.
          </p>
          <p>
            The scheduler places a pod on a node only while the requests there stay below the node’s
            capacity. It refuses the pod even when real use on that node is very&nbsp;low.
          </p>
          <p>
            The Cluster Autoscaler counts requests too. It{" "}
            <a href="/learn/cluster-autoscaler-not-scaling-down">considers a node for removal</a>{" "}
            only when its pods’ CPU and memory requests each sum to under 50% of{" "}
            <a href="/learn/kubernetes-allocatable-vs-capacity">allocatable capacity</a>. That 50%
            is the default <code>--scale-down-utilization-threshold</code>.
          </p>
          <p>
            When requests sit far above use across a cluster, that is{" "}
            <a href="/learn/kubernetes-overprovisioning">Kubernetes overprovisioning</a>. Sizing
            pods to real use brings it back down.
          </p>
          <h3>A worked example</h3>
          <p>
            Say 150m is each replica’s 7-day 95th percentile (P95), and the Deployment has no
            Horizontal Pod Autoscaler (HPA). The first step below, P95 plus 10%, gives 150m × 1.1 =
            165m. The 20 replicas then request 3.3 CPU instead of 20. The 16.7 CPU this frees
            reduces cost once it lets a node&nbsp;go.
          </p>
          <Figure caption="Illustration: 20 replicas, each using 150m, with the request set at P95 plus 10%.">
            <p className="learn-key">
              <span>
                <i style={vars({ "--k": "#0375DA" })} />
                Used
              </span>
              <span>
                <i style={vars({ "--k": "#FFC4AD" })} />
                Requested, not used
              </span>
            </p>
            <svg
              className="learn-fig"
              style={vars({ "--h": "210px" })}
              role="img"
              aria-label="One Deployment of 20 replicas on a scale of 20 CPU. Today it requests 20 CPU, 20 times 1 CPU, and uses 3 CPU, 20 times 150m. With the request at P95 plus 10%, it requests 3.3 CPU, 20 times 165m, still uses 3 CPU, and 16.7 CPU are free for other pods."
            >
              <text className="t" y="14">
                20 CPU requested today
              </text>
              <text y="37">20 × 1 CPU, and 20 × 150m used</text>
              <rect x="0%" y="56" width="100%" height="32" rx="3" fill="#FFC4AD" />
              <rect x="0%" y="56" width="15%" height="32" rx="3" fill="#0375DA" />
              <rect x="7.5%" y="56" width="7.5%" height="32" fill="#0375DA" />
              <text className="t" y="136">
                3.3 CPU requested at P95 plus 10%
              </text>
              <text y="159">20 × 165m, and 20 × 150m used</text>
              <rect x="0%" y="178" width="16.5%" height="32" rx="3" fill="#FFC4AD" />
              <rect x="0%" y="178" width="15%" height="32" rx="3" fill="#0375DA" />
              <rect x="7.5%" y="178" width="7.5%" height="32" fill="#0375DA" />
              <svg x="16.5%" y="178" width="83.5%" height="32" overflow="visible">
                <line x1="10" x2="100%" y1="16" y2="16" stroke="#EE4B20" strokeWidth="2" />
                <line x1="100%" x2="100%" y1="9" y2="23" stroke="#EE4B20" strokeWidth="2" />
                <line x1="10" x2="10" y1="9" y2="23" stroke="#EE4B20" strokeWidth="2" />
                <rect
                  x="50%"
                  y="0"
                  width="116"
                  height="32"
                  fill="#fff"
                  transform="translate(-58 0)"
                />
                <text className="on" x="50%" y="21" textAnchor="middle">
                  16.7 CPU free
                </text>
              </svg>
            </svg>
          </Figure>
        </Section>
        <Section id="how-to-read-real-cpu-and-memory" title="Read real use">
          <p>
            <code>kubectl top pod</code> shows only the current reading, which Metrics Server serves
            to the <a href="/learn/glossary/horizontal-pod-autoscaler">HPA</a> and the{" "}
            <a href="/learn/glossary/vertical-pod-autoscaler">Vertical Pod Autoscaler (VPA)</a>.
            Sizing needs history that includes last Monday’s peak. Get it from a monitoring system
            such as Prometheus, scraping cAdvisor, the container-metrics daemon built into the
            kubelet.
          </p>
          <p>
            Two series carry what you need. The rate of{" "}
            <code>container_cpu_usage_seconds_total</code> is cores in use.{" "}
            <code>container_memory_working_set_bytes</code> is the working set: an estimate of the
            memory in use that can’t be freed under pressure.
          </p>
          <p>
            On Azure Kubernetes Service (AKS), Azure Monitor’s Prometheus metrics scrape cAdvisor by
            default and keep both series, plus the throttling counters used&nbsp;below.
          </p>
          <p>
            These queries return the highest CPU percentile and the memory peak across one
            Deployment’s&nbsp;pods:
          </p>
          <Code
            name="Prometheus"
            text={
              'max(\n  quantile_over_time(0.95,\n    rate(container_cpu_usage_seconds_total{\n      namespace="<namespace>",\n      pod=~"<deployment>-[a-z0-9]+-[a-z0-9]{5}",\n      container="<container>"\n    }[5m])[7d:5m]\n  )\n)\n\nmax(\n  max_over_time(container_memory_working_set_bytes{\n    namespace="<namespace>",\n    pod=~"<deployment>-[a-z0-9]+-[a-z0-9]{5}",\n    container="<container>"\n  }[7d])\n)'
            }
          />
          <p>
            Match the window to the workload’s cycle: a week or more for a service that’s busy on
            weekdays, several runs for a batch job. A startup burst lifts a CPU percentile with
            every restart, so look at it&nbsp;separately.
          </p>
          <p>
            The VPA can make these recommendations too. <a href="/learn/vpa-vs-hpa">HPA vs VPA</a>{" "}
            covers running it beside an HPA.
          </p>
        </Section>
        <Section id="kubernetes-pod-right-sizing-step-by-step" title="Size your pods, step by step">
          <Steps
            items={[
              {
                title: "Set the CPU request",
                text: "Take a high percentile plus headroom, such as the 7-day P95 plus 10%. A CPU request below the peak can’t get a container killed: it borrows idle CPU at busy moments.",
              },
              {
                title: "Set the memory request",
                text: "Take the peak of a window that includes the busiest day, plus headroom. A pod whose container uses more than its memory request is likely to be evicted when the node runs short of memory.",
              },
              {
                title: "Don’t reduce limits on the first pass",
                text: "If a memory peak already sits close to the memory limit, raise the limit first: that container is one spike from an OOM kill.",
              },
              {
                title: "Check what caps requests in the namespace",
                text: (
                  <>
                    Compare the new request and the unchanged limit with its{" "}
                    <a href="/learn/limitrange-vs-resourcequota">LimitRange and ResourceQuota</a>.
                  </>
                ),
              },
              {
                title: "Check the HPA, if the workload has one",
                text: "It measures CPU use as a share of the request, so the same load reads higher against a smaller request. If any container in the pod has no CPU request, the HPA can’t act on CPU.",
              },
              {
                title: "Apply through the Pod template",
                text: (
                  <Blocks>
                    <p>
                      Change it in your manifest or Git, and let the controller replace the pods. Or
                      use <a href="/learn/in-place-pod-resize">in-place resize</a>, stable since
                      Kubernetes 1.35, through the pod’s <code>/resize</code> subresource. For the
                      worked example, <code>resources</code> becomes:
                    </p>
                    <Code
                      name="Pod template"
                      text={
                        "resources:\n  requests:\n    cpu: 165m\n    memory: <peak plus headroom>\n  limits:\n    cpu: <unchanged>\n    memory: <unchanged>"
                      }
                    />
                  </Blocks>
                ),
              },
            ]}
          />
          <h3>A smaller request can add a pod</h3>
          <p>
            Four replicas using 300m each read 40% of a 750m request, but 60% of a 500m one. At a
            50% target, the HPA then asks for 5 replicas. At a 75% target, it keeps&nbsp;four.
          </p>
          <Figure caption="Each bar is one pod and each square a replica, at the moment the HPA decides.">
            <p className="learn-key">
              <span>
                <i style={vars({ "--k": "#0375DA" })} />
                Used, 300m
              </span>
              <span>
                <i style={vars({ "--k": "#FFC4AD" })} />
                Requested, not used
              </span>
              <span>
                <i className="is-mark" />
                50% target
              </span>
            </p>
            <svg
              className="learn-fig"
              style={vars({ "--h": "216px" })}
              role="img"
              aria-label="One pod that uses 300m of CPU. With a request of 750m it reads 40%, under the 50% target, and the HPA keeps 4 pods. With a request of 500m the same use reads 60%, over the target, and the HPA asks for 5 pods."
            >
              <text className="t" y="14">
                Request 750m
              </text>
              <text y="37">It reads 40%, under the target</text>
              <svg x="100%" y="14" overflow="visible">
                <text x="-76" y="0" textAnchor="end">
                  4 pods
                </text>
                <rect x="-63" y="-11" width="12" height="12" rx="2" fill="#0375DA" />
                <rect x="-46" y="-11" width="12" height="12" rx="2" fill="#0375DA" />
                <rect x="-29" y="-11" width="12" height="12" rx="2" fill="#0375DA" />
                <rect x="-12" y="-11" width="12" height="12" rx="2" fill="#0375DA" />
              </svg>
              <rect x="0%" y="56" width="100%" height="32" rx="3" fill="#FFC4AD" />
              <rect x="0%" y="56" width="40%" height="32" rx="3" fill="#0375DA" />
              <rect x="20.0%" y="56" width="20.0%" height="32" fill="#0375DA" />
              <line
                x1="50%"
                x2="50%"
                y1="50"
                y2="94"
                stroke="#0B0E24"
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />
              <text className="t" y="136">
                Request 500m
              </text>
              <text y="159">It reads 60%, over the target</text>
              <svg x="100%" y="136" overflow="visible">
                <text x="-93" y="0" textAnchor="end">
                  5 pods
                </text>
                <rect x="-80" y="-11" width="12" height="12" rx="2" fill="#0375DA" />
                <rect x="-63" y="-11" width="12" height="12" rx="2" fill="#0375DA" />
                <rect x="-46" y="-11" width="12" height="12" rx="2" fill="#0375DA" />
                <rect x="-29" y="-11" width="12" height="12" rx="2" fill="#0375DA" />
                <rect x="-12" y="-11" width="12" height="12" rx="2" fill="#EE4B20" />
              </svg>
              <rect x="0%" y="178" width="66.667%" height="32" rx="3" fill="#FFC4AD" />
              <rect x="0%" y="178" width="40%" height="32" rx="3" fill="#0375DA" />
              <rect x="20.0%" y="178" width="20.0%" height="32" fill="#0375DA" />
              <line
                x1="33.333%"
                x2="33.333%"
                y1="172"
                y2="216"
                stroke="#0B0E24"
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />
            </svg>
          </Figure>
        </Section>
        <Section id="cpu-throttling-a-container-can-hit-its" title="CPU throttling">
          <p>
            <a href="/learn/glossary/kubernetes-cpu-throttling">CPU throttling</a> is the Linux
            kernel holding back a container that hits its CPU limit. The kernel enforces the limit
            as a quota of CPU time per period, and the default period is 100 ms.
          </p>
          <p>
            A 500m limit allows 50 ms of CPU time in each 100 ms. Once that quota is spent, the
            container’s threads wait for the next&nbsp;period.
          </p>
          <p>
            Multi-threaded services hit this first, because every thread draws on the same quota.
            Four busy threads on four cores spend the whole 50 ms quota in 12.5 ms of wall-clock
            time, then wait 87.5&nbsp;ms.
          </p>
          <Figure caption="Illustration: one busy 100 ms period for a container with a 500m CPU limit and four threads on four cores. Each bar is one thread.">
            <p className="learn-key">
              <span>
                <i style={vars({ "--k": "#0375DA" })} />
                Runs
              </span>
              <span>
                <i style={vars({ "--k": "#FFC4AD" })} />
                Waits
              </span>
            </p>
            <svg
              className="learn-fig"
              style={vars({ "--h": "196px" })}
              role="img"
              aria-label="One period of 100 ms for a container with a CPU limit of 500m, which is 50 ms of CPU time. Four threads run from 0 to 12.5 ms and spend the whole quota, then all four wait 87.5 ms, until the next period starts at 100 ms."
            >
              <text className="t" y="14">
                50 ms of quota, spent in 12.5 ms
              </text>
              <text y="37">4 threads run, then wait 87.5 ms</text>
              <rect x="0%" y="58" width="100%" height="18" rx="3" fill="#FFC4AD" />
              <rect x="0%" y="58" width="12.5%" height="18" rx="3" fill="#0375DA" />
              <rect x="6.25%" y="58" width="6.25%" height="18" fill="#0375DA" />
              <rect x="0%" y="84" width="100%" height="18" rx="3" fill="#FFC4AD" />
              <rect x="0%" y="84" width="12.5%" height="18" rx="3" fill="#0375DA" />
              <rect x="6.25%" y="84" width="6.25%" height="18" fill="#0375DA" />
              <rect x="0%" y="110" width="100%" height="18" rx="3" fill="#FFC4AD" />
              <rect x="0%" y="110" width="12.5%" height="18" rx="3" fill="#0375DA" />
              <rect x="6.25%" y="110" width="6.25%" height="18" fill="#0375DA" />
              <rect x="0%" y="136" width="100%" height="18" rx="3" fill="#FFC4AD" />
              <rect x="0%" y="136" width="12.5%" height="18" rx="3" fill="#0375DA" />
              <rect x="6.25%" y="136" width="6.25%" height="18" fill="#0375DA" />
              <line x1="12.5%" x2="12.5%" y1="50" y2="166" stroke="#EE4B20" strokeWidth="2" />
              <text y="188">0</text>
              <text className="on" x="12.5%" y="188" textAnchor="middle">
                12.5 ms
              </text>
              <text x="100%" y="188" textAnchor="end">
                100 ms
              </text>
            </svg>
          </Figure>
          <p>
            A 5-minute CPU rate averages those bursts away. If one period in ten is busy like this,
            the rate reads 50m, a tenth of the limit, though every busy period was&nbsp;throttled.
          </p>
          <p>
            The kernel counts elapsed and throttled periods for each container. cAdvisor exposes
            them as <code>container_cpu_cfs_periods_total</code> and{" "}
            <code>container_cpu_cfs_throttled_periods_total</code>. Their ratio is the share of
            periods in which the container hit its limit. Watch it after any change to a CPU limit:
          </p>
          <Code
            name="Prometheus"
            text={
              'rate(container_cpu_cfs_throttled_periods_total{\n  namespace="<namespace>", container="<container>"\n}[5m])\n/\nrate(container_cpu_cfs_periods_total{\n  namespace="<namespace>", container="<container>"\n}[5m])'
            }
          />
          <p>
            When a throttled service is also slow, look at its limit first. A bigger request
            reserves more of a node but leaves the ceiling where it&nbsp;was.
          </p>
          <p>
            A higher CPU limit, or none, lets the container use idle CPU when it bursts, at the cost
            of CPU its neighbours might want. When you size a pod, change requests, and leave CPU
            limits for a separate&nbsp;change.
          </p>
        </Section>
        <Section id="rollback-rules-that-come-before-any-saving" title="Rollback rules">
          <p>Set these before you change anything:</p>
          <ul>
            <li>
              <b>Change one workload at a time.</b> Sizing a whole namespace at once hides which
              workload caused the trouble.
            </li>
            <li>
              <b>Decide what makes you revert</b> before the change: OOMKilled restarts, failing
              probes, slower responses at busy times, or a jump in HPA replicas.
            </li>
            <li>
              <b>Make each change its own commit</b> in Git, so a rollback is a revert and an
              ordinary rollout.
            </li>
          </ul>
          <p>
            Afterwards, <code>{"kubectl describe pod <pod>"}</code> shows an OOM kill as Reason
            OOMKilled, with a rising Restart Count (
            <a href="/learn/oomkilled-exit-code-137">what to do after an OOM kill</a>). Watch a full
            cycle of the workload, a week for most services, before you change it again.
          </p>
        </Section>
        <Section id="how-coral-rebalances-requests-from-observed-use" title="Where Zoorik fits">
          <p>
            <a href="/how-zoorik-works">Zoorik</a> rebalances each container’s CPU and memory
            requests to real use on AKS and Amazon Elastic Kubernetes Service (EKS), on a policy you
            choose, autonomously and without downtime.
          </p>
          <ul>
            <li>
              <b>Sizing.</b> CPU comes from a high percentile of recent use and memory from the
              recent peak, each plus headroom.
            </li>
            <li>
              <b>The HPA keeps scaling.</b> The HPA decides how many pods run, and Zoorik decides
              how big each pod is. For a CPU-based HPA, Zoorik replays past load through that HPA’s
              own settings before it picks the request. A smaller request wins only if its saving
              beats the cost of unserved load and extra scaling.
            </li>
            <li>
              <b>Limits stay or rise.</b> On the built-in policies, Zoorik never reduces the CPU or
              memory limit of a regular (
              <a href="/learn/glossary/kubernetes-qos-class">non-Guaranteed</a>) pod, and never
              leaves a limit below its request. A custom policy can set limits its own way.
            </li>
            <li>
              <b>How a change lands.</b> Zoorik only recommends until you switch on “Automatically
              optimize” for a policy or a workload. Your manifest never changes. Zoorik sets new
              requests as pods start. It resizes running pods in place on 1.33+ nodes, or else
              restarts them one at a time within their{" "}
              <a href="/learn/glossary/pod-disruption-budget">PodDisruptionBudgets</a>.
            </li>
            <li>
              <b>Guardrails.</b> Early reductions come in small steps while data builds up. Every
              change stays within your minimums, LimitRanges and quotas.
            </li>
            <li>
              <b>Going back up.</b> A usage surge or an OOM kill raises the request within minutes.
            </li>
          </ul>
          <p>
            On our own AKS development cluster, Zoorik had rebalanced the requests of 14 apps by 12
            October 2026. The CPU they reserve fell 45%, from 0.78 to 0.43 cores, and memory 16%,
            from 6.4 to 5.4 GiB. <a href="/coral-value-lab">The Value Lab study</a> has the full
            run.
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
                href="https://kubernetes.io/docs/tasks/configure-pod-container/resize-container-resources/"
                target="_blank"
                rel="noopener"
              >
                Resize CPU and Memory Resources assigned to Containers
              </a>
            </li>
            <li>
              Kubernetes:{" "}
              <a
                href="https://kubernetes.io/docs/tasks/debug/debug-cluster/resource-metrics-pipeline/"
                target="_blank"
                rel="noopener"
              >
                Resource metrics pipeline
              </a>
            </li>
            <li>
              Kubernetes:{" "}
              <a
                href="https://kubernetes.io/docs/concepts/workloads/autoscaling/horizontal-pod-autoscale/"
                target="_blank"
                rel="noopener"
              >
                Horizontal Pod Autoscaling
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
              The Linux Kernel documentation:{" "}
              <a
                href="https://docs.kernel.org/scheduler/sched-bwc.html"
                target="_blank"
                rel="noopener"
              >
                CFS Bandwidth Control
              </a>
            </li>
            <li>
              Microsoft Learn:{" "}
              <a
                href="https://learn.microsoft.com/en-us/azure/azure-monitor/containers/prometheus-metrics-scrape-default"
                target="_blank"
                rel="noopener"
              >
                Default Prometheus metrics configuration in Azure Monitor
              </a>
            </li>
            <li>
              Kubernetes perf-tests:{" "}
              <a
                href="https://github.com/kubernetes/perf-tests/tree/master/clusterloader2/testing/load/modules"
                target="_blank"
                rel="noopener"
              >
                clusterloader2/testing/load/modules
              </a>{" "}
              (the ContainerCPU and ContainerMemory queries in measurements.yaml)
            </li>
          </ul>
        </Section>
      </Doc>
      <Side id="next" title="Read next">
        <Rows
          items={[
            {
              title: "Kubernetes cost optimization",
              text: "Rebalance requests to real use, then let spare nodes go.",
              href: "/kubernetes-cost-optimization",
            },
            {
              title: "In-place pod resize",
              text: "Change a running pod’s CPU and memory without recreating it.",
              href: "/learn/in-place-pod-resize",
            },
            {
              title: "How Zoorik sizes your apps",
              text: "In the product guide.",
              href: "/guide#how-sizes-are-worked-out",
            },
          ]}
        />
      </Side>
      <Close />
    </Shell>
  );
}
