import type { Metadata } from "next";

import { FilmScript } from "@/design/behaviour/film-script";
import { LiveScript } from "@/design/behaviour/live-script";
import { PageScript } from "@/design/behaviour/page-script";
import {
  Beside,
  Cells,
  Close,
  Facts,
  Film,
  Flow,
  Live,
  More,
  Part,
  Rows,
  Side,
  Systems,
  Top,
  Words,
  WorksWith,
} from "@/design/kit";
import { pageMetadata } from "@/design/metadata";
import { Shell } from "@/design/shell";

const path = "/coral";

export const metadata: Metadata = pageMetadata(path);

export default function HowItWorksPage(): React.JSX.Element {
  return (
    <Shell
      path={path}
      script={
        <>
          <PageScript />
          <LiveScript />
          <FilmScript />
        </>
      }
    >
      <Top
        title="How Zoorik works"
        line="Connect your cluster once. From then on Zoorik reduces its cost and keeps it secure, autonomously without downtime."
      >
        <Film />
      </Top>
      <Part id="steps" title="It starts with one command">
        <Flow
          items={[
            {
              title: "Connect",
              text: "In the console, choose what to switch on, and run the command it gives you.",
            },
            {
              title: "See",
              text: "The console shows what every app costs, what it uses and where its risks are.",
            },
            {
              title: "Reduce cost",
              text: "Each app gets the CPU and memory it needs, and spare machines go.",
            },
            {
              title: "Keep it secure",
              text: "Zoorik watches your images, settings and running apps, day after day.",
            },
          ]}
        />
      </Part>
      <Part
        id="cost"
        title={
          <>
            Your cluster <em>shrinks to fit.</em>
          </>
        }
        line={
          <>
            <a href="/kubernetes-cost-optimization">Kubernetes cost optimization</a> from start to
            finish, while your apps keep running.
          </>
        }
      >
        <Beside>
          <Live
            kind="cost"
            start={0}
            end={3}
            say="Five nodes with seven apps each. Zoorik measures what each app uses, takes away the rest, moves the apps of two nodes together, and three nodes are left."
          />
          <Words
            icon="nodes"
            title="Measure, resize, rebalance"
            text="Zoorik sees what each app really uses and takes away the rest. The apps then move together onto fewer nodes, and the empty ones are removed. On our own development cluster, machine cost went down 58% in eight days."
            link={<More href="/coral-value-lab">Read the study</More>}
          />
        </Beside>
      </Part>
      <Part id="security" title="One shield around every app" kind="dark">
        <Beside>
          <Words
            icon="guard"
            title="Check, patch, harden, protect"
            text="Zoorik checks every image and closes the known flaws. It fixes weak settings, and when an app is attacked, a clean copy takes its place."
          />
          <Live
            kind="security"
            start={3}
            end={7}
            say="Your apps as the plates of one shield. Zoorik checks them all, patches seven with a known flaw, fixes the open settings, and replaces the one app that is attacked with a clean copy."
          />
        </Beside>
      </Part>
      <Side id="parts" title="Seven parts, one platform">
        <Facts
          items={[
            {
              name: "Monitoring",
              value:
                "Prices every machine and app at your cloud’s list price, and counts what you have saved.",
            },
            {
              name: "Workload optimization",
              value:
                "Follows each app’s real use, and gives it more or less CPU and memory while it runs.",
            },
            {
              name: "Node optimization",
              value: "Empties one machine at a time. Each app keeps a copy running, or moves live.",
            },
            {
              name: "Vulnerability scanning",
              value:
                "Looks at your own and third-party images every day. The flaws attackers use now come first.",
            },
            {
              name: "Vulnerability patching",
              value:
                "Fixes operating system flaws inside the image, and saves it in your own registry.",
            },
            {
              name: "Security hardening",
              value:
                "Compares apps, control plane and access with the CIS benchmarks. “Fix now” tries each fix on one copy first.",
            },
            {
              name: "Threat protection",
              value:
                "Learns how each app normally behaves, stops what does not belong, and emails you about high risks.",
            },
          ]}
        />
      </Side>
      <Side id="control" title="You stay in control">
        <Cells
          n={2}
          items={[
            {
              icon: "doc",
              title: "Read before you run",
              text: (
                <>
                  Connect lists every change in your cloud before it starts. <code>--dry-run</code>{" "}
                  shows them and makes none.
                </>
              ),
            },
            {
              icon: "role",
              title: "You choose what runs",
              text: "Monitoring is always on. Apps are resized only after you turn on “Automatically optimize”.",
            },
            {
              icon: "shieldok",
              title: "Protect any app",
              text: "Mark an app or a machine, and Zoorik leaves it where it is.",
            },
            {
              icon: "out",
              title: "Leave at any time",
              text: "One command disconnects the cluster and offers to remove the access it had.",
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
              text: "From Microsoft Azure or AWS, with the account you already use.",
              href: "/marketplaces",
            },
            {
              title: "With Helm",
              text: "For teams on Helm, Argo CD or Flux.",
              href: "/coral-works-with-helm",
            },
            {
              title: "With Terraform",
              text: "The cloud permissions as code.",
              href: "/coral-works-with-terraform",
            },
          ]}
        />
      </Side>
      <Side id="read" title="Read more">
        <Rows
          items={[
            { title: "Guide", text: "Set up each part, step by step.", href: "/coral-guide" },
            { title: "FAQ", text: "Sizing, safety, nodes and autoscalers.", href: "/coral-faq" },
            {
              title: "Security",
              text: "What runs in your cluster, and what leaves it.",
              href: "/security",
            },
          ]}
        />
      </Side>
      <WorksWith />
      <Close />
    </Shell>
  );
}
