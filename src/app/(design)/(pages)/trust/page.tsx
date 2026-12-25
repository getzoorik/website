import type { Metadata } from "next";

import { PageScript } from "@/design/behaviour/page-script";
import {
  Button,
  Buttons,
  Close,
  Facts,
  More,
  Note,
  Rows,
  Side,
  Steps,
  Table,
  Top,
} from "@/design/kit";
import { pageMetadata } from "@/design/metadata";
import { Shell } from "@/design/shell";

import "@/styles/design/pages/trust.css";

const path = "/trust";

export const metadata: Metadata = pageMetadata(path);

export default function TrustPage(): React.JSX.Element {
  return (
    <Shell path={path} script={<PageScript />}>
      <Top
        title="Trust center"
        line="What security and legal teams need to review Zoorik."
        kind="dark"
        buttons={
          <Buttons>
            <Button href="/security" kind="white">
              Read about security
            </Button>
          </Buttons>
        }
      />
      <Side
        id="security-overview"
        title="Security overview"
        more={<More href="/security#coral-in-your-cluster">What runs in your cluster</More>}
      >
        <Facts
          items={[
            {
              name: "The full overview",
              value: (
                <>
                  Our security overview of 23 October 2026 has more detail than this page, and comes
                  with the pilot paperwork. Today’s permissions are on the{" "}
                  <a href="/security#cloud">Security page</a>. You can also email{" "}
                  <a href="mailto:founders@zoorik.com">founders@zoorik.com</a> for a copy.
                </>
              ),
            },
            {
              name: (
                <>
                  <span id="in-your-cluster">Updates</span>
                </>
              ),
              value: (
                <>
                  The agent updates itself, the webhook and the node daemon to each Zoorik release,
                  using only pinned images from <code>ghcr.io/getzoorik</code>. With Helm, Argo CD
                  or Flux, you upgrade it when you choose.
                </>
              ),
            },
          ]}
        />
      </Side>
      <Side
        id="data"
        title="What leaves your cluster"
        line="Nothing at Zoorik connects into your cluster, so your cluster needs no port open to the internet."
      >
        <Facts
          items={[
            {
              name: "What the agent sends",
              value: (
                <>
                  <a href="/security#coral-data">Usage, an inventory, events and a heartbeat</a>.
                  Events include out-of-memory kills, evictions and spot interruptions. It also
                  sends a record of each node action: the node, the pods moved and the outcome.
                </>
              ),
            },
            {
              name: "What never leaves",
              value: (
                <>
                  Everything the <a href="/security#stays">Security page lists</a>, and also Java
                  options, and annotations other than Zoorik’s own{" "}
                  <code>coral.zoorik.com/configuration</code>.
                </>
              ),
            },
            {
              name: "Read, but not sent",
              value:
                "The agent reads some of this inside your cluster, for example to spot Java workloads, and does not send it. A refusal message from Kubernetes or the cloud can still quote some of it.",
            },
            {
              name: "Personal data",
              value:
                "Most of this data describes machines and software, not people. It can still hold personal data, such as a person’s name in a namespace or a label.",
            },
          ]}
        />
      </Side>
      <Side
        id="access"
        title="Access and permissions"
        more={<More href="/security#coral-permissions">What Zoorik may do</More>}
      >
        <Facts
          items={[
            {
              name: "Workloads and nodes",
              value:
                "Zoorik changes them only as your settings allow. Kubernetes applies your PodDisruptionBudgets to every eviction Zoorik makes. In a rebalance, Zoorik moves a pod whose budget has refused it for 20 minutes.",
            },
            {
              name: "Who connects a cluster",
              value: (
                <>
                  A person with cluster-admin rights runs <code>zoorikctl cluster connect</code>{" "}
                  with their own kubeconfig.
                </>
              ),
            },
            {
              name: "The cloud identity",
              value:
                "To remove machines it has emptied, the agent uses an identity in your own cloud account, which can change machines in one cluster only. With security on, it can also push fixed images to the registry you name and add snapshots to your own storage. Observing needs no cloud permission.",
            },
            {
              name: "Who creates it",
              value: (
                <>
                  You do, with your own <code>az</code> or <code>aws</code> sign-in, when you
                  connect or later, or with our public Terraform modules.
                </>
              ),
            },
            {
              name: "No secret or key",
              value:
                "On AKS it uses workload identity federation with Microsoft Entra ID. On EKS it uses EKS Pod Identity or IRSA, which give temporary credentials.",
            },
            {
              name: "With Terraform",
              value:
                "Our public modules create the same identity as code. Connect then changes none of its rights.",
            },
          ]}
        />
      </Side>
      <Side id="audit" title="Audit trail">
        <Facts
          items={[
            {
              name: "In your cloud",
              value: (
                <>
                  What Zoorik changes on your machines appears under its identity,{" "}
                  <code className="keep">{"zoorik-agent-<cluster>"}</code>, in your Azure Activity
                  Log or AWS CloudTrail. Machines that NAP or Karpenter remove appear under theirs.
                  Image pushes and snapshots are in the logs of your registry and storage, where you
                  have turned them on.
                </>
              ),
            },
            {
              name: "In your cluster",
              value:
                "Every Kubernetes call Zoorik makes comes from Zoorik’s own service accounts. Your cluster’s audit log shows them when audit logging is on.",
            },
            {
              name: "In the console",
              value:
                "The Zoorik console shows each change Zoorik makes and why. Zoorik also records who changed each setting.",
            },
          ]}
        />
      </Side>
      <Side
        id="sign-in"
        title="Sign-in and roles"
        more={<More href="/security#sign-in">How sign-in works</More>}
      >
        <Facts
          items={[
            {
              name: "Three roles",
              value: "Admin, Owner and Reader. A Reader sees everything and changes nothing.",
            },
            {
              name: "Who gets which",
              value:
                "The first person to connect a cluster becomes the Admin. Anyone else who connects a cluster to your organization becomes an Owner. The people you invite join as an Owner or a Reader.",
            },
          ]}
        />
      </Side>
      <Side
        id="storage"
        title="Storage and deletion"
        more={<More href="/security#where-data-is-kept">Where data is kept</More>}
      >
        <Facts
          items={[
            {
              name: "In transit",
              value:
                "Plain HTTP is redirected, and browsers are told to use HTTPS only. Cloudflare checks our servers’ certificate, and Zoorik checks its database server’s certificate.",
            },
            {
              name: "Deletion",
              value: (
                <>
                  Zoorik has no self-service tool to delete or export cluster data. We delete it by
                  hand. The <a href="#key-terms">key terms</a> say when.
                </>
              ),
            },
            {
              name: "When you disconnect a cluster",
              value: (
                <>
                  Disconnecting tells Zoorik that the cluster has left, and we delete its data
                  within 30 days. To have it deleted sooner, email{" "}
                  <a href="mailto:founders@zoorik.com">founders@zoorik.com</a>.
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
                  <a href="mailto:founders@zoorik.com">founders@zoorik.com</a>, the address in our{" "}
                  <a href="/.well-known/security.txt">security.txt</a> file.
                </>
              ),
            },
            {
              name: "Tests",
              value: (
                <>
                  Please do not test Zoorik’s systems without our written permission (
                  <a href="/terms#proper-use">Terms of use, section&nbsp;6</a>).
                </>
              ),
            },
            {
              name: "A personal data breach",
              value: (
                <>
                  We tell your contacts <a href="#key-terms">within 24 hours</a> of becoming aware
                  of it. We also tell the authorities the law requires us to tell.
                </>
              ),
            },
          ]}
        />
      </Side>
      <Side id="stop" title="To stop Zoorik">
        <Steps
          items={[
            {
              title: "Switch it off",
              text: "In the Zoorik console, switch off Automatically optimize and Node optimization. Security has its own switches.",
            },
            {
              title: "Take the access away",
              text: "Remove the cloud role assignment or policy. Node removal stops once your cloud applies the change.",
            },
            {
              title: "Disconnect",
              text: (
                <>
                  Run <code>zoorikctl cluster disconnect</code>. It removes Zoorik from your cluster
                  and puts your node pools back as connect found them.
                </>
              ),
            },
          ]}
        />
      </Side>
      <Side
        id="dpa"
        title="Data processing agreement"
        line={
          <>
            Version 1.0, 23 October 2026.
            <br />7 pages, 0.1 MB.
          </>
        }
        more={<More href="/docs/coral-data-processing-agreement-v1.0.pdf">Download the PDF</More>}
      >
        <Facts
          items={[
            { name: "What it covers", value: "The cluster data the Zoorik agent sends us." },
            {
              name: "What it is",
              value:
                "The contract between a Data Fiduciary and its Data Processor that section 8(2) of India’s Digital Personal Data Protection Act, 2023 requires. You are the Data Fiduciary for any personal data in it. Zoorik processes that data for you, as your Data Processor.",
            },
            { name: "Who it is for", value: "Organisations that run a pilot with us." },
            {
              name: "How you agree to it",
              value:
                "You do not sign it on its own. It becomes part of your pilot when you sign the Pilot Schedule that names it, beside the Zoorik Pilot Terms.",
            },
            {
              name: "One text for every client",
              value:
                "A change for one client counts only if its Pilot Schedule states it. We never change a version once a Pilot Schedule names it.",
            },
            {
              name: "How to get it",
              value: (
                <>
                  It comes with your pilot paperwork. You can also download the PDF, or email{" "}
                  <a href="mailto:founders@zoorik.com">founders@zoorik.com</a> for a copy.
                </>
              ),
            },
          ]}
        />
      </Side>
      <Side id="key-terms" title="Key terms">
        <Facts
          items={[
            {
              name: "Your instructions",
              value:
                "We process cluster data only on your instructions, and only to provide Zoorik. We do not sell it or use it for advertising.",
            },
            {
              name: "Breach notice",
              value:
                "We tell your contacts about a personal data breach within 24 hours of becoming aware of it. We send updates as we learn more.",
            },
            {
              name: "Sub-processors",
              value: (
                <>
                  You approve the three <a href="#sub-processors">listed below</a>. We email you at
                  least 30 days before we add or replace one. The email names the company, what it
                  will do and where. You may object within those 30 days. If we cannot resolve it,
                  you may stop the pilot.
                </>
              ),
            },
            {
              name: "Where data is kept",
              value:
                "We store and back up cluster data only in Azure’s Central India region. Cloudflare’s network may route it outside India in transit. We make no other transfer outside India without telling you first.",
            },
            {
              name: "Questions and audits",
              value:
                "Once a year, on written request, we answer your reasonable security questionnaire. A regulator with authority over you, such as the Reserve Bank of India, may require records about the processing. If it does, we give it and you access to them, on reasonable notice. We cannot extend this to Azure or Cloudflare beyond their own terms.",
            },
            {
              name: "Deletion",
              value:
                "We delete cluster data within 30 days after the pilot ends, you disconnect Zoorik, or you ask in writing. We confirm each deletion in writing. Backup copies expire within 7 days after that.",
            },
            {
              name: "Liability",
              value: (
                <>
                  The limits in section 10 of the Pilot Terms cover claims under the DPA. That
                  section applies sections 13 to 15 of our{" "}
                  <a href="/terms#terms-liability">Terms of use</a>. Nothing in them limits a
                  liability the law does not allow to be limited.
                </>
              ),
            },
            {
              name: "Law",
              value:
                "The laws of India govern the DPA. The courts at Bengaluru, Karnataka have exclusive jurisdiction.",
            },
            {
              name: "GDPR",
              value:
                "If the GDPR or the UK GDPR applies to your cluster data, we sign the European Commission’s standard contractual clauses. For UK data, we add the UK addendum.",
            },
          ]}
        />
      </Side>
      <Side
        id="sub-processors"
        title="Sub-processors"
        line="The list is Annex 3 of DPA version 1.0."
      >
        <Table
          head={["Company", "What it does, and where", "Cluster data it handles"]}
          rows={[
            [
              "Microsoft Azure",
              "Hosts Zoorik: its servers, database, backups and key vault. Central India region.",
              "All cluster data Zoorik stores, and its backups.",
            ],
            [
              "Cloudflare",
              "Runs DNS and the secure proxy in front of Zoorik. Cloudflare’s global network: a request can be handled outside India.",
              "Every request between your clusters or browsers and Zoorik, in transit, agent uploads included. It decrypts and re-encrypts each request.",
            ],
            [
              "Google (Workspace)",
              "Zoorik’s email. Google’s data centres, which can be outside India.",
              "Our emails with you, such as the pilot report and support replies. They can name your clusters, nodes and workloads.",
            ],
          ]}
        />
        <Note>
          Signing your people in with Microsoft or Google passes no cluster data to those companies.
          Nor does GitHub, which serves the Zoorik agent’s images to your clusters. Our{" "}
          <a href="/privacy#sharing">privacy policy</a> covers what they handle.
        </Note>
      </Side>
      <Side
        id="more"
        title="More"
        line={
          <>
            For any question, email <a href="mailto:founders@zoorik.com">founders@zoorik.com</a>.
          </>
        }
      >
        <Rows
          items={[
            {
              title: "Privacy policy",
              text: "The personal data Zoorik controls itself, and your rights.",
              href: "/privacy",
            },
            {
              title: "Terms of use",
              text: "The agreement between Zoorik and the organisations that use its products.",
              href: "/terms",
            },
            {
              title: "Pick a time to talk",
              text: "For your security or legal team.",
              href: "https://cal.com/zoorik/talk",
            },
          ]}
        />
      </Side>
      <Close />
    </Shell>
  );
}
