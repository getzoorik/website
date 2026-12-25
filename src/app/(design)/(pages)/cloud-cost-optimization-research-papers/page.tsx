import type { Metadata } from "next";

import { PageScript } from "@/design/behaviour/page-script";
import { Close, Rows, Side, Top } from "@/design/kit";
import { pageMetadata } from "@/design/metadata";
import { Shell } from "@/design/shell";

const path = "/cloud-cost-optimization-research-papers";

export const metadata: Metadata = pageMetadata(path);

export default function ResearchPapersPage(): React.JSX.Element {
  return (
    <Shell path={path} script={<PageScript />}>
      <Top
        title="Cloud cost research papers"
        line="By other researchers, each linked to its publisher and summed up in our own words."
        kind="read"
      />
      <Side
        id="cluster-scheduling-bin-packing"
        title="Scheduling and autoscaling"
        line="How clusters place work on machines, pack it tightly and scale with demand."
      >
        <Rows
          items={[
            {
              title: "Kubernetes Scheduling: Taxonomy, Ongoing Issues and Challenges",
              text: (
                <>
                  Maps the research on the Kubernetes scheduler, and what is still open.
                  <br />
                  Carmen Carrión, ACM Computing Surveys
                </>
              ),
              href: "https://doi.org/10.1145/3539606",
              left: "2023",
            },
            {
              title: "Protean: VM Allocation Service at Scale",
              text: (
                <>
                  How Microsoft Azure picks a server for each new VM in very large zones.
                  <br />
                  Ori&nbsp;Hadary&nbsp;et&nbsp;al., USENIX OSDI
                </>
              ),
              href: "https://www.usenix.org/conference/osdi20/presentation/hadary",
              left: "2020",
            },
            {
              title: "Horizontal Pod Autoscaling in Kubernetes for Elastic Container Orchestration",
              text: (
                <>
                  How the autoscaler behaves with resource metrics and with custom metrics.
                  <br />
                  Thanh-Tung&nbsp;Nguyen&nbsp;et&nbsp;al., Sensors
                </>
              ),
              href: "https://doi.org/10.3390/s20164621",
              left: "2020",
            },
            {
              title: "Borg, Omega, and Kubernetes",
              text: (
                <>
                  Google’s lessons from more than ten years of running containers. It explains why
                  Kubernetes works as it does.
                  <br />
                  Brendan&nbsp;Burns&nbsp;et&nbsp;al., ACM Queue
                </>
              ),
              href: "https://doi.org/10.1145/2898442.2898444",
              left: "2016",
            },
            {
              title: "Large-scale cluster management at Google with Borg",
              text: (
                <>
                  How Google packs a huge mix of jobs onto shared machines.
                  <br />
                  Abhishek&nbsp;Verma&nbsp;et&nbsp;al., ACM EuroSys
                </>
              ),
              href: "https://doi.org/10.1145/2741948.2741964",
              left: "2015",
            },
            {
              title: "Multi-resource packing for cluster schedulers",
              text: (
                <>
                  Packs tasks by CPU, memory, disk and network, so jobs finish faster.
                  <br />
                  Robert&nbsp;Grandl&nbsp;et&nbsp;al., ACM SIGCOMM
                </>
              ),
              href: "https://doi.org/10.1145/2619239.2626334",
              left: "2014",
            },
          ]}
        />
      </Side>
      <Side
        id="resource-prediction-and-sizing"
        title="Prediction and sizing"
        line="How much CPU and memory a workload needs, and how to predict it."
      >
        <Rows
          items={[
            {
              title:
                "Take it to the limit: peak prediction-driven resource overcommitment in datacenters",
              text: (
                <>
                  How far a machine can be overbooked safely. In Google’s data centers it gave 10 to
                  16% more usable CPU.
                  <br />
                  Noman&nbsp;Bashir&nbsp;et&nbsp;al., ACM EuroSys
                </>
              ),
              href: "https://doi.org/10.1145/3447786.3456259",
              left: "2021",
            },
            {
              title: "Autopilot: workload autoscaling at Google",
              text: (
                <>
                  Sets CPU and memory limits from past use. Its jobs kept 23% unused headroom,
                  against 46% for jobs tuned by hand.
                  <br />
                  Krzysztof&nbsp;Rzadca&nbsp;et&nbsp;al., ACM EuroSys
                </>
              ),
              href: "https://doi.org/10.1145/3342195.3387524",
              left: "2020",
            },
            {
              title: "Borg: the next generation",
              text: (
                <>
                  Compares eight Borg clusters in 2019 with 2011. The 2019 trace is public.
                  <br />
                  Muhammad&nbsp;Tirmazi&nbsp;et&nbsp;al., ACM EuroSys
                </>
              ),
              href: "https://doi.org/10.1145/3342195.3387517",
              left: "2020",
            },
            {
              title:
                "Resource Central: Understanding and Predicting Workloads for Improved Resource Management in Large Cloud Platforms",
              text: (
                <>
                  On Azure, a VM’s past predicts its future, so servers safely take more VMs.
                  <br />
                  Eli&nbsp;Cortez&nbsp;et&nbsp;al., ACM SOSP
                </>
              ),
              href: "https://doi.org/10.1145/3132747.3132772",
              left: "2017",
            },
            {
              title:
                "CherryPick: Adaptively Unearthing the Best Cloud Configurations for Big Data Analytics",
              text: (
                <>
                  The wrong VM type and cluster size can make a recurring job cost 2 to 3 times more
                  on average. A few test runs find a better one.
                  <br />
                  Omid&nbsp;Alipourfard&nbsp;et&nbsp;al., USENIX NSDI
                </>
              ),
              href: "https://www.usenix.org/conference/nsdi17/technical-sessions/presentation/alipourfard",
              left: "2017",
            },
            {
              title: "Quasar: resource-efficient and QoS-aware cluster management",
              text: (
                <>
                  You name a performance target, and it picks the resources itself.
                  <br />
                  Christina Delimitrou and Christos Kozyrakis, ACM ASPLOS
                </>
              ),
              href: "https://doi.org/10.1145/2541940.2541941",
              left: "2014",
            },
          ]}
        />
      </Side>
      <Side
        id="cloud-pricing-spot-and"
        title="Pricing and spot capacity"
        line="How cloud prices work, and how to mix spot, reserved and on-demand capacity."
      >
        <Rows
          items={[
            {
              title:
                "Snape: Reliable and Low-Cost Computing with Mixture of Spot and On-Demand VMs",
              text: (
                <>
                  Saved 44% against on-demand VMs alone, with 99.96% availability.
                  <br />
                  Fangkai&nbsp;Yang&nbsp;et&nbsp;al., ACM ASPLOS
                </>
              ),
              href: "https://doi.org/10.1145/3582016.3582028",
              left: "2023",
            },
            {
              title: "Providing SLOs for Resource-Harvesting VMs in Cloud Platforms",
              text: (
                <>
                  Harvest VMs use Azure’s spare capacity. With the paper’s scheduling they matched
                  the computing power of regular VMs and reduced cost by 91%.
                  <br />
                  Pradeep&nbsp;Ambati&nbsp;et&nbsp;al., USENIX OSDI
                </>
              ),
              href: "https://www.usenix.org/conference/osdi20/presentation/ambati",
              left: "2020",
            },
            {
              title: "SpotCheck: designing a derivative IaaS cloud on the spot market",
              text: (
                <>
                  Moves each VM to an on-demand server when its spot server is taken back.
                  <br />
                  Prateek&nbsp;Sharma&nbsp;et&nbsp;al., ACM EuroSys
                </>
              ),
              href: "https://doi.org/10.1145/2741948.2741953",
              left: "2015",
            },
            {
              title: (
                <>
                  <span data-quote="">
                    To Reserve or Not to Reserve: Optimal Online Multi-Instance Acquisition in IaaS
                    Clouds
                  </span>
                </>
              ),
              text: (
                <>
                  When to reserve and when to stay on demand, with no demand forecast.
                  <br />
                  Wei Wang, Baochun Li and Ben Liang, USENIX ICAC
                </>
              ),
              href: "https://www.usenix.org/conference/icac13/technical-sessions/presentation/wang_wei",
              left: "2013",
            },
            {
              title: "Deconstructing Amazon EC2 Spot Instance Pricing",
              text: (
                <>
                  How EC2 set spot prices at the time, read from the public price history.
                  <br />
                  Orna&nbsp;Agmon&nbsp;Ben-Yehuda&nbsp;et&nbsp;al., ACM Transactions on Economics
                  and Computation
                </>
              ),
              href: "https://doi.org/10.1145/2509413.2509416",
              left: "2013",
            },
            {
              title: "A view of cloud computing",
              text: (
                <>
                  The Berkeley paper on the economics of paying only for what you use.
                  <br />
                  Michael&nbsp;Armbrust&nbsp;et&nbsp;al., Communications of the ACM
                </>
              ),
              href: "https://doi.org/10.1145/1721654.1721672",
              left: "2010",
            },
          ]}
        />
      </Side>
      <Side
        id="live-migration-of-vms"
        title="Live migration"
        line="How a running VM or container moves to another machine with only a short pause."
      >
        <Rows
          items={[
            {
              title: "VM Live Migration At Scale",
              text: (
                <>
                  Over a million migrations a month at Google, with a median pause of 50 ms.
                  <br />
                  Adam&nbsp;Ruprecht&nbsp;et&nbsp;al., ACM VEE
                </>
              ),
              href: "https://doi.org/10.1145/3186411.3186415",
              left: "2018",
            },
            {
              title: "Efficient Live Migration of Linux Containers",
              text: (
                <>
                  Sends the checkpoint straight to the new host, so the container pauses less.
                  <br />
                  Radostin&nbsp;Stoyanov and Martin&nbsp;J.&nbsp;Kollingbaum, ISC High Performance
                  Workshops
                </>
              ),
              href: "https://doi.org/10.1007/978-3-030-02465-9_13",
              left: "2018",
            },
            {
              title: "Voyager: Complete Container State Migration",
              text: (
                <>
                  Moves a container with its memory and disk data. It runs again right away.
                  <br />
                  Shripad&nbsp;Nadgowda&nbsp;et&nbsp;al., IEEE ICDCS
                </>
              ),
              href: "https://doi.org/10.1109/icdcs.2017.91",
              left: "2017",
            },
            {
              title: (
                <>
                  <span data-quote="">
                    Optimal online deterministic algorithms and adaptive heuristics for energy and
                    performance efficient dynamic consolidation of virtual machines in Cloud data
                    centers
                  </span>
                </>
              ),
              text: (
                <>
                  Packs VMs onto fewer servers with live migration and puts idle servers to sleep.
                  <br />
                  Anton Beloglazov and Rajkumar Buyya, Concurrency and Computation
                </>
              ),
              href: "https://doi.org/10.1002/cpe.1867",
              left: "2012",
            },
            {
              title: "Post-copy live migration of virtual machines",
              text: (
                <>
                  Moves the CPU state first, then fetches memory as needed, to finish sooner.
                  <br />
                  Michael&nbsp;R.&nbsp;Hines&nbsp;et&nbsp;al., ACM SIGOPS Operating Systems Review
                </>
              ),
              href: "https://doi.org/10.1145/1618525.1618528",
              left: "2009",
            },
            {
              title: "Black-box and Gray-box Strategies for Virtual Machine Migration",
              text: (
                <>
                  Finds overloaded servers and moves VMs off them with live migration.
                  <br />
                  Timothy&nbsp;Wood&nbsp;et&nbsp;al., USENIX NSDI
                </>
              ),
              href: "https://www.usenix.org/conference/nsdi-07/black-box-and-gray-box-strategies-virtual-machine-migration",
              left: "2007",
            },
            {
              title:
                "Live wide-area migration of virtual machines including local persistent state",
              text: (
                <>
                  Moves a running VM across a wide-area network, with its connections open.
                  <br />
                  Robert&nbsp;Bradford&nbsp;et&nbsp;al., ACM VEE
                </>
              ),
              href: "https://doi.org/10.1145/1254810.1254834",
              left: "2007",
            },
            {
              title: "Live Migration of Virtual Machines",
              text: (
                <>
                  Copies most of the memory while the VM runs, so the last pause is very short.
                  <br />
                  Christopher&nbsp;Clark&nbsp;et&nbsp;al., USENIX NSDI
                </>
              ),
              href: "https://www.usenix.org/conference/nsdi-05/live-migration-virtual-machines",
              left: "2005",
            },
          ]}
        />
      </Side>
      <Close />
    </Shell>
  );
}
