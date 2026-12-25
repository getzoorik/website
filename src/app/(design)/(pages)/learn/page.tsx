import type { Metadata } from "next";

import { PageScript } from "@/design/behaviour/page-script";
import { Close, Glass, Rows, Side, Top } from "@/design/kit";
import { pageMetadata } from "@/design/metadata";
import { Shell } from "@/design/shell";

import "@/styles/design/pages/learn.css";

const path = "/learn";

export const metadata: Metadata = pageMetadata(path);

export default function LearnPage(): React.JSX.Element {
  return (
    <Shell path={path} script={<PageScript />}>
      <Top
        title="Learn"
        line="Kubernetes and cloud cost guides, each sourced from the official docs."
      >
        <h2 className="sr">Start here</h2>
        <Glass
          items={[
            {
              picture: "falling",
              title: "Kubernetes cost optimization",
              text: "Smaller requests free room, but the cost goes down only when a machine is removed.",
              href: "/kubernetes-cost-optimization",
            },
            {
              picture: "rings",
              title: "Kubernetes requests vs limits",
              text: "Requests, not use, decide how many machines you pay for.",
              href: "/learn/kubernetes-pod-right-sizing",
            },
            {
              picture: "crossing",
              title: "Karpenter vs Cluster Autoscaler",
              text: "How each one adds and removes machines, and which to run on AWS or Azure.",
              href: "/learn/karpenter-vs-cluster-autoscaler",
            },
          ]}
        />
      </Top>
      <Side id="cost" title="Cost">
        <Rows
          items={[
            {
              title: "Cloud cost optimization",
              text: "By Udit Sharma, 21 October",
              href: "/cloud-cost-optimization",
            },
            {
              title: "Kubernetes cost estimation",
              text: "By Shubhankar Sharma, 21 October",
              href: "/learn/kubernetes-cost-estimation",
            },
            {
              title: "AKS cost analysis",
              text: "By Anuragee, 1 November",
              href: "/learn/aks-cost-analysis",
            },
            {
              title: "AKS vs EKS cost",
              text: "By Anuragee, 1 November",
              href: "/learn/aks-vs-eks-cost",
            },
            {
              title: "AWS NAT gateway pricing",
              text: "2 November",
              href: "/learn/aws-nat-gateway-pricing",
            },
          ]}
        />
      </Side>
      <Side id="requests" title="Requests and sizing">
        <Rows
          items={[
            {
              title: "Kubernetes overprovisioning",
              text: "By Swapnil Srivastav, 1 November",
              href: "/learn/kubernetes-overprovisioning",
            },
            {
              title: "Kubernetes allocatable vs capacity",
              text: "By Sonia, 24 October",
              href: "/learn/kubernetes-allocatable-vs-capacity",
            },
            {
              title: "LimitRange vs ResourceQuota",
              text: "By Saumya Shukla, 25 October",
              href: "/learn/limitrange-vs-resourcequota",
            },
            {
              title: "In-place pod resize",
              text: "By Aditya Keshari, 1 November",
              href: "/learn/in-place-pod-resize",
            },
          ]}
        />
      </Side>
      <Side id="apps" title="Autoscaling apps">
        <Rows
          items={[
            {
              title: "Kubernetes autoscaling",
              text: "By Saurav, 22 October",
              href: "/learn/kubernetes-autoscaling",
            },
            { title: "VPA vs HPA", text: "By Sonia, 22 October", href: "/learn/vpa-vs-hpa" },
            {
              title: "What is KEDA?",
              text: "By Sushant Phulsundar, 1 November",
              href: "/learn/what-is-keda",
            },
            {
              title: "KEDA vs HPA vs VPA",
              text: "By Shreya Shukla, 1 November",
              href: "/learn/keda-vs-hpa-vs-vpa",
            },
            {
              title: "KEDA vs Karpenter",
              text: "By Aditya Keshari, 24 October",
              href: "/learn/keda-vs-karpenter",
            },
          ]}
        />
      </Side>
      <Side id="nodes" title="Autoscaling machines">
        <Rows
          items={[
            {
              title: "What is Karpenter?",
              text: "By Swati Bhatia, 1 November",
              href: "/learn/what-is-karpenter",
            },
            {
              title: "Karpenter consolidation",
              text: "By Swati Bhatia, 1 November",
              href: "/learn/karpenter-consolidation",
            },
            {
              title: "Karpenter cost optimization",
              text: "By Adil Rana, 1 November",
              href: "/learn/karpenter-cost-optimization",
            },
            {
              title: "AKS node auto provisioning (NAP)",
              text: "By Saurav, 1 November",
              href: "/learn/aks-node-auto-provisioning",
            },
            {
              title: "Cluster Autoscaler not scaling down",
              text: "By Saurav, 21 October",
              href: "/learn/cluster-autoscaler-not-scaling-down",
            },
            {
              title: "Cluster Autoscaler overprovisioning",
              text: "By Somay Chauhan, 1 November",
              href: "/learn/cluster-autoscaler-overprovisioning",
            },
          ]}
        />
      </Side>
      <Side id="machines" title="Choosing machines">
        <Rows
          items={[
            {
              title: "Node size best practices",
              text: "By Saumya Shukla, 1 November",
              href: "/learn/kubernetes-node-size-best-practices",
            },
            {
              title: "Choose AKS VM sizes",
              text: "By Vineet, 1 November",
              href: "/learn/how-to-choose-aks-node-sizes",
            },
            {
              title: "Choose EKS instance types",
              text: "By Swapna Nanda, 1 November",
              href: "/learn/how-to-choose-eks-instance-types",
            },
            {
              title: "Change an AKS node pool VM size",
              text: "By Iqbal, 1 November",
              href: "/learn/change-aks-node-pool-vm-size",
            },
            {
              title: "Change an EKS node group instance type",
              text: "By Rupesh, 21 October",
              href: "/learn/change-eks-node-group-instance-type",
            },
          ]}
        />
      </Side>
      <Side id="placing" title="Placing apps">
        <Rows
          items={[
            {
              title: "Kubernetes bin packing",
              text: "By Rupesh, 1 November",
              href: "/learn/kubernetes-bin-packing",
            },
            {
              title: "Pod affinity vs node affinity",
              text: "By Harsh, 1 November",
              href: "/learn/pod-affinity-vs-node-affinity",
            },
            {
              title: "Topology spread constraints",
              text: "By Harsh, 1 November",
              href: "/learn/topology-spread-constraints",
            },
            {
              title: "Taints and tolerations",
              text: "2 November",
              href: "/learn/kubernetes-taints-and-tolerations",
            },
            {
              title: "Kubernetes descheduler",
              text: "By Iqbal, 1 November",
              href: "/learn/kubernetes-descheduler",
            },
          ]}
        />
      </Side>
      <Side id="up" title="Keeping apps up">
        <Rows
          items={[
            {
              title: "Drain a node without downtime",
              text: "By Ajay Roy, 1 November",
              href: "/learn/kubernetes-drain-node-without-downtime",
            },
            {
              title: "Cordon vs drain",
              text: "By Prashant Soni, 1 November",
              href: "/learn/cordon-vs-drain",
            },
            {
              title: "Pod disruption budget best practices",
              text: "By Sonia, 1 November",
              href: "/learn/pod-disruption-budget-best-practices",
            },
            {
              title: "Safe-to-evict and do-not-disrupt",
              text: "By Sonia, 25 October",
              href: "/learn/safe-to-evict-do-not-disrupt",
            },
            {
              title: "OOMKilled exit code 137",
              text: "By Prashant Soni, 1 November",
              href: "/learn/oomkilled-exit-code-137",
            },
            { title: "Exit code 143", text: "2 November", href: "/learn/exit-code-143" },
          ]}
        />
      </Side>
      <Side id="basics" title="Basics">
        <Rows
          items={[
            {
              title: "What is Kubernetes?",
              text: "2 November",
              href: "/learn/kubernetes-explained-simply",
            },
            {
              title: "Kubernetes architecture",
              text: "2 November",
              href: "/learn/kubernetes-architecture",
            },
            {
              title: "StatefulSet vs Deployment",
              text: "2 November",
              href: "/learn/statefulset-vs-deployment",
            },
            {
              title: "Container vs VM",
              text: "By Vineet, 14 October",
              href: "/learn/poor-architecture-cloud-bill",
            },
          ]}
        />
      </Side>
      <Side id="storage" title="Kubernetes storage">
        <Rows
          items={[
            {
              title: "Kubernetes storage classes on AKS",
              text: "By Adil Rana, 1 November",
              href: "/learn/aks-storage-classes",
            },
            {
              title: "The node was low on resource: ephemeral-storage",
              text: "2 November",
              href: "/learn/kubernetes-ephemeral-storage",
            },
            {
              title: "Kubernetes persistent volumes and PVCs",
              text: "2 November",
              href: "/learn/kubernetes-persistent-volume",
            },
            {
              title: "Expand a PVC in Kubernetes",
              text: "By Shashank Varanasi, 1 November",
              href: "/learn/resize-pvc-kubernetes",
            },
          ]}
        />
      </Side>
      <Side id="azure-disks" title="Azure disks">
        <Rows
          items={[
            {
              title: "Expand an Azure disk without downtime",
              text: "By Vineet, 1 November",
              href: "/learn/azure-disk-expand-without-downtime",
            },
            {
              title: "Azure disk IOPS vs throughput",
              text: "By Ajay Roy, 1 November",
              href: "/learn/azure-disk-iops-vs-throughput",
            },
            {
              title: "Azure LRS vs ZRS for managed disks",
              text: "By Harsh, 1 November",
              href: "/learn/azure-disk-lrs-vs-zrs",
            },
            {
              title: "Azure disk performance tiers",
              text: "By Sheldon Julius, 1 November",
              href: "/learn/azure-disk-performance-tiers",
            },
            {
              title: "Azure disk reservations: are they worth it?",
              text: "By Sheldon Julius, 21 October",
              href: "/learn/azure-disk-reservations",
            },
            {
              title: "Azure snapshot pricing: incremental vs full",
              text: "By Pulkit Gaur, 28 October",
              href: "/learn/azure-disk-snapshot-cost",
            },
            {
              title: "Azure disk types",
              text: "By Sheldon Julius, 1 November",
              href: "/learn/azure-managed-disk-types",
            },
            {
              title: "How to set up an Azure VM disk space alert",
              text: "By Rupeshankar, 1 November",
              href: "/learn/azure-vm-disk-space-alert",
            },
            {
              title: "How to check Azure VM disk usage",
              text: "By Shubhankar Sharma, 23 October",
              href: "/learn/azure-vm-disk-usage",
            },
            {
              title: "How to find unattached disks in Azure",
              text: "By Sonu Kumar, 21 October",
              href: "/learn/find-unattached-disks-azure",
            },
            {
              title: "Premium SSD v2 vs Premium SSD",
              text: "By Sheldon Julius, 1 November",
              href: "/learn/premium-ssd-v2-vs-premium-ssd",
            },
            {
              title: "Azure Premium SSD vs Standard SSD",
              text: "By Udit Sharma, 1 November",
              href: "/learn/premium-ssd-vs-standard-ssd-azure",
            },
            {
              title: "Can you shrink an Azure managed disk?",
              text: "By Vineet, 21 October",
              href: "/learn/shrink-azure-managed-disk",
            },
          ]}
        />
      </Side>
      <Side id="ebs" title="Amazon EBS">
        <Rows
          items={[
            {
              title: "How to check EBS volume usage",
              text: "By Swapnil Srivastav, 23 October",
              href: "/learn/check-ebs-volume-usage",
            },
            {
              title: "How to combine EBS volumes",
              text: "By Sujal Agrawal, 1 November",
              href: "/learn/combine-ebs-volumes",
            },
            {
              title: "AWS Compute Optimizer for EBS",
              text: "By Sonu Kumar, 1 November",
              href: "/learn/compute-optimizer-ebs",
            },
            {
              title: "EBS Elastic Volumes",
              text: "By Vineet, 1 November",
              href: "/learn/ebs-elastic-volumes",
            },
            {
              title: "AWS snapshot pricing",
              text: "By Pulkit Gaur, 1 November",
              href: "/learn/ebs-snapshot-cost",
            },
            {
              title: "Amazon EBS volume types",
              text: "By Rupeshankar, 1 November",
              href: "/learn/ebs-volume-types",
            },
            {
              title: "gp2 vs gp3 on AWS",
              text: "By Rupeshankar, 1 November",
              href: "/learn/gp2-vs-gp3",
            },
            {
              title: "Increase EBS volume size without downtime",
              text: "By Swapna Nanda, 1 November",
              href: "/learn/increase-ebs-volume-size",
            },
            {
              title: "io2 vs gp3: when io2 is worth it",
              text: "By Swapna Nanda, 1 November",
              href: "/learn/io2-vs-gp3",
            },
            {
              title: "How to shrink an EBS volume",
              text: "By Vineet, 1 November",
              href: "/learn/shrink-ebs-volume",
            },
          ]}
        />
      </Side>
      <Side id="filesystems" title="Linux filesystems">
        <Rows
          items={[
            {
              title: "btrfs device remove",
              text: "By Sourabh Singh, 1 November",
              href: "/learn/btrfs-device-remove",
            },
            {
              title: "btrfs on multiple disks: single or RAID 1",
              text: "By Sourabh Singh, 27 October",
              href: "/learn/btrfs-multiple-disks",
            },
            {
              title: "btrfs unallocated vs free space",
              text: "By Sourabh Singh, 28 October",
              href: "/learn/btrfs-unallocated-space",
            },
            {
              title: "btrfs vs ext4 vs XFS: which can shrink?",
              text: "By Sourabh Singh, 1 November",
              href: "/learn/btrfs-vs-lvm",
            },
            {
              title: "Is btrfs stable?",
              text: "By Sourabh Singh, 1 November",
              href: "/learn/is-btrfs-stable",
            },
            {
              title: "Remove a disk from LVM in Linux",
              text: "By Sujal Agrawal, 1 November",
              href: "/learn/remove-disk-from-lvm",
            },
            {
              title: "Shrink ext4 with resize2fs",
              text: "By Ravi Kumar, 1 November",
              href: "/learn/resize2fs-shrink-ext4",
            },
            {
              title: "Can you shrink an XFS filesystem?",
              text: "By Ravi Kumar, 27 October",
              href: "/learn/shrink-xfs-filesystem",
            },
          ]}
        />
      </Side>
      <Side id="more" title="More">
        <Rows
          items={[
            {
              title: "EKS and AKS pricing calculator",
              text: "A node’s monthly list price on AKS or EKS, and how much of it your pods can use.",
              href: "/eks-and-aks-pricing-calculator",
            },
            {
              title: "Cloud cost optimization tools",
              text: "The tools that reduce cloud cost, and how each works.",
              href: "/cloud-cost-optimization-library",
            },
            {
              title: "Glossary",
              text: "Plain definitions of the terms behind cloud cost.",
              href: "/learn/glossary",
            },
            {
              title: "News",
              text: "What we ship, and what changes in Kubernetes, cloud and FinOps.",
              href: "/news",
            },
            {
              title: "Community",
              text: "r/zoorik, plus cloud cost communities for FinOps, Kubernetes, Azure and AWS.",
              href: "/community",
            },
          ]}
        />
      </Side>
      <Close />
    </Shell>
  );
}
