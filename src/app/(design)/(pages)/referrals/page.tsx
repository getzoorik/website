import type { Metadata } from "next";

import { PageScript } from "@/design/behaviour/page-script";
import { Button, Buttons, Card, Cards, Close, Facts, Flow, Part, Side, Top } from "@/design/kit";
import { pageMetadata } from "@/design/metadata";
import { Shell } from "@/design/shell";

const path = "/referrals";

export const metadata: Metadata = pageMetadata(path);

export default function ReferralsPage(): React.JSX.Element {
  return (
    <Shell path={path} script={<PageScript />}>
      <Top
        title="Referral program"
        line="Introduce a team that runs Kubernetes on Azure or AWS. Coming soon."
        buttons={
          <Buttons>
            <Button href="mailto:founders@zoorik.com?subject=Referral%20program">
              Write to us
            </Button>
            <Button href="/assessment" kind="line">
              See the free assessment
            </Button>
          </Buttons>
        }
      >
        <Cards n={3}>
          <Card
            title="A reward for you"
            icon="gift"
            shade={1}
            text="When the team you introduced becomes a customer."
          />
          <Card
            title="A saving for them"
            icon="coin"
            shade={2}
            text="Up to 60% less machine cost, and a cluster that stays secure."
          />
          <Card
            title="The first to know"
            icon="mail"
            shade={3}
            text="Write to us, and we will tell you first when the program opens."
          />
        </Cards>
      </Top>
      <Part id="how" title="How it will work">
        <Flow
          items={[
            {
              title: "Introduce a team",
              text: "Send us their name, or share the free assessment with them.",
            },
            {
              title: "They see their number",
              text: (
                <>
                  One command, <code>npx zoorik assess</code>, writes one PDF with their estimated
                  saving at list price.
                </>
              ),
            },
            {
              title: "You are rewarded",
              text: "The terms will be on this page when the program opens.",
            },
          ]}
        />
      </Part>
      <Side id="who" title="Who to introduce">
        <Facts
          items={[
            { name: "Platform teams", value: "They run clusters on AKS or Amazon EKS." },
            { name: "SRE and DevOps leads", value: "They keep those clusters running." },
            { name: "FinOps practitioners", value: "They answer for the cloud cost." },
          ]}
        />
      </Side>
      <Close />
    </Shell>
  );
}
