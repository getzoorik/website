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

const path = "/eks-cost-optimization";

export const metadata: Metadata = pageMetadata(path);

export default function EksPage(): React.JSX.Element {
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
        title="Zoorik for EKS"
        line="EKS cost optimization and security in one platform. Zoorik works on your Amazon EKS cluster while your apps keep running."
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
          <Card title="Pay for fewer instances" icon="nodes" shade={1}>
            <Ticks
              items={[
                "Sets apps to their real use",
                "Moves them to cheaper instances",
                "Removes every spare node",
              ]}
            />
          </Card>
          <Card title="Fix what attackers use" icon="patch" shade={2}>
            <Ticks
              items={[
                "Scans every image you run",
                "Patches without a rebuild",
                "Checks EKS against CIS",
              ]}
            />
          </Card>
          <Card title="Works the way EKS works" icon="cloud" shade={3}>
            <Ticks
              items={[
                "Uses an IAM role, no keys",
                "Supports Pod Identity and IRSA",
                "Runs with Karpenter",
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
            title="The right instance, chosen for you"
            text="Zoorik moves your apps together while they run, and removes the nodes left empty. Where a cheaper EC2 instance fits, Zoorik chooses it, and Karpenter launches it."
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
            text="Zoorik patches the images you run, even those you did not build, and saves the fixed ones in your own Amazon ECR."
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
            One command. It lists every change in AWS before it starts, and <code>--dry-run</code>{" "}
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
              name: "An IAM role",
              value: "Lets Zoorik remove empty instances in this cluster only.",
            },
            {
              name: "The EKS Pod Identity Agent, if missing",
              value: (
                <>
                  Gives the agent temporary credentials for that role. Our{" "}
                  <a href="/coral-works-with-terraform">Terraform module</a> can use IRSA instead.
                </>
              ),
            },
            {
              name: "Karpenter, if missing",
              value:
                "Launches instances when apps wait for room. Connect installs it with Node optimization.",
            },
            {
              name: "Registry access, storage and a sensor, for security",
              value:
                "Keep fixed images and evidence in your own AWS account, and watch every instance.",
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
              text: "From AWS, with the account you already use.",
              href: "/marketplaces",
            },
            {
              title: "With Helm",
              text: "For teams on Helm, Argo CD or Flux.",
              href: "/coral-works-with-helm",
            },
            {
              title: "With Terraform",
              text: "The AWS permissions as code.",
              href: "/coral-works-with-terraform",
            },
          ]}
        />
      </Side>
      <Side id="questions" title="Questions">
        <Questions
          items={[
            {
              id: "does-zoorik-replace-karpenter",
              question: "Does Zoorik replace Karpenter?",
              answer:
                "No. It still launches instances when your apps need more room. Zoorik sets each app to its real use, so the same apps need fewer instances.",
            },
            {
              id: "what-if-my-cluster-uses-only-aws-auth",
              question: "What if my cluster uses only aws-auth?",
              answer: (
                <>
                  When connect installs Karpenter, it changes the cluster’s authentication to{" "}
                  <code>API_AND_CONFIG_MAP</code>. AWS does not let you undo that.
                </>
              ),
            },
            {
              id: "what-do-i-need-to-connect-a-cluster",
              question: "What do I need to connect a cluster?",
              answer:
                "Cluster admin rights, and the AWS CLI, signed in, with the right to create IAM roles and Pod Identity associations. Installing Karpenter also needs rights for SQS, EventBridge, a Fargate profile and cluster updates, and a private subnet in the cluster.",
            },
            {
              id: "how-do-i-take-the-access-away-again",
              question: "How do I take the access away again?",
              answer: (
                <>
                  Remove the role’s policy. Or run <code>zoorikctl cluster disconnect</code>, which
                  takes Zoorik out of the cluster and offers to remove the role it created.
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
