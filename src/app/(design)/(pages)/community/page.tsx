import type { Metadata } from "next";

import { PageScript } from "@/design/behaviour/page-script";
import { Card, Cards, Close, More, Rows, Side, Top } from "@/design/kit";
import { pageMetadata } from "@/design/metadata";
import { Shell } from "@/design/shell";

const path = "/community";

export const metadata: Metadata = pageMetadata(path);

export default function CommunityPage(): React.JSX.Element {
  return (
    <Shell path={path} script={<PageScript />}>
      <Top title="Community" line="Where to ask about cloud cost on Kubernetes, Azure and AWS.">
        <Cards n={2}>
          <Card
            title="r/zoorik"
            icon="chat"
            shade={1}
            text="Ask the people who build Zoorik, and share your results."
            foot={<More href="https://www.reddit.com/r/zoorik">Join r/zoorik</More>}
          />
          <Card
            title="Zoorik News"
            icon="mail"
            shade={2}
            text="What we ship, and the news on Kubernetes, cloud cost and FinOps."
            foot={<More href="https://medium.com/zoorik">Subscribe on Medium</More>}
          />
        </Cards>
      </Top>
      <Side id="finops" title="FinOps">
        <Rows
          items={[
            {
              title: "FinOps Foundation Slack",
              text: "Practitioners discuss cloud cost in topic channels.",
              href: "https://www.finops.org/community/community-slack/",
            },
            {
              title: "r/FinOps",
              text: "Questions on cloud cost. Vendors must say when they promote.",
              href: "https://www.reddit.com/r/FinOps/",
            },
            {
              title: "FinOps meetups",
              text: "In-person meetups of the FinOps Foundation, city by city.",
              href: "https://www.finops.org/community/events/?prod_COR_EVENTS%5BrefinementList%5D%5Bevent_type%5D%5B0%5D=FinOps%20Meetup",
            },
          ]}
        />
      </Side>
      <Side id="kubernetes" title="Kubernetes">
        <Rows
          items={[
            {
              title: "r/kubernetes",
              text: "Cluster cost and resource requests come up often.",
              href: "https://www.reddit.com/r/kubernetes/",
            },
            {
              title: "#karpenter on Kubernetes Slack",
              text: "Setting up Karpenter and solving problems with it.",
              href: "https://slack.k8s.io/",
            },
            {
              title: "#opencost on CNCF Slack",
              text: "OpenCost users and maintainers on Kubernetes cost monitoring.",
              href: "https://slack.cncf.io/",
            },
          ]}
        />
      </Side>
      <Side id="on-azure" title="Azure">
        <Rows
          items={[
            {
              title: "r/AZURE",
              text: "Cost questions come up regularly.",
              href: "https://www.reddit.com/r/AZURE/",
            },
            {
              title: "FinOps on Microsoft Community Hub",
              text: "Microsoft’s board for FinOps, FOCUS and the FinOps toolkit.",
              href: "https://techcommunity.microsoft.com/category/azure/discussions/finops",
            },
            {
              title: "Cost Management on Microsoft Q&A",
              text: "Questions on Azure cost tracking and charges.",
              href: "https://learn.microsoft.com/en-us/answers/tags/118/azure-cost-management/",
            },
          ]}
        />
      </Side>
      <Side id="on-aws" title="AWS">
        <Rows
          items={[
            {
              title: "r/aws",
              text: "Surprise charges and cost optimization are regular topics.",
              href: "https://www.reddit.com/r/aws/",
            },
            {
              title: "Cloud Financial Management on AWS re:Post",
              text: "Budgets, Savings Plans and cost optimization.",
              href: "https://repost.aws/topics/TAF-OeSePUTO6-bKAVIv7NqQ/cloud-financial-management",
            },
            {
              title: "AWS User Groups",
              text: "Local groups run by their members, listed by country.",
              href: "https://builder.aws.com/community/user-groups",
            },
          ]}
        />
      </Side>
      <Side id="more" title="From Zoorik">
        <Rows
          items={[
            {
              title: "Events",
              text: "Conferences and community days on Kubernetes, FinOps and the cloud.",
              href: "/events",
            },
            {
              title: "Design partners",
              text: "Zoorik free on non-production clusters, for the first 10.",
              href: "/design-partners",
            },
          ]}
        />
      </Side>
      <Close />
    </Shell>
  );
}
