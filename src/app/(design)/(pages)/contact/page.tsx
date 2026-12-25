import type { Metadata } from "next";

import { PageScript } from "@/design/behaviour/page-script";
import { Button, Card, Cards, Close, Facts, Side, Top } from "@/design/kit";
import { pageMetadata } from "@/design/metadata";
import { Shell } from "@/design/shell";

const path = "/contact";

export const metadata: Metadata = pageMetadata(path);

export default function ContactPage(): React.JSX.Element {
  return (
    <Shell path={path} script={<PageScript />}>
      <Top title="Contact" line="You talk to the people who build Zoorik.">
        <Cards n={3}>
          <Card
            title="Book a demo"
            icon="cal"
            shade={1}
            text="A call of thirty minutes."
            foot={<Button href="https://cal.com/zoorik/talk">Pick a time</Button>}
          />
          <Card
            title="Write to us"
            icon="mail"
            shade={2}
            text="About anything. Leave out tokens, keys and other secrets."
            foot={
              <Button href="mailto:founders@zoorik.com" kind="line">
                founders@zoorik.com
              </Button>
            }
          />
          <Card
            title="Get support"
            icon="chat"
            shade={3}
            text="Tell us what you ran and what the console shows."
            foot={
              <Button href="https://zoorik.atlassian.net/helpcenter/support" kind="line">
                Open support
              </Button>
            }
          />
        </Cards>
      </Top>
      <Side id="topics" title="What is it about?">
        <Facts
          items={[
            {
              name: "Your assessment report",
              value: (
                <>
                  <a href="mailto:founders@zoorik.com?subject=Assessment">
                    Email&nbsp;us&nbsp;the&nbsp;PDF
                  </a>
                  , and a founder replies within 24 hours. No&nbsp;report&nbsp;yet?{" "}
                  <a href="/assessment">Run&nbsp;the&nbsp;assessment</a>
                </>
              ),
            },
            {
              name: "Buying through a marketplace",
              value: (
                <>
                  We can set up a private offer in AWS or Microsoft Marketplace.{" "}
                  <a href="mailto:founders@zoorik.com?subject=Marketplace">
                    Ask&nbsp;for&nbsp;an&nbsp;offer
                  </a>
                </>
              ),
            },
            {
              name: "Partners",
              value: (
                <>
                  The <a href="/design-partners">design partner program</a> is open now. The{" "}
                  <a href="/partners">partner</a> and <a href="/referrals">referral</a> programs are
                  coming soon.
                </>
              ),
            },
            {
              name: "Press",
              value: (
                <>
                  Our logo, colours and words are in <a href="/brand-assets">Brand&nbsp;assets</a>.
                </>
              ),
            },
            {
              name: "Jobs",
              value: (
                <>
                  No open roles right now.{" "}
                  <a href="/careers">Introduce&nbsp;yourself&nbsp;anyway</a>
                </>
              ),
            },
            {
              name: "A security issue",
              value: (
                <>
                  <a href="mailto:founders@zoorik.com?subject=Security">Write&nbsp;to&nbsp;us</a>.
                  Please do not test Zoorik’s security without our written permission.{" "}
                  <a href="/security#report">How&nbsp;we&nbsp;handle&nbsp;reports</a>
                </>
              ),
            },
            {
              name: "Privacy requests",
              value: (
                <>
                  Write from the address you sign in with, or the one you contacted us from. We
                  reply within 30&nbsp;days. <a href="/privacy#your-rights">Your&nbsp;rights</a>
                </>
              ),
            },
          ]}
        />
      </Side>
      <Side id="company" title="Company details">
        <Facts
          items={[
            { name: "Legal name", value: "Zoorik Private Limited" },
            { name: "Incorporated", value: "In India, 2026" },
            { name: "CIN", value: "U62011KA2026PTC228102" },
            {
              name: "Registered office",
              value:
                "Vaishnavi Signature, No. 78/9, Outer Ring Road, Bellandur, Bangalore South, Bangalore 560103, Karnataka, India",
            },
            {
              name: "Grievance officer and privacy contact (India)",
              value: (
                <>
                  Sheldon, CXO, handles grievances and answers questions about how we process your
                  personal data. Write to{" "}
                  <a href="mailto:founders@zoorik.com">founders@zoorik.com</a>, or by post to the
                  registered office.
                </>
              ),
            },
            {
              name: "Reply to a grievance",
              value: (
                <>
                  We acknowledge it within 2 working days and resolve it within 30&nbsp;days.{" "}
                  <a href="/privacy#contact">Privacy&nbsp;policy</a>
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
