import type { Metadata } from "next";

import { PageScript } from "@/design/behaviour/page-script";
import {
  Button,
  Buttons,
  Card,
  Cards,
  Cells,
  Close,
  Flow,
  Part,
  Rows,
  Side,
  Ticks,
  Top,
} from "@/design/kit";
import { pageMetadata } from "@/design/metadata";
import { Shell } from "@/design/shell";

const path = "/careers";

export const metadata: Metadata = pageMetadata(path);

export default function CareersPage(): React.JSX.Element {
  return (
    <Shell path={path} script={<PageScript />}>
      <Top
        title="Work at Zoorik"
        line="Help build the platform that keeps Kubernetes clusters secure and reduces their cost. No open roles right now."
        buttons={
          <Buttons>
            <Button href="mailto:founders@zoorik.com?subject=Introducing%20myself">
              Introduce yourself
            </Button>
            <Button href="https://www.linkedin.com/company/zoorik" kind="line">
              Follow us on LinkedIn
            </Button>
          </Buttons>
        }
      >
        <Cards n={2}>
          <Card title="What you will build" icon="nodes" shade={1}>
            <Ticks
              items={[
                "Safe changes to live clusters",
                "Kubernetes on AKS and EKS",
                "Java, Go and PostgreSQL",
              ]}
            />
          </Card>
          <Card title="How we work" icon="people" shade={2}>
            <Ticks
              items={["Remote first and asynchronous", "We write it down", "Results, not hours"]}
            />
          </Card>
        </Cards>
      </Top>
      <Part id="values" title="Our values">
        <Cells
          items={[
            { icon: "people", title: "Collaboration", text: "We get further together than alone." },
            {
              icon: "star",
              title: "Results for customers",
              text: "We reduce our customers’ cloud cost without breaking anything.",
            },
            {
              icon: "clock",
              title: "Efficiency",
              text: "We spend time and money on what matters, and we do it once.",
            },
            {
              icon: "globe",
              title: "Diversity, inclusion and belonging",
              text: "Good ideas come from everywhere.",
            },
            { icon: "swap", title: "Iteration", text: "Small steps add up faster than big plans." },
            { icon: "eye", title: "Transparency", text: "We share by default. It builds trust." },
          ]}
        />
      </Part>
      <Part id="hiring" title="How we hire" line="Six steps, all remote.">
        <Flow
          items={[
            { title: "Apply", text: "In writing" },
            { title: "Intro call", text: "Video call" },
            { title: "Skills interview", text: "Video call" },
            { title: "Values interview", text: "Video call" },
            { title: "Meet the founders", text: "Video call" },
            { title: "Offer", text: "In writing" },
          ]}
        />
      </Part>
      <Side
        id="join"
        title="Introduce yourself"
        line="Pick your field and write to us, even without an open role."
      >
        <Rows
          items={[
            {
              title: "Backend",
              href: "mailto:founders@zoorik.com?subject=Introducing%20myself%3A%20Backend",
            },
            {
              title: "Infra",
              href: "mailto:founders@zoorik.com?subject=Introducing%20myself%3A%20Infra",
            },
            {
              title: "Frontend",
              href: "mailto:founders@zoorik.com?subject=Introducing%20myself%3A%20Frontend",
            },
            {
              title: "Design",
              href: "mailto:founders@zoorik.com?subject=Introducing%20myself%3A%20Design",
            },
            {
              title: "Sales",
              href: "mailto:founders@zoorik.com?subject=Introducing%20myself%3A%20Sales",
            },
            {
              title: "Marketing",
              href: "mailto:founders@zoorik.com?subject=Introducing%20myself%3A%20Marketing",
            },
          ]}
        />
      </Side>
      <Close />
    </Shell>
  );
}
