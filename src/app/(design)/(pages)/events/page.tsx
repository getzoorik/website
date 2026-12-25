import type { Metadata } from "next";

import { EventsScript } from "@/design/behaviour/events-script";
import { PageScript } from "@/design/behaviour/page-script";
import { Close, More, Rows, Sheet, Side, Tabs, Top } from "@/design/kit";
import { pageMetadata } from "@/design/metadata";
import { Shell } from "@/design/shell";

import "@/styles/design/pages/events.css";

const path = "/events";

export const metadata: Metadata = pageMetadata(path);

export default function EventsPage(): React.JSX.Element {
  return (
    <Shell
      path={path}
      script={
        <>
          <EventsScript />
          <PageScript />
        </>
      }
    >
      <Top
        title="Events"
        line="Kubernetes, FinOps and cloud conferences in 2027. Check the organizer’s page before you book."
      >
        <Sheet>
          <div className="events-next" data-until="2027-01-22">
            <p className="events-day">22 January 2027</p>
            <div>
              <h2>Next: KCD Panama</h2>
              <p>
                Panama City, Panama. The first Kubernetes Community Day in Panama, with talks and
                hands-on&nbsp;sessions.
              </p>
              <More href="https://community2.cncf.io/events/details/cncf-kcd-panama-presents-kcd-panama/">
                Event page
              </More>
            </div>
          </div>
        </Sheet>
      </Top>
      <div className="wrap events-pick">
        <Tabs label="Subject" names={["All", "Kubernetes", "FinOps", "Cloud"]} />
      </div>
      <Side id="january" title="January" group>
        <Rows
          items={[
            {
              title: "FOSDEM",
              text: "Brussels, Belgium. A weekend of open source talks, run by developers.",
              href: "https://fosdem.org/2027/",
              left: "30–31 January",
              until: "2027-01-31",
              group: "cloud",
            },
          ]}
        />
      </Side>
      <Side id="february" title="February" group>
        <Rows
          items={[
            {
              title: "Conf42 FinOps",
              text: "Virtual. A free day of talks for engineers.",
              href: "https://www.conf42.com/finops2027",
              left: "4 February",
              until: "2027-02-04",
              group: "finops",
            },
            {
              title: "Tokenomicon + FinOps X London",
              text: "United Kingdom. The European edition of FinOps X.",
              href: "https://www.tokenomicon.com/eur/",
              left: "8–9 February",
              until: "2027-02-09",
              group: "finops",
            },
            {
              title: "Microsoft Frontier Tour Mumbai",
              text: "India. A free Microsoft day on AI and the cloud.",
              href: "https://aitour.microsoft.com/flow/microsoft/aitour27/citydirectory/page/citydirectory",
              left: "10 February",
              until: "2027-02-10",
              group: "cloud",
            },
            {
              title: "ContainerDays London",
              text: "United Kingdom. Two days on Kubernetes and platform engineering.",
              href: "https://www.containerdays.io/containerdays-london-2027/",
              left: "10–11 February",
              until: "2027-02-11",
              group: "kubernetes",
            },
            {
              title: "Microsoft Frontier Tour Bengaluru",
              text: "India. A free Microsoft day on AI and the cloud.",
              href: "https://aitour.microsoft.com/flow/microsoft/aitour27/citydirectory/page/citydirectory",
              left: "15 February",
              until: "2027-02-15",
              group: "cloud",
            },
            {
              title: "PlatformCon Live Day San Francisco",
              text: "United States. Two days on platform engineering.",
              href: "https://sanfrancisco.platformcon.com/",
              left: "24–25 February",
              until: "2027-02-25",
              group: "cloud",
            },
          ]}
        />
      </Side>
      <Side id="march" title="March" group>
        <Rows
          items={[
            {
              title: "Cloud Native Rejekts EU",
              text: "Barcelona, Spain. Free, on the weekend before KubeCon.",
              href: "https://cloud-native.rejekts.io/",
              left: "13–14 March",
              until: "2027-03-14",
              group: "kubernetes",
            },
            {
              title: "KubeCon + CloudNativeCon Europe",
              text: "Barcelona, Spain. The main European conference for Kubernetes.",
              href: "https://events.linuxfoundation.org/kubecon-cloudnativecon-europe/",
              left: "15–18 March",
              until: "2027-03-18",
              group: "kubernetes",
            },
          ]}
        />
      </Side>
      <Side id="april" title="April" group>
        <Rows
          items={[
            {
              title: "SCaLE 24x",
              text: "Pasadena, United States. Four days of open source, run by its community.",
              href: "https://www.socallinuxexpo.org/scale/24x",
              left: "1–4 April",
              until: "2027-04-04",
              group: "cloud",
            },
            {
              title: "Conf42 Infrastructure as Code",
              text: "Virtual. A free day on infrastructure as code.",
              href: "https://www.conf42.com/iac2027",
              left: "8 April",
              until: "2027-04-08",
              group: "kubernetes",
            },
            {
              title: "SREcon27 Americas",
              text: "Seattle, United States. USENIX’s conference for site reliability engineers.",
              href: "https://www.usenix.org/conference/srecon27americas",
              left: "12–14 April",
              until: "2027-04-14",
              group: "cloud",
            },
            {
              title: "KCD Washington DC",
              text: "United States. Held with DC State of the Stack.",
              href: "https://community2.cncf.io/events/details/cncf-kcd-washington-dc-presents-kcd-washington-dc-1/",
              left: "13 April",
              until: "2027-04-13",
              group: "kubernetes",
            },
            {
              title: "DevOpsDays Zurich",
              text: "Winterthur, Switzerland. Two days for the Swiss DevOps community.",
              href: "https://devopsdays.org/events/2027-zurich/welcome/",
              left: "14–15 April",
              until: "2027-04-15",
              group: "cloud",
            },
            {
              title: "Great International Developer Summit",
              text: "Bengaluru, India. Over 150 sessions on architecture, AI, DevOps and data.",
              href: "https://developersummit.com/",
              left: "27–30 April",
              until: "2027-04-30",
              group: "cloud",
            },
          ]}
        />
      </Side>
      <Side id="may" title="May" group>
        <Rows
          items={[
            {
              title: "Open Source Summit North America",
              text: "Vancouver, Canada. On Linux, cloud, security and AI.",
              href: "https://events.linuxfoundation.org/open-source-summit-north-america/",
              left: "17–19 May",
              until: "2027-05-19",
              group: "cloud",
            },
          ]}
        />
      </Side>
      <Side id="june" title="June" group>
        <Rows
          items={[
            {
              title: "Cloud Native Days France",
              text: "Paris, France. Experience reports for the French-speaking community.",
              href: "https://www.cloudnativedays.fr/",
              left: "3 June",
              until: "2027-06-03",
              group: "kubernetes",
            },
            {
              title: "Tokenomicon + FinOps X San Diego",
              text: "United States. The FinOps Foundation’s main conference.",
              href: "https://www.tokenomicon.com/us/",
              left: "7–10 June",
              until: "2027-06-10",
              group: "finops",
            },
            {
              title: "DevOpsCon London",
              text: "United Kingdom and virtual. On Kubernetes, CI/CD and platform engineering.",
              href: "https://devopscon.io/london/",
              left: "7–11 June",
              until: "2027-06-11",
              group: "kubernetes cloud",
            },
            {
              title: "PlatformCon Live Day London",
              text: "United Kingdom. Talks, demos and workshops on platform engineering.",
              href: "https://platformcon.com/live-day-london",
              left: "22 June",
              until: "2027-06-22",
              group: "cloud",
            },
            {
              title: "PlatformCon Live Day New York",
              text: "United States. Talks, demos and workshops on platform engineering.",
              href: "https://platformcon.com/live-day-nyc",
              left: "24 June",
              until: "2027-06-24",
              group: "cloud",
            },
          ]}
        />
      </Side>
      <Side id="august" title="August" group>
        <Rows
          items={[
            {
              title: "DevOpsDays Chicago",
              text: "United States. Two days of talks and open spaces on DevOps.",
              href: "https://devopsdays.org/events/2027-chicago/welcome/",
              left: "10–11 August",
              until: "2027-08-11",
              group: "cloud",
            },
            {
              title: "KubeCon + CloudNativeCon Japan",
              text: "Yokohama, Japan. Two days for Japan and Asia-Pacific.",
              href: "https://events.linuxfoundation.org/kubecon-cloudnativecon-japan/",
              left: "25–26 August",
              until: "2027-08-26",
              group: "kubernetes",
            },
          ]}
        />
      </Side>
      <Side id="september" title="September" group>
        <Rows
          items={[
            {
              title: "Open Source Summit Europe",
              text: "Glasgow, United Kingdom. On Linux, cloud, security and AI.",
              href: "https://events.linuxfoundation.org/open-source-summit-europe-2027/",
              left: "20–22 September",
              until: "2027-09-22",
              group: "cloud",
            },
          ]}
        />
      </Side>
      <Side id="october" title="October" group>
        <Rows
          items={[
            {
              title: "SREcon27 Europe, Middle East and Africa",
              text: "Dublin, Ireland. On reliability and large production systems.",
              href: "https://www.usenix.org/conference/srecon27emea",
              left: "5–7 October",
              until: "2027-10-07",
              group: "cloud",
            },
            {
              title: "Open Source Summit Korea",
              text: "Seoul, South Korea. From the Linux Foundation.",
              href: "https://events.linuxfoundation.org/open-source-summit-korea/",
              left: "14–15 October",
              until: "2027-10-15",
              group: "cloud",
            },
          ]}
        />
      </Side>
      <Side id="november" title="November" group>
        <Rows
          items={[
            {
              title: "KubeCon + CloudNativeCon North America",
              text: "New Orleans, United States. CNCF’s flagship conference for Kubernetes.",
              href: "https://events.linuxfoundation.org/kubecon-cloudnativecon-north-america-2027/",
              left: "8–11 November",
              until: "2027-11-11",
              group: "kubernetes",
            },
          ]}
        />
      </Side>
      <Side
        id="day-to-be-announced"
        title="Day to be announced"
        line="The month is set, the day is still open. KCD stands for Kubernetes Community Day."
        group
      >
        <Rows
          items={[
            {
              title: "KCD Pune",
              text: "India. Back after its 2024 edition.",
              href: "https://community2.cncf.io/kcd-pune/",
              left: "February",
              until: "2027-02-28",
              group: "kubernetes",
            },
            {
              title: "KCD Beijing",
              text: "China",
              href: "https://community2.cncf.io/kcd-beijing/",
              left: "March",
              until: "2027-03-31",
              group: "kubernetes",
            },
            {
              title: "KCD Guadalajara",
              text: "Mexico",
              href: "https://community2.cncf.io/kcd-guadalajara/",
              left: "April",
              until: "2027-04-30",
              group: "kubernetes",
            },
            {
              title: "KCD Hyderabad",
              text: "India",
              href: "https://kcdhyd.in/",
              left: "April",
              until: "2027-04-30",
              group: "kubernetes",
            },
            {
              title: "KCD Texas",
              text: "United States. The city is not set yet.",
              href: "https://community2.cncf.io/kcd-texas/",
              left: "April",
              until: "2027-04-30",
              group: "kubernetes",
            },
            {
              title: "KCD Czech & Slovak",
              text: "Czechia or Slovakia. The city is not set yet.",
              href: "https://community2.cncf.io/kcd-czech-slovak/",
              left: "May",
              until: "2027-05-31",
              group: "kubernetes",
            },
            {
              title: "KCD Helsinki",
              text: "Finland",
              href: "https://community2.cncf.io/kcd-helsinki/",
              left: "May",
              until: "2027-05-31",
              group: "kubernetes",
            },
            {
              title: "KCD Toronto",
              text: "Canada",
              href: "https://community2.cncf.io/kcd-toronto/",
              left: "May",
              until: "2027-05-31",
              group: "kubernetes",
            },
            {
              title: "DevOpsCon Berlin",
              text: "Germany and virtual. On Kubernetes, CI/CD and cloud platforms.",
              href: "https://devopscon.io/berlin/",
              left: "June",
              until: "2027-06-30",
              group: "kubernetes cloud",
            },
            {
              title: "KCD New York",
              text: "United States",
              href: "https://community2.cncf.io/kcd-new-york/",
              left: "June",
              until: "2027-06-30",
              group: "kubernetes",
            },
            {
              title: "KCD San Francisco Bay Area",
              text: "United States",
              href: "https://community2.cncf.io/kcd-sf-bay-area/",
              left: "June",
              until: "2027-06-30",
              group: "kubernetes",
            },
            {
              title: "PlatformCon Flagship Week",
              text: "Virtual. A week of platform engineering talks, free to stream.",
              href: "https://platformcon.com/",
              left: "June",
              until: "2027-06-30",
              group: "cloud",
            },
          ]}
        />
      </Side>
      <Close />
    </Shell>
  );
}
