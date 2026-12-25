import type { Metadata } from "next";

import { PageScript } from "@/design/behaviour/page-script";
import {
  Button,
  Card,
  Cards,
  Close,
  Facts,
  More,
  Questions,
  Rows,
  Side,
  Ticks,
  Top,
} from "@/design/kit";
import { pageMetadata } from "@/design/metadata";
import { Shell } from "@/design/shell";

const path = "/pricing";

export const metadata: Metadata = pageMetadata(path);

export default function PricingPage(): React.JSX.Element {
  return (
    <Shell path={path} script={<PageScript />}>
      <Top
        title="Pricing"
        line="Cost and security come in one price, per vCPU that Zoorik manages."
      >
        <Cards n={3}>
          <Card
            title="Free assessment"
            icon="chart"
            shade={1}
            text="See your saving before you pay."
            foot={
              <Button href="/assessment" kind="line">
                Run the assessment
              </Button>
            }
          >
            <Ticks items={["Reads only", "Writes one PDF on your machine", "Uploads nothing"]} />
          </Card>
          <Card
            title="Zoorik"
            icon="coin"
            shade={2}
            text="The whole platform, on AKS and EKS."
            foot={<Button href="/signup">Sign up for free</Button>}
          >
            <Ticks
              items={[
                "Cost monitoring and optimization",
                "Vulnerability scanning and patching",
                "Hardening and threat protection",
              ]}
            />
          </Card>
          <Card
            title="Design partner"
            icon="people"
            shade={3}
            text="Free on non-production, for the first 10."
            foot={
              <Button href="/design-partners" kind="line">
                See the program
              </Button>
            }
          >
            <Ticks
              items={[
                "New features reach you first",
                "Work directly with the builders",
                "Your needs shape what comes next",
              ]}
            />
          </Card>
        </Cards>
      </Top>
      <Side id="pay" title="How you pay">
        <Facts
          items={[
            {
              name: "Price and payment terms",
              value: "Set in your order or your marketplace purchase.",
            },
            { name: "Taxes", value: "Not included, unless your order says so." },
            {
              name: "Private offers",
              value: (
                <>
                  On Microsoft Marketplace and AWS Marketplace.{" "}
                  <a href="mailto:founders@zoorik.com?subject=Marketplace">Ask&nbsp;for&nbsp;one</a>
                  .
                </>
              ),
            },
          ]}
        />
      </Side>
      <Side id="buy" title="Where to buy" more={<More href="/marketplaces">All marketplaces</More>}>
        <Rows
          items={[
            {
              title: "Microsoft Marketplace",
              text: "With the Azure account you already use.",
              href: "https://marketplace.microsoft.com/en-us/product/zoorik.coral",
            },
            {
              title: "AWS Marketplace",
              text: "With a private offer, on the AWS account you already use.",
              href: "mailto:founders@zoorik.com?subject=AWS%20Marketplace",
            },
            {
              title: "Talk to us",
              text: "30 minutes with the people who build Zoorik.",
              href: "https://cal.com/zoorik/talk",
            },
          ]}
        />
      </Side>
      <Side id="questions" title="Questions">
        <Questions
          items={[
            {
              id: "can-i-stop-at-any-time",
              question: "Can I stop at any time?",
              answer: (
                <>
                  Yes. <code>zoorikctl cluster disconnect</code> removes Zoorik from your cluster.
                  Your apps keep running, at the size they have now until they restart.
                </>
              ),
            },
            {
              id: "what-do-design-partners-pay-in-production",
              question: "What do design partners pay in production?",
              answer: "Production runs on terms we agree with each partner.",
            },
            {
              id: "how-is-my-saving-worked-out",
              question: "How is my saving worked out?",
              answer:
                "At your cloud’s list prices, before any discount, reservation or savings plan you have.",
            },
          ]}
        />
      </Side>
      <Close />
    </Shell>
  );
}
