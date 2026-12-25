import type { Metadata } from "next";

import { PageScript } from "@/design/behaviour/page-script";
import { HelpLine, Rows, Sheet, Siblings, Side, Table, Top, rich } from "@/design/kit";
import { pageMetadata } from "@/design/metadata";
import { Shell } from "@/design/shell";

const path = "/open-source";

export const metadata: Metadata = pageMetadata(path);

export default function OpenSourcePage(): React.JSX.Element {
  return (
    <Shell path={path} script={<PageScript />}>
      <Top
        title="Open source"
        line="Read exactly what our command line, assessment and Terraform modules do in your cluster and cloud account."
        nav={
          <Siblings
            on="Open source"
            items={[
              { name: "Guide", href: "/coral-guide" },
              { name: "FAQ", href: "/coral-faq" },
              { name: "Troubleshooting", href: "/coral-troubleshooting" },
              { name: "Open source", href: "/open-source" },
            ]}
          />
        }
      >
        <Sheet>
          <Table
            head={["What you install", "Where it is published", "How you know it is ours"]}
            rows={[
              [
                "zoorikctl",
                rich(
                  <>
                    <a
                      href="https://github.com/getzoorik/zoorikctl/releases"
                      target="_blank"
                      rel="noopener"
                    >
                      GitHub
                    </a>
                    ,{" "}
                    <a
                      href="https://github.com/getzoorik/homebrew-tap"
                      target="_blank"
                      rel="noopener"
                    >
                      Homebrew
                    </a>{" "}
                    and{" "}
                    <a
                      href="https://github.com/getzoorik/scoop-bucket"
                      target="_blank"
                      rel="noopener"
                    >
                      Scoop
                    </a>
                  </>,
                ),
                rich(
                  <>
                    Every release since v0.3.0 is{" "}
                    <a
                      href="https://github.com/getzoorik/zoorikctl#install"
                      target="_blank"
                      rel="noopener"
                    >
                      signed&nbsp;with&nbsp;Sigstore
                    </a>
                    .
                  </>,
                ),
              ],
              [
                "Free assessment",
                rich(
                  <>
                    <a href="https://www.npmjs.com/package/zoorik" target="_blank" rel="noopener">
                      npm
                    </a>{" "}
                    and{" "}
                    <a href="https://pypi.org/project/zoorik/" target="_blank" rel="noopener">
                      PyPI
                    </a>
                  </>,
                ),
                "Every release since 1.1.1 has a provenance attestation from GitHub.",
              ],
              [
                "Terraform modules",
                rich(
                  <>
                    <a
                      href="https://registry.terraform.io/namespaces/getzoorik"
                      target="_blank"
                      rel="noopener"
                    >
                      Terraform&nbsp;Registry
                    </a>
                  </>,
                ),
                "The source is in our verified GitHub organization.",
              ],
              [
                "Helm chart",
                rich(
                  <>
                    <a
                      href="https://artifacthub.io/packages/helm/zoorik/coral-agent"
                      target="_blank"
                      rel="noopener"
                    >
                      Artifact&nbsp;Hub
                    </a>
                  </>,
                ),
                "We are a verified publisher there.",
              ],
            ]}
          />
        </Sheet>
      </Top>
      <Side id="projects" title="Projects" line="All under the Apache-2.0 licence.">
        <Rows
          items={[
            {
              title: "zoorikctl",
              text: "The command line that connects a cluster and sets up its cloud permissions.",
              href: "https://github.com/getzoorik/zoorikctl",
            },
            {
              title: "Assessment",
              text: "The free assessment for Kubernetes: one command, one PDF.",
              href: "https://github.com/getzoorik/assessment",
            },
            {
              title: "Terraform module for AKS",
              text: "Zoorik’s cloud permissions in Azure.",
              href: "https://github.com/getzoorik/terraform-azurerm-zoorik-coral",
            },
            {
              title: "Terraform module for EKS",
              text: "Zoorik’s cloud permissions in AWS.",
              href: "https://github.com/getzoorik/terraform-aws-zoorik-coral",
            },
            {
              title: "Kubernetes scenarios",
              text: "Ready-made situations for testing cost optimizers on kind.",
              href: "https://github.com/getzoorik/kubernetes-scenarios",
            },
            {
              title: "Website",
              text: "The source of zoorik.com.",
              href: "https://github.com/getzoorik/website",
            },
          ]}
        />
      </Side>
      <Side id="contribute" title="Contribute">
        <Rows
          items={[
            {
              title: "How to contribute",
              text: "Pick an issue, run a repository and open a pull request.",
              href: "/docs/contributing",
            },
            {
              title: "Good first issues",
              text: "Small issues that say where to start.",
              href: "https://github.com/search?q=org%3Agetzoorik+label%3A%22good+first+issue%22+state%3Aopen&type=issues",
            },
            {
              title: "Contributing guide",
              text: "The rules for every repository without a guide of its own.",
              href: "https://github.com/getzoorik/.github/blob/main/CONTRIBUTING.md",
            },
            {
              title: "Code of conduct",
              text: "The Contributor Covenant, which everyone here follows.",
              href: "https://github.com/getzoorik/.github/blob/main/CODE_OF_CONDUCT.md",
            },
            {
              title: "Security policy",
              text: "How to report a vulnerability privately, and what happens next.",
              href: "https://github.com/getzoorik/.github/blob/main/SECURITY.md",
            },
          ]}
        />
      </Side>
      <Side id="not-open" title="What is not open">
        <p>
          Zoorik’s agent and its optimization engine are not open source. The engine runs as
          our&nbsp;service.
        </p>
      </Side>
      <HelpLine />
    </Shell>
  );
}
