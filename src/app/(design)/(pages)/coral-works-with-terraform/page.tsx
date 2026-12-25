import type { Metadata } from "next";

import { CloudsScript } from "@/design/behaviour/clouds-script";
import { PageScript } from "@/design/behaviour/page-script";
import {
  Close,
  Code,
  Facts,
  Flow,
  Part,
  Questions,
  Rows,
  Sheet,
  Side,
  Table,
  Top,
  WorksWith,
} from "@/design/kit";
import { pageMetadata } from "@/design/metadata";
import { Shell } from "@/design/shell";

import "@/styles/design/pages/works-with-terraform.css";

const path = "/coral-works-with-terraform";

export const metadata: Metadata = pageMetadata(path);

export default function WorksWithTerraformPage(): React.JSX.Element {
  return (
    <Shell
      path={path}
      script={
        <>
          <PageScript />
          <CloudsScript />
        </>
      }
    >
      <Top
        title="Zoorik works with Terraform"
        line="Keep Zoorik’s cloud permissions as code, with our open source modules for AKS and EKS."
      >
        <Sheet>
          <Table
            head={["Who does what", "Terraform", "Zoorik"]}
            rows={[
              [
                "Cloud permissions",
                "Creates an identity and its role, for one cluster.",
                "Uses them to remove the machines it has emptied.",
              ],
              [
                "The agent",
                "Installs it with that identity, without a key.",
                "Connects through it, and starts reading your cluster.",
              ],
              [
                "Spare machines",
                "Creates your node pools and sets their size.",
                "Empties underused ones, and removes them one by one.",
              ],
              ["Your code", "Applies it as you wrote it.", "Never edits it."],
            ]}
          />
        </Sheet>
      </Top>
      <Part id="together" title="How they work together">
        <Flow
          items={[
            {
              title: "Apply the module",
              text: "One apply creates the permissions and installs the agent.",
            },
            {
              title: "Connect once",
              text: (
                <>
                  <code>zoorikctl cluster connect</code> sets up your machines for Node
                  optimization.
                </>
              ),
            },
            {
              title: "Switch it on",
              text: "Turn on “Automatically optimize” for one app, or for every app a policy covers.",
            },
            {
              title: "Spare machines go",
              text: "Zoorik moves the last apps, removes the machine, and takes the next.",
            },
          ]}
        />
      </Part>
      <Side id="setup" title="Setup">
        <div className="systems terraform-clouds">
          <div className="pick" role="tablist" aria-label="Your cluster">
            <button type="button" role="tab" aria-selected="true" data-os="aks">
              AKS
            </button>
            <button type="button" role="tab" aria-selected="false" data-os="eks" tabIndex={-1}>
              EKS
            </button>
          </div>
          <div role="tabpanel" data-os="aks" aria-label="AKS">
            <Code
              name="main.tf"
              text={
                'module "zoorik_coral" {\n  source        = "getzoorik/zoorik-coral/azurerm"\n  version       = "~> 0.3"\n  cluster_id    = "<AKS resource id>"\n  connect_token = var.connect_token\n}'
              }
            />
            <Code
              name="Fields to ignore"
              text={
                "# in every node pool\nlifecycle {\n  ignore_changes = [node_count, auto_scaling_enabled, min_count, max_count]\n}\n\n# in the cluster\nlifecycle {\n  ignore_changes = [\n    node_provisioning_profile,\n    default_node_pool[0].node_count, default_node_pool[0].auto_scaling_enabled,\n    default_node_pool[0].min_count, default_node_pool[0].max_count,\n  ]\n}"
              }
            />
            <Facts
              items={[
                {
                  name: "The token",
                  value: "From the Zoorik console. It works once, and expires after one hour.",
                },
                {
                  name: "Before you apply",
                  value:
                    "Turn on the cluster’s OIDC issuer and workload identity, and point the Helm provider at the cluster.",
                },
                {
                  name: "More than one cluster",
                  value:
                    "The first module call creates the roles. Pass its three role outputs to the others.",
                },
              ]}
            />
          </div>
          <div role="tabpanel" data-os="eks" aria-label="EKS" hidden>
            <Code
              name="main.tf"
              text={
                'module "zoorik_coral" {\n  source        = "getzoorik/zoorik-coral/aws"\n  version       = "~> 0.3"\n  cluster_name  = "<EKS cluster name>"\n  connect_token = var.connect_token\n}'
              }
            />
            <Code
              name="Fields to ignore"
              text={
                "# in every node group\nlifecycle {\n  ignore_changes = [scaling_config[0].min_size, scaling_config[0].desired_size]\n}\n\n# in an EKS Auto Mode cluster\nlifecycle {\n  ignore_changes = [compute_config[0].node_pools, compute_config[0].node_role_arn]\n}"
              }
            />
            <Facts
              items={[
                {
                  name: "The token",
                  value: "From the Zoorik console. It works once, and expires after one hour.",
                },
                {
                  name: "Before you apply",
                  value: "Choose Pod Identity or IRSA, and point the Helm provider at the cluster.",
                },
                {
                  name: "With Pod Identity",
                  value: (
                    <>
                      The cluster needs the EKS Pod Identity Agent. If it is missing,{" "}
                      <code>pod_identity_agent = true</code> installs it.
                    </>
                  ),
                },
              ]}
            />
          </div>
        </div>
      </Side>
      <Side id="questions" title="Questions">
        <Questions
          items={[
            {
              id: "will-terraform-apply-undo-what-zoorik-changes",
              question: "Will terraform apply undo what Zoorik changes?",
              answer:
                "It can, where Terraform manages your node pools. Tell it to ignore the fields shown in the setup, and it leaves them alone.",
            },
            {
              id: "what-do-the-modules-create",
              question: "What do the modules create?",
              answer:
                "On AKS, a managed identity and its roles. On EKS, an IAM role with its policies, and a Pod Identity association unless you choose IRSA. Zoorik can then remove machines in that cluster only.",
            },
            {
              id: "do-i-need-terraform",
              question: "Do I need Terraform?",
              answer: (
                <>
                  No. <code>zoorikctl</code> creates the same identity when it connects a cluster.
                  The modules are for teams that keep cloud permissions as code. Containment needs
                  zoorikctl.
                </>
              ),
            },
            {
              id: "how-do-i-take-the-access-away-again",
              question: "How do I take the access away again?",
              answer: (
                <>
                  Remove the role assignment or the policy. Zoorik then removes no more machines.
                  The <a href="/security#cloud">Security page</a> lists what the identity may do. To
                  remove everything, run <code>zoorikctl cluster disconnect</code> first and{" "}
                  <code>terraform destroy</code> last.
                </>
              ),
            },
          ]}
        />
      </Side>
      <Side id="read" title="Read more">
        <Rows
          items={[
            {
              title: "Node optimization",
              text: "How Zoorik empties machines and removes them.",
              href: "/coral-guide#node-optimization",
            },
            {
              title: "Node pools",
              text: "Node pools on AKS and node groups on EKS.",
              href: "/learn/glossary/node-pool",
            },
          ]}
        />
      </Side>
      <WorksWith />
      <Close />
    </Shell>
  );
}
