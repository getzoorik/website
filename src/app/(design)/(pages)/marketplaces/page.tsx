import type { Metadata } from "next";

import { PageScript } from "@/design/behaviour/page-script";
import { Button, Card, Cards, Close, Rows, Side, Top } from "@/design/kit";
import { AwsMark, MicrosoftMark } from "@/design/marks";
import { pageMetadata } from "@/design/metadata";
import { Shell } from "@/design/shell";

import "@/styles/design/pages/marketplaces.css";

const path = "/marketplaces";

export const metadata: Metadata = pageMetadata(path);

export default function MarketplacesPage(): React.JSX.Element {
  return (
    <Shell path={path} script={<PageScript />}>
      <Top
        title="Marketplaces"
        line={
          <>
            Buy Zoorik with the cloud account you already use. For a private offer,{" "}
            <a href="mailto:founders@zoorik.com?subject=Marketplace">write to us</a>.
          </>
        }
      >
        <Cards n={2}>
          <Card
            title={
              <>
                <span className="marketplaces-mark" aria-hidden="true">
                  <MicrosoftMark />
                </span>
                Microsoft Marketplace
              </>
            }
            foot={
              <Button
                href="https://marketplace.microsoft.com/en-us/product/zoorik.coral"
                kind="line"
              >
                Buy with Azure
              </Button>
            }
          />
          <Card
            title={
              <>
                <span className="marketplaces-mark" aria-hidden="true">
                  <AwsMark />
                </span>
                AWS Marketplace
              </>
            }
            foot={
              <Button href="mailto:founders@zoorik.com?subject=AWS%20Marketplace" kind="line">
                Get a private offer
              </Button>
            }
          />
        </Cards>
      </Top>
      <Side id="install" title="Install from">
        <Rows
          items={[
            {
              title: "Homebrew",
              text: "zoorikctl for macOS and Linux.",
              href: "https://github.com/getzoorik/homebrew-tap",
            },
            {
              title: "Scoop",
              text: "zoorikctl for Windows.",
              href: "https://github.com/getzoorik/scoop-bucket",
            },
            {
              title: "Artifact Hub",
              text: "The Helm chart of the Zoorik agent.",
              href: "https://artifacthub.io/packages/helm/zoorik/coral-agent",
            },
            {
              title: "Terraform Registry",
              text: "Modules for AKS and EKS.",
              href: "https://registry.terraform.io/namespaces/getzoorik",
            },
            {
              title: "PyPI",
              text: "The free assessment, with pip.",
              href: "https://pypi.org/project/zoorik/",
            },
            {
              title: "npm",
              text: "The free assessment, with npx.",
              href: "https://www.npmjs.com/package/zoorik",
            },
          ]}
        />
      </Side>
      <Side id="reviews" title="Reviews">
        <Rows
          items={[
            {
              title: "G2",
              text: "Read what teams say about Zoorik, or leave your own review.",
              href: "https://www.g2.com/products/zoorik-coral/reviews",
            },
          ]}
        />
      </Side>
      <Side id="web" title="On the web" line="Our code and company profiles.">
        <Rows
          items={[
            { title: "GitHub", href: "https://github.com/getzoorik" },
            { title: "Crunchbase", href: "https://www.crunchbase.com/organization/zoorik" },
            { title: "Wellfound", href: "https://wellfound.com/company/zoorik" },
            {
              title: "Tracxn",
              href: "https://tracxn.com/d/companies/zoorik/__0-HfxD5kpG4SADDRpAEc8XzSUYQVK-7bAubR7EZJjts",
            },
            { title: "F6S", href: "https://www.f6s.com/company/zoorik" },
            { title: "SaaS Browser", href: "https://saasbrowser.com/en/saas/1707340/zoorik" },
          ]}
        />
      </Side>
      <Close />
    </Shell>
  );
}
