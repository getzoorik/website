import type { Metadata } from "next";

import { PageScript } from "@/design/behaviour/page-script";
import { Card, Cards, Cells, Close, Facts, More, Rows, Side, Ticks, Top } from "@/design/kit";
import { pageMetadata } from "@/design/metadata";
import { Shell } from "@/design/shell";

import "@/styles/design/pages/about.css";

const path = "/about";

export const metadata: Metadata = pageMetadata(path);

export default function AboutPage(): React.JSX.Element {
  return (
    <Shell path={path} script={<PageScript />}>
      <Top
        title="About Zoorik"
        line="Zoorik continuously secures and optimizes Kubernetes infrastructure, reducing costs and security risks autonomously without downtime."
      >
        <Cards n={2}>
          <Card
            title="Cloud cost"
            icon="coin"
            shade={1}
            foot={<More href="/coral">How Zoorik works</More>}
          >
            <Ticks
              items={[
                "Shows where every dollar goes",
                "Gives every app what it really needs",
                "Removes every spare node",
              ]}
            />
          </Card>
          <Card
            title="Security"
            icon="guard"
            shade={2}
            foot={<More href="/security">Read about security</More>}
          >
            <Ticks
              items={[
                "Finds every known vulnerability",
                "Patches live apps, no downtime",
                "Blocks attacks before they run",
              ]}
            />
          </Card>
        </Cards>
      </Top>
      <Side id="how-we-build" title="How we build">
        <Cells
          n={2}
          items={[
            {
              icon: "person",
              title: "You stay in control",
              text: "Zoorik does only what you allow, and you see every change it makes.",
            },
            {
              icon: "code",
              title: "Your code stays yours",
              text: "Zoorik never edits your manifests or your Git sources.",
            },
            {
              icon: "chart",
              title: "Figures you can check",
              text: "Every figure shows its source. If we cannot know one, you see a dash and the reason.",
            },
            {
              icon: "lock",
              title: "No open doors",
              text: "Nothing from outside connects into your cluster. Not even us.",
            },
          ]}
        />
      </Side>
      <Side id="milestones" title="Milestones">
        <Facts
          items={[
            { name: "2026", value: "Zoorik Private Limited is founded in Bangalore." },
            {
              name: "12 October 2026",
              value: (
                <>
                  58% less machine cost on our own AKS development cluster in eight days, from
                  $368.65 to $154.76 a month.{" "}
                  <a href="/coral-value-lab">Read&nbsp;the&nbsp;study</a>
                </>
              ),
            },
            {
              name: "16 October 2026",
              value: (
                <>
                  Zoorik installs with <a href="/coral-works-with-helm">Helm</a> and{" "}
                  <a href="/coral-works-with-terraform">Terraform</a>.
                </>
              ),
            },
            {
              name: "17 October 2026",
              value: (
                <>
                  The free assessment writes your possible savings into one PDF report.{" "}
                  <a href="/assessment">Run&nbsp;it</a>
                </>
              ),
            },
          ]}
        />
      </Side>
      <Side id="programs" title="Programs">
        <ul className="about-programs">
          <li>
            <img
              className="is-nvidia"
              src="/badges/nvidia-inception-program-badge.svg"
              width={261}
              height={112}
              alt="NVIDIA Inception Program"
            />
            <p>
              Zoorik has been a member of the NVIDIA Inception program since 27 October&nbsp;2026.
            </p>
          </li>
          <li>
            <img
              src="/badges/microsoft-for-startups-badge.png"
              width={201}
              height={86}
              alt="Microsoft for Startups"
            />
            <p>Zoorik has been part of Microsoft for Startups since 3 November&nbsp;2026.</p>
          </li>
        </ul>
        <p className="about-legal">
          © 2025 NVIDIA, the NVIDIA logo, and NVIDIA Inception are trademarks and/or registered
          trademarks of NVIDIA Corporation in the U.S. and other&nbsp;countries.
        </p>
      </Side>
      <Side id="company" title="Company">
        <Facts
          items={[
            { name: "Legal name", value: "Zoorik Private Limited" },
            { name: "Incorporated", value: "In India, 2026" },
            { name: "CIN", value: "U62011KA2026PTC228102" },
            { name: "Hosting", value: "Microsoft Azure, Central India" },
            {
              name: "Registered office",
              value:
                "Vaishnavi Signature, No. 78/9, Outer Ring Road, Bellandur, Bangalore South, Bangalore 560103, Karnataka, India",
            },
            {
              name: "Email",
              value: (
                <>
                  <a href="mailto:founders@zoorik.com">founders@zoorik.com</a>
                </>
              ),
            },
            {
              name: "Book a demo",
              value: (
                <>
                  <a href="https://cal.com/zoorik/talk" target="_blank" rel="noopener">
                    cal.com/zoorik/talk
                  </a>
                </>
              ),
            },
          ]}
        />
      </Side>
      <Side id="find-us" title="Find us">
        <Rows
          items={[
            {
              title: "Marketplaces",
              text: "Where to buy Zoorik, with every registry and review site.",
              href: "/marketplaces",
            },
            {
              title: "GitHub",
              text: "Our open-source projects.",
              href: "https://github.com/getzoorik",
            },
            {
              title: "LinkedIn",
              text: "Follow the company.",
              href: "https://www.linkedin.com/company/zoorik",
            },
            {
              title: "Crunchbase",
              text: "Company profile.",
              href: "https://www.crunchbase.com/organization/zoorik",
            },
            {
              title: "Wellfound",
              text: "Company and roles.",
              href: "https://wellfound.com/company/zoorik",
            },
          ]}
        />
      </Side>
      <Close />
    </Shell>
  );
}
