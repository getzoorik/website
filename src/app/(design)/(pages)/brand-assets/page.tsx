import type { Metadata } from "next";

import { PageScript } from "@/design/behaviour/page-script";
import { Button, Buttons, Card, Cards, Close, Facts, Side, Top } from "@/design/kit";
import { pageMetadata } from "@/design/metadata";
import { Shell } from "@/design/shell";

import "@/styles/design/pages/brand-assets.css";

const path = "/brand-assets";

export const metadata: Metadata = pageMetadata(path);

export default function BrandAssetsPage(): React.JSX.Element {
  return (
    <Shell path={path} script={<PageScript />}>
      <Top
        title="Brand assets"
        line="The Zoorik logo, its colours and its words. Use the files as they are."
        buttons={
          <Buttons>
            <Button href="/brand-kit/zoorik-logo.zip" download>
              Download all files
            </Button>
          </Buttons>
        }
      >
        <Cards n={2}>
          <Card
            title="On white"
            className="brand-logo"
            picture={
              <div className="brand-stage">
                <img
                  src="/brand-kit/zoorik-logo-on-light.svg"
                  width={707}
                  height={184}
                  alt="The Zoorik logo on white"
                />
              </div>
            }
          >
            <p className="brand-files">
              <a
                href="/brand-kit/zoorik-logo-on-light.svg"
                download
                aria-label="Logo on white, SVG"
              >
                SVG
              </a>
              <a
                href="/brand-kit/zoorik-logo-on-light.png"
                download
                aria-label="Logo on white, PNG"
              >
                PNG
              </a>
              <a
                href="/brand-kit/zoorik-logo-on-light.pdf"
                download
                aria-label="Logo on white, PDF"
              >
                PDF
              </a>
            </p>
          </Card>
          <Card
            title="On charcoal"
            className="brand-logo"
            picture={
              <div className="brand-stage is-dark">
                <img
                  src="/brand-kit/zoorik-logo-on-dark.svg"
                  width={707}
                  height={184}
                  alt="The Zoorik logo on charcoal"
                />
              </div>
            }
          >
            <p className="brand-files">
              <a
                href="/brand-kit/zoorik-logo-on-dark.svg"
                download
                aria-label="Logo on charcoal, SVG"
              >
                SVG
              </a>
              <a
                href="/brand-kit/zoorik-logo-on-dark.png"
                download
                aria-label="Logo on charcoal, PNG"
              >
                PNG
              </a>
              <a
                href="/brand-kit/zoorik-logo-on-dark.pdf"
                download
                aria-label="Logo on charcoal, PDF"
              >
                PDF
              </a>
            </p>
          </Card>
        </Cards>
      </Top>
      <Side id="mark" title="More versions">
        <ul className="brand-list">
          <li>
            <span className="brand-small">
              <img
                src="/brand-kit/zoorik-mark-on-light.svg"
                width={96}
                height={96}
                alt=""
                loading="lazy"
                decoding="async"
              />
            </span>
            <div>
              <h3>Sign</h3>
              <p>On white or light grounds.</p>
            </div>
            <p className="brand-files">
              <a href="/brand-kit/zoorik-mark-on-light.svg" download aria-label="Sign, SVG">
                SVG
              </a>
              <a href="/brand-kit/zoorik-mark-on-light.png" download aria-label="Sign, PNG">
                PNG
              </a>
              <a href="/brand-kit/zoorik-mark-on-light.pdf" download aria-label="Sign, PDF">
                PDF
              </a>
            </p>
          </li>
          <li>
            <span className="brand-small is-dark">
              <img
                src="/brand-kit/zoorik-mark-on-dark.svg"
                width={96}
                height={96}
                alt=""
                loading="lazy"
                decoding="async"
              />
            </span>
            <div>
              <h3>Sign on charcoal</h3>
              <p>On dark grounds.</p>
            </div>
            <p className="brand-files">
              <a
                href="/brand-kit/zoorik-mark-on-dark.svg"
                download
                aria-label="Sign on charcoal, SVG"
              >
                SVG
              </a>
              <a
                href="/brand-kit/zoorik-mark-on-dark.png"
                download
                aria-label="Sign on charcoal, PNG"
              >
                PNG
              </a>
            </p>
          </li>
          <li>
            <span className="brand-small is-icon">
              <img
                src="/brand-kit/zoorik-icon.svg"
                width={96}
                height={96}
                alt=""
                loading="lazy"
                decoding="async"
              />
            </span>
            <div>
              <h3>App icon</h3>
              <p>Larger than 64 px.</p>
            </div>
            <p className="brand-files">
              <a href="/brand-kit/zoorik-icon.svg" download aria-label="App icon, SVG">
                SVG
              </a>
              <a href="/brand-kit/zoorik-icon.png" download aria-label="App icon, PNG">
                PNG
              </a>
            </p>
          </li>
          <li>
            <span className="brand-small is-icon">
              <img
                src="/brand-kit/zoorik-icon-small.svg"
                width={96}
                height={96}
                alt=""
                loading="lazy"
                decoding="async"
              />
            </span>
            <div>
              <h3>Small icon</h3>
              <p>From 16 to 64 px, and for a browser&nbsp;tab.</p>
            </div>
            <p className="brand-files">
              <a href="/brand-kit/zoorik-icon-small.svg" download aria-label="Small icon, SVG">
                SVG
              </a>
              <a href="/brand-kit/zoorik-icon-small-64.png" download aria-label="Small icon, PNG">
                PNG
              </a>
              <a href="/brand-kit/favicon.ico" download aria-label="Small icon, ICO">
                ICO
              </a>
            </p>
          </li>
          <li>
            <span className="brand-small is-round">
              <img
                src="/brand-kit/zoorik-profile-dark.svg"
                width={96}
                height={96}
                alt=""
                loading="lazy"
                decoding="async"
              />
            </span>
            <div>
              <h3>Profile picture</h3>
              <p>For LinkedIn, X and GitHub.</p>
            </div>
            <p className="brand-files">
              <a
                href="/brand-kit/zoorik-profile-dark.png"
                download
                aria-label="Profile picture, Dark"
              >
                Dark
              </a>
              <a
                href="/brand-kit/zoorik-profile-white.png"
                download
                aria-label="Profile picture, White"
              >
                White
              </a>
            </p>
          </li>
          <li>
            <span className="brand-small is-blue">
              <img
                src="/brand-kit/zoorik-logo-one-colour-white.svg"
                width={96}
                height={96}
                alt=""
                loading="lazy"
                decoding="async"
              />
            </span>
            <div>
              <h3>One colour</h3>
              <p>On a colour or a photo, or in one&nbsp;ink.</p>
            </div>
            <p className="brand-files">
              <a
                href="/brand-kit/zoorik-logo-one-colour-white.svg"
                download
                aria-label="One colour, White"
              >
                White
              </a>
              <a
                href="/brand-kit/zoorik-logo-one-colour-dark.svg"
                download
                aria-label="One colour, Ink"
              >
                Ink
              </a>
              <a
                href="/brand-kit/zoorik-logo-one-colour-black.svg"
                download
                aria-label="One colour, Black"
              >
                Black
              </a>
            </p>
          </li>
        </ul>
      </Side>
      <Side id="rules" title="Space and size">
        <div className="brand-space">
          <svg
            viewBox="0 0 799.400 276"
            role="img"
            aria-label="The logo with free space of a quarter of the sign’s height on every side"
          >
            <path
              fill="#BFDCF9"
              d="M0 0h46v46H0zM753.400 0h46v46h-46zM0 230h46v46H0zM753.400 230h46v46h-46z"
            />
            <path
              fill="none"
              stroke="#7DB5F0"
              vectorEffect="non-scaling-stroke"
              d="M0 0h799.400v276H0zM46 0v276M753.400 0v276M0 46h799.400M0 230h799.400"
            />
            <image
              href="/brand-kit/zoorik-logo-on-light.svg"
              x="46"
              y="46"
              width="707.400"
              height="184"
            />
          </svg>
        </div>
        <Facts
          items={[
            {
              name: "Free space",
              value: "At least a quarter of the sign’s height, on every side.",
            },
            {
              name: "Smallest size",
              value:
                "24 px high with the name, 32 px in one colour. Below that, use the small icon.",
            },
            {
              name: "Never",
              value:
                "Stretch, turn, recolour, redraw or retype it, or add a shadow, an outline or an effect.",
            },
          ]}
        />
      </Side>
      <Side id="colours" title="Colours">
        <ul className="brand-colours">
          <li>
            <i style={{ background: "#D93D12" }} aria-hidden="true" />
            <h3>Orange</h3>
            <p>
              <code>#D93D12</code>
              <br />
              RGB&nbsp;217,&nbsp;61,&nbsp;18
            </p>
            <p>Buttons.</p>
          </li>
          <li>
            <i style={{ background: "#0375DA" }} aria-hidden="true" />
            <h3>Blue</h3>
            <p>
              <code>#0375DA</code>
              <br />
              RGB&nbsp;3,&nbsp;117,&nbsp;218
            </p>
            <p>Badges and checks.</p>
          </li>
          <li>
            <i style={{ background: "#1F2827" }} aria-hidden="true" />
            <h3>Charcoal</h3>
            <p>
              <code>#1F2827</code>
              <br />
              RGB&nbsp;31,&nbsp;40,&nbsp;39
            </p>
            <p>Dark grounds.</p>
          </li>
          <li>
            <i style={{ background: "#0B0E24" }} aria-hidden="true" />
            <h3>Ink</h3>
            <p>
              <code>#0B0E24</code>
              <br />
              RGB&nbsp;11,&nbsp;14,&nbsp;36
            </p>
            <p>Headings and text.</p>
          </li>
        </ul>
      </Side>
      <Side id="type" title="Typefaces">
        <Facts
          items={[
            {
              name: (
                <>
                  <span className="brand-face">Barlow</span>
                </>
              ),
              value: "Every heading, and the name in the logo.",
            },
            {
              name: (
                <>
                  <span className="brand-face is-inter">Inter</span>
                </>
              ),
              value: "Every other word.",
            },
            {
              name: (
                <>
                  <span className="brand-face is-mono">IBM Plex Mono</span>
                </>
              ),
              value: "Commands and names of apps, nothing else.",
            },
          ]}
          className="brand-type"
        />
      </Side>
      <Side
        id="words"
        title="How to write about us"
        line={
          <>
            Use these words as they are. For anything else,{" "}
            <a href="mailto:founders@zoorik.com?subject=Brand%20assets">write to us</a>.
          </>
        }
      >
        <Facts
          items={[
            { name: "Name", value: "Zoorik, with a capital Z. Only the logo has a small z." },
            { name: "What it is", value: "Unified Kubernetes Infrastructure Optimization" },
            {
              name: "In one sentence",
              value:
                "Zoorik continuously secures and optimizes Kubernetes infrastructure, reducing costs and security risks autonomously without downtime.",
            },
            {
              name: "For press and partner pages",
              value:
                "Zoorik is one autonomous platform for AKS and EKS. It keeps Kubernetes clusters secure and reduces their cost, without downtime. The company is Zoorik Private Limited, Bangalore, India.",
            },
          ]}
        />
      </Side>
      <Close />
    </Shell>
  );
}
