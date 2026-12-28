import type { JSX, ReactNode } from "react";

import { routes } from "@/config/site";

import { classes } from "./classes";
import { GroundPreload } from "./ground-preload";
import { Badge, Icon, type IconName } from "./icons";
import { Cells, Film, Glass, Links, More, P, Stores, Ticks, vars } from "./kit";
import { AppleMark, LinuxMark, WindowsMark } from "./marks";
import { Terminal } from "./terminal";

/** The parts of the home page, in the order they stand on it. */

/** One of the six things Zoorik does, as a card of the first screen; it leads to its own place further down. */
interface Offer {
  readonly at: string;
  readonly icon: IconName;
  readonly title: string;
  readonly ticks: readonly string[];
  readonly more: string;
}

const cost: readonly Offer[] = [
  {
    at: "monitoring",
    icon: "chart",
    title: "Monitoring",
    ticks: [
      "Shows where every dollar goes",
      "Finds capacity nobody uses",
      "Proves every dollar you save",
    ],
    more: "Live cost, use and savings across all your clusters, in one place.",
  },
  {
    at: "workloads",
    icon: "workloads",
    title: "Workload optimization",
    ticks: [
      "Ends over-provisioning",
      "Resizes live apps, no restart",
      "Scales up when traffic surges",
    ],
    more: "Every app gets the CPU and memory it really needs, with no work for your engineers.",
  },
  {
    at: "nodes",
    icon: "nodes",
    title: "Node optimization",
    ticks: ["Reduces cost up to 60%", "Rebalances to cheaper machines", "Removes every spare node"],
    more: "Your apps run on the fewest and cheapest machines that fit, and keep running while they move.",
  },
];

const security: readonly Offer[] = [
  {
    at: "scanning",
    icon: "patch",
    title: "Vulnerability patching",
    ticks: [
      "Finds every known vulnerability",
      "Fixes exploited flaws at once",
      "Patches live apps, no downtime",
    ],
    more: "Patches your own and third-party images, without a rebuild or a change to your code.",
  },
  {
    at: "risks",
    icon: "constraints",
    title: "Security hardening",
    ticks: [
      "Checks CIS settings 24/7",
      "Fixes risks in one click",
      "Writes network policies for you",
    ],
    more: "Every fix is tried on one copy first, and undone by itself if it fails.",
  },
  {
    at: "threats",
    icon: "eye",
    title: "Threat protection",
    ticks: [
      "Blocks attacks before they run",
      "Catches attacks in real time",
      "Keeps apps up under attack",
    ],
    more: "A clean copy takes over, the attacked one is cut off, and your customers notice nothing.",
  },
];

function Offers({ offers }: { offers: readonly Offer[] }): JSX.Element {
  return (
    <ul>
      {offers.map(({ at, icon, title, ticks, more }) => (
        <li className="duo-card" key={at}>
          <Badge icon={icon} />
          <h2>
            <a href={`#${at}`}>
              <span>{title}</span>
            </a>
          </h2>
          <div className="duo-say">
            <Ticks items={ticks} />
            <div className="duo-more">
              <P>{more}</P>
              <span className="more" aria-hidden="true">
                Learn more
              </span>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

const CostTab = (): JSX.Element => (
  <>
    <Icon name="coin" />
    Cloud cost
  </>
);
const SecurityTab = (): JSX.Element => (
  <>
    <Icon name="guard" />
    Security
  </>
);

/** The first screen: what Zoorik is, and the switch between its two halves. */
export function FirstScreen(): JSX.Element {
  return (
    <section className="hero">
      <GroundPreload />
      <div className="air" aria-hidden="true">
        <i />
        <i />
      </div>
      <div className="wrap hero-say">
        <h1>Unified Kubernetes Infrastructure Optimization</h1>
        <p className="lead">
          Zoorik continuously secures and optimizes Kubernetes infrastructure, reducing costs and
          security risks autonomously without&nbsp;downtime.
        </p>
      </div>
      <div className="wrap duo" data-on="0">
        <div className="duo-tabs" role="tablist" aria-label="What Zoorik does">
          <button
            type="button"
            role="tab"
            id="tab-cost"
            aria-controls="do-cost"
            aria-selected="true"
          >
            <CostTab />
          </button>
          <button
            type="button"
            role="tab"
            id="tab-security"
            aria-controls="do-security"
            aria-selected="false"
            tabIndex={-1}
          >
            <SecurityTab />
          </button>
          <div className="duo-lit" aria-hidden="true">
            <span>
              <CostTab />
            </span>
            <span>
              <SecurityTab />
            </span>
          </div>
        </div>
        <div className="duo-tree" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className="duo-sets">
          <div className="duo-set is-on" id="do-cost" role="tabpanel" aria-labelledby="tab-cost">
            <Offers offers={cost} />
          </div>
          <div className="duo-set" id="do-security" role="tabpanel" aria-labelledby="tab-security">
            <Offers offers={security} />
          </div>
        </div>
      </div>
      <Stores className="wrap" lead="Install Zoorik as a Kubernetes extension" />
    </section>
  );
}

/** One step of a pinned picture: its words, and the picture as it stands at that step for a reader without scripting. */
function Say({
  id,
  icon,
  title,
  text,
  seen,
  first,
  focus,
}: {
  id: string;
  icon: IconName;
  title: string;
  text: string;
  /** What the picture shows at this step, for a reader who cannot see it. */
  seen: string;
  first?: boolean;
  /** The step can take the focus from a link that leads to it. */
  focus?: boolean;
}): JSX.Element {
  return (
    <article className={classes("say", first && "is-on")} id={id} tabIndex={focus ? -1 : undefined}>
      <div>
        <Badge icon={icon} />
        <h3>{title}</h3>
        <P>{text}</P>
        <p className="sr">{seen}</p>
      </div>
      <div className="shot" aria-hidden="true">
        <canvas />
        <noscript>
          <img src={`/design/drawn/${id}.jpg`} alt="" loading="lazy" />
        </noscript>
      </div>
    </article>
  );
}

function Scene(): JSX.Element {
  return (
    <div className="scene" aria-hidden="true">
      <canvas />
    </div>
  );
}

/** Cost: one cluster that gets smaller in three steps while the reader scrolls. */
export function Cost(): JSX.Element {
  return (
    <section className="part" id="cost">
      {/* the address older links and e-mails carry */}
      <span id="kubernetes" />
      <div className="wrap">
        <div className="head">
          <h2>
            Pay only for <em>the machines you need.</em>
          </h2>
          <p>
            Zoorik continuously matches your machines to what your apps really use, so your cost
            goes down without&nbsp;downtime.
          </p>
        </div>
        <div
          className="tale"
          data-from="0"
          style={vars({ "--n": "3", "--g": "var(--ground-day)" })}
        >
          <Scene />
          <Say
            first
            id="monitoring"
            icon="chart"
            title="Monitoring"
            text="Know where every dollar goes: what each cluster and machine costs, what nobody uses, and what Zoorik has saved you."
            seen="Five nodes with seven apps each. A light runs from the Zoorik logo through every node and shows, for each app, the small part it uses and the large part it does not use."
          />
          <Say
            id="workloads"
            icon="workloads"
            title="Workload optimization"
            text="Stop paying for CPU and memory your apps never use. Zoorik resizes them while they run, with no restart and no work for you."
            seen="The light passes again, and the part that no app used is gone. More than half of every node is free."
          />
          <Say
            id="nodes"
            icon="nodes"
            title="Node optimization"
            text="Zoorik rebalances your cluster onto fewer and cheaper machines while your apps keep running, and removes every spare node."
            seen="The apps of the last two nodes move into the free room of the first two. The two empty nodes are gone, three are left."
          />
        </div>
        <div className="extra" id="non-production">
          <h3>
            Extra savings on <span className="keep">non-production clusters</span>
          </h3>
          <p>
            <b>Spot machines</b>Test and staging run at Spot prices, the lowest your cloud offers.
          </p>
          <p>
            <b>Hibernation</b>Clusters sleep at night and on weekends, and wake up before your team
            does.
          </p>
        </div>
      </div>
    </section>
  );
}

/** Security: the shield, whose plates are the apps, in four steps. */
export function Security(): JSX.Element {
  return (
    <section className="part dark" id="security">
      <div className="wrap">
        <div className="head">
          <h2>
            Keep your cluster secure, <em>from the image to the running app.</em>
          </h2>
          <p>
            Zoorik finds the problems, fixes them, and stops attacks while your apps
            keep&nbsp;running.
          </p>
        </div>
        <div className="ward" data-from="3">
          {[0, 1, 2, 3].map((i) => (
            <i className="spot" key={i} style={vars({ "--i": i })} />
          ))}
          <div className="ward-in">
            <Scene />
            <Say
              first
              focus
              id="scanning"
              icon="scan"
              title="Vulnerability scanning"
              text="Finds every known vulnerability in every image you run, every day, and puts the ones attackers use right now first."
              seen="Your apps are the plates of one large shield, with Zoorik in the middle. A light goes round it like a radar. The plates it has checked turn blue, seven with a known flaw stay empty with an orange edge, and the one that attackers are using now moves to the top in solid orange."
            />
            <Say
              focus
              id="patching"
              icon="patch"
              title="Vulnerability patching"
              text="Patches every fixable operating system flaw without a rebuild, a code change or downtime, in third-party images too. Exploited flaws are fixed at once."
              seen="The light goes round again, and behind it all seven empty plates are filled."
            />
            <Say
              focus
              id="risks"
              icon="constraints"
              title="Security hardening"
              text="Checks AKS and EKS against the CIS benchmarks around the clock. One click fixes a risky setting, and Zoorik writes your network policies."
              seen="The light goes round and finds eight plates with an open lock. Fix now is pressed, and seven of the locks close. For the last one the fix is shown."
            />
            <Say
              focus
              id="threats"
              icon="eye"
              title="Threat protection"
              text="Blocks attacks before they run and catches them live. A clean copy takes over, the attacked app is cut off, and you keep the evidence."
              seen="One app is attacked. A clean copy of it starts, and when it is ready it pushes the attacked one out of the shield and takes its place."
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/** The film's chapters: where each one starts, in seconds. The files hold a full picture at each of these. */
const chapters: readonly (readonly [number, string])[] = [
  [0, "Connect"],
  [32.1, "Monitoring"],
  [43.3, "Workload optimization"],
  [71, "Node optimization"],
  [83.25, "Rebalancing"],
  [104.35, "Impact"],
  [113.35, "Vulnerability patching"],
  [140.9, "Security hardening"],
  [159.8, "Threat protection"],
  [177.6, "Settings"],
];

export function Action(): JSX.Element {
  return (
    <section className="part" id="film">
      <div className="wrap">
        <div className="head">
          <h2>
            See Kubernetes optimization <em>in action.</em>
          </h2>
          <p>
            Watch how Zoorik continuously secures your cluster and reduces its cost, autonomously
            without&nbsp;downtime.
          </p>
        </div>
        <Film lazy />
        <ol className="chapters" aria-label="Chapters of the film">
          {chapters.map(([at, name]) => (
            <li key={at}>
              <button type="button" data-at={at}>
                {name}
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** What Zoorik saved on our own cluster. */
export function Saved(): JSX.Element {
  return (
    <section className="saved" id="saved">
      <div className="wrap">
        <h2>
          <b>58%</b>{" "}
          <span>
            less machine cost on our own cluster, <br />
            eight days after we connected Zoorik.
          </span>
        </h2>
        <a className="btn btn-white" href={routes.caseStudyCoralDevCluster}>
          Read the study
        </a>
      </div>
    </section>
  );
}

export function Safe(): JSX.Element {
  return (
    <section className="part" id="safe">
      <div className="wrap">
        <div className="head">
          <h2>Safe to run in your cluster.</h2>
          <Links>
            <More href={routes.security}>Read about security</More>
            <More href={routes.trust}>Visit the trust center</More>
          </Links>
        </div>
        <Cells
          items={[
            {
              icon: "role",
              title: "You stay in control",
              text: "Zoorik does only what you allow, and you can take it back at any time. We never hold your cloud keys.",
            },
            {
              icon: "out",
              title: "No open doors",
              text: "Nothing from outside connects into your cluster. Not even us.",
            },
            {
              icon: "lock",
              title: "Your Secrets stay yours",
              text: "Zoorik never reads the Secrets in your cluster.",
            },
            {
              icon: "signed",
              title: "Software you can verify",
              text: "Every image we install is signed, so your security team knows exactly what it is and where it comes from.",
            },
            {
              icon: "data",
              title: "Encrypted, in India",
              text: "Your data is kept in Central India, encrypted at rest and in transit.",
            },
            {
              icon: "person",
              title: "No new password",
              text: "Your team signs in with the Microsoft or Google accounts it already has.",
            },
          ]}
        />
      </div>
    </section>
  );
}

const System = ({ name, children }: { name: string; children: ReactNode }): JSX.Element => (
  <span role="img" aria-label={name}>
    {children}
  </span>
);

/** The start in three steps, beside the terminal that types them. */
export function Start(): JSX.Element {
  return (
    <section className="part pale" id="start">
      <div className="wrap">
        <div className="head">
          <h2>Getting started is simple.</h2>
        </div>
        <div className="row">
          <div className="row-say">
            <ol className="steps">
              <li>
                <h3>Sign up</h3>
                <p>Your team uses the accounts it already&nbsp;has.</p>
                <a className="btn" href={routes.signup}>
                  Sign up for free
                </a>
              </li>
              <li>
                <h3>Install zoorikctl</h3>
                <p className="for">
                  One command for{" "}
                  <System name="macOS">
                    <AppleMark />
                  </System>{" "}
                  <System name="Linux">
                    <LinuxMark />
                  </System>{" "}
                  <System name="Windows">
                    <WindowsMark />
                  </System>
                </p>
              </li>
              <li>
                <h3>Connect your cluster</h3>
                <p>Run the command on your terminal.</p>
              </li>
            </ol>
          </div>
          <div className="stage" data-show="terminal" style={vars({ "--g": "var(--ground-film)" })}>
            <Terminal />
          </div>
        </div>
      </div>
    </section>
  );
}

export function Articles(): JSX.Element {
  return (
    <section className="part" id="learn">
      <div className="wrap">
        <div className="head">
          <h2>Learn how to reduce cluster cost.</h2>
          <Links>
            <More href={routes.learn}>All articles</More>
          </Links>
        </div>
        <Glass
          items={[
            {
              picture: "falling",
              title: "Kubernetes cost optimization",
              text: "Smaller requests free room, but the cost goes down only when a machine is removed.",
              href: routes.kubernetesCostOptimization,
            },
            {
              picture: "rings",
              title: "Kubernetes requests vs limits",
              text: "Requests, not use, decide how many machines you pay for.",
              href: routes.requestsVsLimits,
            },
            {
              picture: "crossing",
              title: "Karpenter vs Cluster Autoscaler",
              text: "How each one adds and removes machines, and which to run on AWS or Azure.",
              href: routes.karpenterVsClusterAutoscaler,
            },
          ]}
        />
      </div>
    </section>
  );
}
