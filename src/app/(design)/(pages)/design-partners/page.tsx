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

const path = "/design-partners";

export const metadata: Metadata = pageMetadata(path);

export default function DesignPartnersPage(): React.JSX.Element {
  return (
    <Shell path={path} script={<PageScript />}>
      <Top
        title="Design partner program"
        line="Help shape what we build next. Open now for the first 10 partners."
        buttons={
          <Buttons>
            <Button href="mailto:founders@zoorik.com?subject=Design%20partner%20program">
              Apply
            </Button>
            <Button href="https://cal.com/zoorik/talk" kind="line">
              Book a demo
            </Button>
          </Buttons>
        }
      >
        <Cards n={3}>
          <Card
            title="Free on non-production"
            icon="gift"
            shade={1}
            text="Development, test and staging clusters cost you nothing."
          />
          <Card
            title="New features first"
            icon="bolt"
            shade={2}
            text="You use them before anybody else does."
          />
          <Card
            title="A direct line"
            icon="chat"
            shade={3}
            text="You work with the people who build Zoorik, not with a ticket queue."
          />
        </Cards>
      </Top>
      <Part id="how" title="How it works">
        <Flow
          items={[
            { title: "Apply", text: "Tell us about your clusters." },
            {
              title: "See your number",
              text: (
                <>
                  The <a href="/assessment">free assessment</a> shows your estimated saving at list
                  price.
                </>
              ),
            },
            {
              title: "Connect a cluster",
              text: "A non-production one, with one command, Helm or Terraform.",
            },
            {
              title: "Review together",
              text: "We go through your results with you and plan the next steps.",
            },
          ]}
        />
      </Part>
      <Side id="who" title="Who it is for">
        <Facts
          items={[
            { name: "Your team", value: "A platform team on AKS or Amazon EKS." },
            { name: "Your cluster", value: "A real one, for development, test or staging." },
            { name: "Your time", value: "Regular feedback calls with our team." },
          ]}
        />
      </Side>
      <Side id="questions" title="Questions">
        <Questions
          items={[
            {
              id: "do-you-publish-our-results",
              question: "Do you publish our results?",
              answer: "Only if you agree, as a case study, named or anonymised.",
            },
            {
              id: "what-about-production",
              question: "What about production?",
              answer: "On terms agreed with each partner.",
            },
          ]}
        />
      </Side>
      <Close />
    </Shell>
  );
}
