import type { Metadata } from "next";

import { PageScript } from "@/design/behaviour/page-script";
import {
  Button,
  Buttons,
  Card,
  Cards,
  Close,
  Facts,
  Flow,
  Part,
  Questions,
  Side,
  Top,
} from "@/design/kit";
import { pageMetadata } from "@/design/metadata";
import { Shell } from "@/design/shell";

const path = "/partners";

export const metadata: Metadata = pageMetadata(path);

export default function PartnersPage(): React.JSX.Element {
  return (
    <Shell path={path} script={<PageScript />}>
      <Top
        title="Partner program"
        line="For companies that run Kubernetes for their customers on Azure and AWS. Coming soon."
        buttons={
          <Buttons>
            <Button href="mailto:founders@zoorik.com?subject=Partner%20program">Write to us</Button>
            <Button href="/assessment" kind="line">
              See the free assessment
            </Button>
          </Buttons>
        }
      >
        <Cards n={3}>
          <Card
            title="Reduce their cost"
            icon="coin"
            shade={1}
            text="Your customers pay up to 60% less for the machines their clusters run on."
          />
          <Card
            title="Keep them secure"
            icon="guard"
            shade={2}
            text="Zoorik finds the problems, fixes them, and stops attacks while the apps keep running."
          />
          <Card
            title="Fits how you work"
            icon="hand"
            shade={3}
            text="Install with the tools your team uses. Your customers buy where they already buy."
          />
        </Cards>
      </Top>
      <Part id="how" title="How it works">
        <Flow
          items={[
            {
              title: "Show the saving",
              text: "The free assessment gives your customer an estimated saving at list price, in one PDF.",
            },
            {
              title: "Connect the cluster",
              text: (
                <>
                  With one command, with <a href="/coral-works-with-helm">Helm</a> or with{" "}
                  <a href="/coral-works-with-terraform">Terraform</a>.
                </>
              ),
            },
            {
              title: "They buy in their marketplace",
              text: (
                <>
                  AWS or Microsoft, paid through the cloud account they already use.{" "}
                  <a href="/marketplaces">All&nbsp;marketplaces</a>
                </>
              ),
            },
          ]}
        />
      </Part>
      <Side id="programs" title="A member of both partner programs">
        <Facts
          items={[
            {
              name: "AWS Partner Network",
              value: "Zoorik is a member.",
            },
            {
              name: "Microsoft AI Cloud Partner Program",
              value: (
                <>
                  Zoorik is a member, and listed in{" "}
                  <a
                    href="https://marketplace.microsoft.com/en-us/product/zoorik.coral"
                    target="_blank"
                    rel="noopener"
                  >
                    Microsoft&nbsp;Marketplace
                  </a>
                  .
                </>
              ),
            },
          ]}
        />
      </Side>
      <Side id="who" title="Who it is for">
        <Facts
          items={[
            {
              name: "Consultancies and system integrators",
              value: "Bring Zoorik into the cloud platforms you design and run.",
            },
            {
              name: "Managed service providers",
              value: "Reduce the cloud cost of every cluster you run for a customer.",
            },
            {
              name: "Resellers and marketplace partners",
              value: "Offer Zoorik to the teams you already sell to.",
            },
          ]}
        />
      </Side>
      <Side id="questions" title="Questions">
        <Questions
          items={[
            {
              id: "what-are-the-terms",
              question: "What are the terms?",
              answer: "They will be on this page when the program opens.",
            },
            {
              id: "is-there-a-result-i-can-show",
              question: "Is there a result I can show?",
              answer: (
                <>
                  58% less machine cost on our own AKS development cluster in eight days, from
                  $368.65 to $154.76 a month.{" "}
                  <a href="/coral-value-lab">Read&nbsp;the&nbsp;study</a>
                </>
              ),
            },
          ]}
        />
      </Side>
      <Close />
    </Shell>
  );
}
