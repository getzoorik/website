import type { Metadata } from "next";

import { LiveScript } from "@/design/behaviour/live-script";
import { PageScript } from "@/design/behaviour/page-script";
import {
  Beside,
  Button,
  Buttons,
  Card,
  Cards,
  Close,
  Facts,
  Live,
  More,
  Part,
  Questions,
  Rows,
  Side,
  Systems,
  Ticks,
  Top,
  Words,
  WorksWith,
} from "@/design/kit";
import { pageMetadata } from "@/design/metadata";
import { Shell } from "@/design/shell";

const path = "/aks-cost-optimization";

export const metadata: Metadata = pageMetadata(path);

export default function AksPage(): React.JSX.Element {
  return (
    <Shell
      path={path}
      script={
        <>
          <PageScript />
          <LiveScript />
        </>
      }
    >
      <Top
        title="Zoorik for AKS"
        line="AKS cost optimization and security in one platform. Zoorik works on your Azure Kubernetes Service cluster while your apps keep running."
        buttons={
          <Buttons>
            <Button href="/signup">Sign up for free</Button>
            <Button href="https://cal.com/zoorik/talk" kind="line">
              Book a demo
            </Button>
          </Buttons>
        }
      >
        <Cards n={3}>
          <Card title="Pay for fewer machines" icon="nodes" shade={1}>
            <Ticks
              items={[
                "Sets apps to their real use",
                "Moves them to cheaper machines",
                "Removes every spare node",
              ]}
            />
          </Card>
          <Card title="Fix what attackers use" icon="patch" shade={2}>
            <Ticks
              items={[
                "Scans every image you run",
                "Patches without a rebuild",
                "Checks AKS against CIS",
              ]}
            />
          </Card>
          <Card title="Works the way AKS works" icon="cloud" shade={3}>
            <Ticks
              items={[
                "Signs in with Microsoft",
                "Uses a managed identity, no keys",
                "Runs with node auto provisioning",
              ]}
            />
          </Card>
        </Cards>
      </Top>
      <Part
        id="cost"
        title={
          <>
            What ran on five nodes <em>fits on three.</em>
          </>
        }
      >
        <Beside>
          <Live
            kind="cost"
            start={1}
            end={3}
            say="Five nodes. The part no app uses is removed, the apps of two nodes move, and three nodes are left."
          />
          <Words
            icon="nodes"
            title="The right VM size, chosen for you"
            text="Zoorik moves your apps together while they run, and removes the nodes left empty. Where a cheaper VM size fits, Zoorik chooses it, and node auto provisioning launches it."
            link={<More href="/coral">How Zoorik works</More>}
          />
        </Beside>
      </Part>
      <Part
        id="security"
        title="Your cluster, watched and patched"
        line="Zoorik closes known flaws, fixes weak settings and stops attacks."
        kind="dark"
      >
        <Beside>
          <Words
            icon="patch"
            title="Fixed images stay with you"
            text="Zoorik patches the images you run, even those you did not build, and saves the fixed ones in your Azure Container Registry."
            link={<More href="/security">Read about security</More>}
          />
          <Live
            kind="security"
            start={4}
            end={5}
            say="Your apps as the plates of one shield. Seven plates with a known flaw are filled again."
          />
        </Beside>
      </Part>
      <Side
        id="setup"
        title="What connect sets up"
        line={
          <>
            One command. It lists every change in Azure before it starts, and <code>--dry-run</code>{" "}
            shows them without making any.
          </>
        }
      >
        <Facts
          items={[
            {
              name: "The Zoorik agent",
              value:
                "Runs in your cluster, reads usage, and makes the changes your settings allow.",
            },
            {
              name: "A managed identity",
              value: "Lets Zoorik remove empty machines in this cluster only.",
            },
            {
              name: "Workload identity and the OIDC issuer, if they are off",
              value:
                "Let the agent sign in through Microsoft Entra ID. Azure does not let you turn the issuer off again.",
            },
            {
              name: "Node auto provisioning, if it is off",
              value:
                "Launches machines when apps wait for room. Connect turns it on with Node optimization.",
            },
            {
              name: "Registry access, storage and a sensor, for security",
              value:
                "Keep fixed images and evidence in your own Azure account, and watch every machine.",
            },
          ]}
        />
      </Side>
      <Side
        id="install"
        title="Install your way"
        line="The console gives you the connect command with your token in it."
      >
        <Systems
          mac={
            '$ curl -fsSL https://get.zoorik.com/macos | sh\n$ zoorikctl cluster connect \\\n  --connect-token="zoorik_v1_…"'
          }
          linux={
            '$ curl -fsSL https://get.zoorik.com/linux | sh\n$ zoorikctl cluster connect \\\n  --connect-token="zoorik_v1_…"'
          }
          windows={
            '$ irm https://get.zoorik.com/windows.ps1 | iex\n$ zoorikctl cluster connect `\n  --connect-token="zoorik_v1_…"'
          }
        />
        <Rows
          items={[
            {
              title: "As a Kubernetes extension",
              text: "From Microsoft Azure, with the account you already use.",
              href: "/marketplaces",
            },
            {
              title: "With Helm",
              text: "For teams on Helm, Argo CD or Flux.",
              href: "/coral-works-with-helm",
            },
            {
              title: "With Terraform",
              text: "The Azure permissions as code.",
              href: "/coral-works-with-terraform",
            },
          ]}
        />
      </Side>
      <Side id="questions" title="Questions">
        <Questions
          items={[
            {
              id: "does-zoorik-replace-node-auto-provisioning",
              question: "Does Zoorik replace node auto provisioning?",
              answer:
                "No. It still launches machines when your apps need more room. Zoorik sets each app to its real use, so the same apps need fewer machines.",
            },
            {
              id: "what-if-my-cluster-runs-on-kubenet",
              question: "What if my cluster runs on kubenet?",
              answer:
                "Node auto provisioning needs Azure CNI networking. On a kubenet cluster, connect tells you so before it changes anything.",
            },
            {
              id: "what-do-i-need-to-connect-a-cluster",
              question: "What do I need to connect a cluster?",
              answer:
                "Cluster admin rights, and the Azure CLI, signed in. On the subscription you need the role Owner, or Contributor together with User Access Administrator.",
            },
            {
              id: "how-do-i-take-the-access-away-again",
              question: "How do I take the access away again?",
              answer: (
                <>
                  Remove the role assignment. Or run <code>zoorikctl cluster disconnect</code>,
                  which takes Zoorik out of the cluster and offers to remove the identity it
                  created.
                </>
              ),
            },
          ]}
        />
      </Side>
      <WorksWith />
      <Close />
    </Shell>
  );
}
