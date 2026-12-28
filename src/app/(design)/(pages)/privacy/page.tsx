import type { Metadata } from "next";

import { PageScript } from "@/design/behaviour/page-script";
import { Blocks, Doc, HelpLine, Section, Table, Top, rich } from "@/design/kit";
import { pageMetadata } from "@/design/metadata";
import { Shell } from "@/design/shell";

import "@/styles/design/pages/privacy.css";

const path = "/privacy";

export const metadata: Metadata = pageMetadata(path);

export default function PrivacyPage(): React.JSX.Element {
  return (
    <Shell path={path} script={<PageScript />}>
      <Top
        title="Privacy policy"
        line="What we collect, why, and how you can see, correct or delete it."
        kind="read"
      />
      <Doc
        intro={
          <>
            <p>Effective 28 December 2026 · Version&nbsp;1.7</p>
            <p>
              This policy explains what personal data Zoorik collects, why, who we share it with,
              where we keep it, how long we keep it, and how you can see, correct or delete it.
              Where a point is technical, we say exactly what&nbsp;happens.
            </p>
          </>
        }
      >
        <Section id="short-version" title="The short version">
          <ul>
            <li>You sign in to Zoorik with Microsoft or Google. We never see your password.</li>
            <li>
              We keep your name, your email address and your sign-in details so that you can use
              Zoorik.
            </li>
            <li>
              The Zoorik agent sends us usage figures, an inventory of your nodes and workloads, and
              events. Its Kubernetes permissions do not let it read your Secrets or ConfigMaps. Its
              node daemon runs as root on each Linux node so that it can move running pods; the
              daemon has no connection to Zoorik, and nothing it can reach is sent to us.
            </li>
            <li>
              zoorik.com has no forms that send what you enter. Cloudflare hosts it, measures visits
              and checks for bots, Microsoft Clarity records how visitors use its pages, and Google
              Analytics counts visits, with cookies outside the EEA, the UK and Switzerland.
            </li>
            <li>
              The free assessment scripts upload nothing. You decide whether to email us the file
              they write.
            </li>
            <li>
              The Zoorik service’s data are stored in Microsoft Azure, in the Central India region.
            </li>
            <li>
              To see, correct, export or delete your data, email{" "}
              <a href="mailto:founders@zoorik.com">founders@zoorik.com</a>.
            </li>
          </ul>
        </Section>
        <Section id="who-we-are" title="1. Who we are">
          <p>
            “Zoorik”, “we” and “us” mean Zoorik Private Limited, a company incorporated in India,
            CIN U62011KA2026PTC228102, with its registered office at Vaishnavi Signature, No. 78/9,
            Outer Ring Road, Bellandur, Bangalore South, Bangalore 560103,&nbsp;Karnataka.
          </p>
          <p>
            Zoorik makes one product, also called Zoorik, which rebalances Kubernetes clusters on
            Azure and AWS. You can reach us at{" "}
            <a href="mailto:founders@zoorik.com">founders@zoorik.com</a>.{" "}
            <a href="#contact">Section&nbsp;15</a> names our grievance officer.
          </p>
        </Section>
        <Section id="scope" title="2. What this policy covers">
          <ul>
            <li>
              <b>zoorik.com</b>, including zoorik.com/login and zoorik.com/assessment.
              www.zoorik.com and our other domains only redirect to zoorik.com.
            </li>
            <li>
              <b>Zoorik</b>: the service and its console, currently at dev.zoorik.com/coral.
            </li>
            <li>
              <b>The Zoorik agent</b> and its node daemon, which you install in your own clusters.
            </li>
            <li>
              <b>zoorikctl</b>, our command-line tool, downloaded through get.zoorik.com, and{" "}
              <b>our Helm chart and Terraform modules</b>, which you can use instead of zoorikctl to
              install the Zoorik agent and create its cloud identity.
            </li>
            <li>
              <b>The free assessment</b>: the <code>zoorik</code> package on npm and PyPI, which you
              run with{" "}
              <code>
                npx <span className="one">-y</span> zoorik assess
              </code>
              , and the older scripts at zoorik.com/assess/k8s and zoorik.com/assess/disks.
            </li>
            <li>
              <b>Email</b> you send us, <b>calls</b> you book with us, and{" "}
              <b>leads and subscriptions</b> that reach us from Microsoft Marketplace and AWS
              Marketplace.
            </li>
          </ul>
          <p>
            <b>What other companies do for themselves.</b> When you sign in with Microsoft or
            Google, book a call through Cal.com, download from GitHub, or visit zoorik.com while
            Microsoft Clarity and Google Analytics record the visit, those companies also use your
            data for their own purposes, under their own privacy policies. This policy covers what
            reaches Zoorik and what those companies do for us (<a href="#sharing">section&nbsp;7</a>
            ). It does not cover sites we only link to, such as LinkedIn, X, Reddit, Medium, our
            YouTube channel, and the AI assistants our footer opens with a question about the page
            (ChatGPT, Claude, Perplexity and Grok).
          </p>
        </Section>
        <Section id="roles" title="3. Our two roles">
          <p>
            <b>We decide how the data is used (controller).</b> This covers your Zoorik account, our
            website, email you send us, calls you book, Marketplace leads and subscriptions,
            assessment files you send us, and our own logs. India’s Digital Personal Data Protection
            Act, 2023 (the DPDP Act) calls this role a “Data Fiduciary”; the GDPR calls it a
            “controller”.
          </p>
          <p>
            <b>We act for our customer (processor).</b> When an organisation connects a cluster, the
            Zoorik agent sends us data about that cluster (
            <a href="#cluster-data">section&nbsp;4.2</a>). The customer organisation is the
            controller of that data. We use it only to provide Zoorik to that customer, under the
            customer’s agreement with us.
          </p>
          <p>
            If your personal data appears in a customer’s cluster data, that customer’s privacy
            notice applies, so please contact them. If you contact us instead, we will refer you
            to&nbsp;them.
          </p>
        </Section>
        <Section id="what-we-collect" title="4. What we collect, and why">
          <p>
            <b>Legal basis in India.</b> Under India’s DPDP Act, we use the data in{" "}
            <a href="#account">sections&nbsp;4.1</a>, <a href="#zoorikctl">4.3</a> and{" "}
            <a href="#email-calls-leads">4.6</a> because you, or the person who connected your
            organisation, gave it to us or let our products read it for that purpose (section
            {"\u00a0"}7(a) of the Act). If you tell us you no longer want us to use it, we stop. We
            do not rely on your consent for anything else. The “Legal basis” entries below are the
            bases under the GDPR (<a href="#rights-eu-uk">section&nbsp;11.3</a>).
          </p>
          <h3 id="account">4.1 Your Zoorik account</h3>
          <p>
            You sign in with Microsoft (a work, school or personal account) or Google. Your browser
            goes to them, they check your password, and they send us a signed sign-in token. We ask
            only for your basic profile and email address (the <code>openid</code>,{" "}
            <code>profile</code> and <code>email</code> scopes). We keep only the facts in that
            token, and no Microsoft or Google token.
          </p>
          <Table
            head={["What we keep", "Why", "Legal basis"]}
            rows={[
              [
                rich(
                  <>
                    <span className="kept">
                      Your email address, whether it is verified (Google must confirm it or we
                      refuse the sign-in; for Microsoft work accounts we use Microsoft’s flag that
                      your organisation owns the email domain, and we treat personal Microsoft
                      accounts as unverified), and your display name
                    </span>
                  </>,
                ),
                "To create your account, recognise you and show your name",
                "To provide Zoorik under our contract with you or your organisation; where the contract is with your organisation, our legitimate interest in providing the service it bought",
              ],
              [
                rich(
                  <>
                    <span className="kept">
                      Your sign-in identity: the provider and its issuer, your id there (your
                      Microsoft Entra object id or Google account id), your directory (your
                      Microsoft tenant id or Google Workspace domain), and when we first and last
                      saw this sign-in
                    </span>
                  </>,
                ),
                "To recognise you each time you sign in",
                "As above",
              ],
              [
                rich(
                  <>
                    <span className="kept">
                      Your organisation’s name and status (active, suspended or closed), and your
                      role in it (Owner, Admin or Viewer)
                    </span>
                  </>,
                ),
                "To group your organisation’s people and clusters, and to decide what you can see and do",
                "As above",
              ],
              [
                rich(
                  <>
                    <span className="kept">
                      Each connect token you create (each time you click Connect): who created it
                      and in which organisation, whether you turned on Workload optimization and
                      Node optimization, when it was issued, expired and used, and which cluster it
                      connected. We store only a fingerprint (SHA-256 digest) of the token
                    </span>
                  </>,
                ),
                "To connect your cluster securely, and to record who connected it",
                "As above, and our legitimate interest in security",
              ],
              [
                rich(
                  <>
                    <span className="kept">
                      Your session: a fingerprint of your session token, your person id, email
                      address and display name, an anti-forgery (CSRF) token and timestamps
                    </span>
                  </>,
                ),
                "To keep you signed in and block forged requests",
                "As above",
              ],
            ]}
            widths={[41.7, 27.8, 30.5]}
          />
          <p className="sub">
            <b>Your organisation</b>
          </p>
          <ul>
            <li>
              When your first cluster connects, Zoorik creates an organisation and makes you its
              Owner. It is named after your email domain, or “[your name]’s organization” if your
              email is unverified or on a consumer domain such as gmail.com.
            </li>
            <li>
              If someone later connects a cluster from an Azure subscription or AWS account your
              organisation already holds, they join your organisation as a Viewer.
            </li>
            <li>
              Zoorik records your person id with the settings, policies and rules you create or
              change, with the actions you start on a cluster, such as a rebalancing run, and when
              you mark a cluster as not production.
            </li>
            <li>
              Other members can see your display name on rebalancing plans and runs you started, and
              your person id on workload events you started and on a cluster you marked as not
              production.
            </li>
            <li>These records keep your person id after you leave the organisation.</li>
          </ul>
          <h3 id="cluster-data">
            4.2 Cluster data the Zoorik agent sends (we act for the customer)
          </h3>
          <p>
            <b>How the agent connects.</b> Inside your environment, the agent reads from the
            Kubernetes API, each node’s kubelet and your cloud’s instance metadata. It also calls
            your cloud’s API to look up and remove nodes, and to lower a node pool’s minimum size
            when that minimum alone keeps a node Zoorik has emptied, recording the earlier minimum
            in a tag on the pool. It does this with an identity in your own account. The only place
            outside your cluster and cloud account it sends data to is Zoorik, over outbound HTTPS.
            It fetches its instructions from Zoorik and accepts no connection from outside your
            cluster.
          </p>
          <Table
            head={["What", "When", "What it contains"]}
            rows={[
              [
                "Registration",
                "When the agent registers",
                rich(
                  <Blocks>
                    <ul>
                      <li>The agent’s id and version</li>
                      <li>
                        the cluster’s name and resource id (an AKS resource id, which includes your
                        Azure subscription id, or an EKS ARN)
                      </li>
                      <li>the capabilities it detected</li>
                      <li>
                        and the cloud account from instance metadata (your Azure subscription id and
                        resource group, or your AWS account id and region)
                      </li>
                    </ul>
                  </Blocks>,
                ),
              ],
              [
                "Heartbeat",
                "Every 60 seconds",
                rich(
                  <Blocks>
                    <ul>
                      <li>The agent’s id</li>
                      <li>the cluster’s name and resource id</li>
                      <li>its capabilities</li>
                      <li>
                        the images of Zoorik’s components it runs and whether an update worked
                      </li>
                      <li>the cluster autoscaler’s status</li>
                      <li>
                        and, for each node pool Zoorik may empty, its name, node count and the names
                        of nodes Zoorik has tainted
                      </li>
                    </ul>
                  </Blocks>,
                ),
              ],
              [
                "Usage",
                rich(
                  <>
                    Read every 30 seconds, sent as <span className="one">5-minute</span> summaries
                  </>,
                ),
                "CPU, memory, out-of-memory kills, probe failures and CPU pressure per container, tagged with the namespace, the workload’s kind and name, and the container’s name",
              ],
              [
                "Inventory",
                "Every 5 minutes",
                rich(
                  <Blocks>
                    <ul>
                      <li>
                        Nodes (name, id, cloud provider id, pool, VM size, zone, region, capacity
                        and requests)
                      </li>
                      <li>
                        workloads (namespace, kind, name, replicas, each container’s requests and
                        limits, whether probes are set, scheduling facts, PodDisruptionBudgets,
                        autoscalers)
                      </li>
                      <li>namespaces, LimitRanges, ResourceQuotas and NodePools</li>
                      <li>up to 64 labels per workload and namespace</li>
                      <li>
                        the value of the <code>coral.zoorik.com/configuration</code> annotation
                      </li>
                      <li>the names of pods that hold a node</li>
                    </ul>
                  </Blocks>,
                ),
              ],
              [
                "Events",
                "When they happen",
                rich(
                  <Blocks>
                    <ul>
                      <li>
                        Out-of-memory kills, memory-pressure evictions and startup failures, with
                        the pod’s name and id and its memory figures
                      </li>
                      <li>node notices such as spot interruptions, with the node’s name and id</li>
                      <li>
                        what Zoorik did to a workload (resized or replaced pods, deleted a stuck
                        pod, took over or handed back an autoscaler) and why, with the pod’s name
                        and id
                      </li>
                      <li>the pods Zoorik moved off a node</li>
                    </ul>
                  </Blocks>,
                ),
              ],
              [
                "Kubernetes messages",
                "When Kubernetes refuses or cannot carry out a change Zoorik makes to a workload",
                "The message text, cut to 1,024 characters: a ResourceQuota, LimitRange or admission policy refusing a pod, an eviction or an in-place resize, or the scheduler being unable to place a pod",
              ],
              [
                "Node actions",
                "While Zoorik drains, cordons or removes a node, or changes a node pool, and when it finishes",
                rich(
                  <Blocks>
                    <ul>
                      <li>The node and pool</li>
                      <li>the pods it moved (namespace, name and id) and how</li>
                      <li>the outcome</li>
                      <li>
                        and a message that can name pods and quote the reason Kubernetes or your
                        cloud API gave for refusing a step. These messages are not shortened
                      </li>
                    </ul>
                  </Blocks>,
                ),
              ],
            ]}
            widths={[27.8, 27.8, 44.4]}
          />
          <p>
            If the agent cannot reach us, it keeps usage summaries for later in a buffer of up to 1
            GiB inside its own pod, in your&nbsp;cluster.
          </p>
          <p>
            Most of this data describes machines and software, not people, but it can contain
            personal data: a namespace, label, node name or message might include a person’s name.
            Members of the customer’s organisation see this data in the Zoorik&nbsp;console.
          </p>
          <h3 id="zoorikctl">4.3 zoorikctl and downloads</h3>
          <ul>
            <li>
              zoorikctl sends us your connect token and a user agent naming the zoorikctl version,
              your operating system and your architecture. We use the token to connect your cluster
              to your organisation, and the user agent to see which versions are in use and fix
              problems. Legal basis: to provide Zoorik, and our legitimate interest in supporting
              the versions people run.
            </li>
            <li>
              <code>zoorikctl cluster disconnect</code> does not contact Zoorik.
            </li>
            <li>
              Cloud set-up runs under your own <code>az</code> or <code>aws</code> sign-in, so we
              never receive your cloud credentials.
            </li>
            <li>
              When you download zoorikctl through get.zoorik.com, Cloudflare and GitHub see your IP
              address and your download tool’s user agent. When you install it from our Homebrew tap
              (getzoorik/tap) or Scoop bucket (getzoorik/scoop-bucket), install the Zoorik agent
              with our Helm chart (<code>oci://ghcr.io/getzoorik/charts/coral-agent</code>), or your
              cluster pulls the Zoorik agent images from GitHub’s registry, GitHub sees them. When
              you use our Terraform modules from the Terraform Registry, HashiCorp and GitHub see
              them.
            </li>
            <li>
              A Helm or Terraform install does not contact Zoorik; the agent does once it starts (
              <a href="#cluster-data">section&nbsp;4.2</a>).
            </li>
            <li>
              zoorikctl’s region is labelled “us”. That is only a label: it points at the Zoorik
              service hosted in Central India (<a href="#storage-transfers">section&nbsp;8</a>).
            </li>
          </ul>
          <h3 id="logs">4.4 Our logs</h3>
          <ul>
            <li>
              Zoorik’s backend identifies organisations, clusters, people and requests in its logs
              by id, not by email address. Some lines contain cluster names, node names and cluster
              resource ids.
            </li>
            <li>Zoorik’s backend does not log your IP address or your browser’s user agent.</li>
            <li>
              The gateway in front of the Zoorik service writes a line for each request with the IP
              address and user agent of whoever made it, which Cloudflare passes on. These lines
              stay on our cluster’s machines, are not collected anywhere else, and are deleted when
              the machine’s log rotates or the machine is replaced.
            </li>
            <li>
              Cloudflare sits in front of our servers and handles every request, including your IP
              address (<a href="#sharing">section&nbsp;7</a>).
            </li>
          </ul>
          <p>
            We use logs to run the service, keep it secure and fix problems. Legal basis: our
            legitimate interest in doing those&nbsp;things.
          </p>
          <h3 id="website">4.5 zoorik.com</h3>
          <p className="sub">
            <b>What the site itself does</b>
          </p>
          <ul>
            <li>
              It has no forms that send what you enter. Its two cost calculators work out their
              figures in your browser. The product you pick on zoorik.com/assessment is written into
              the page’s address, which Clarity and Google Analytics record with the page; nothing
              else you choose there leaves your browser. The Copy button writes the command only to
              your clipboard: Clarity learns that you copied it, not what (below).
            </li>
            <li>
              Apart from Google Analytics (below), its own code sets no cookies and uses no browser
              storage. It serves its own fonts.
            </li>
            <li>
              It has no advertising, no chat widget and no embedded maps. Its own code loads two
              analytics services, Microsoft Clarity and Google Analytics, and Cloudflare adds its
              Web Analytics as it serves each page (all below). No page of it loads anything from
              YouTube.
            </li>
          </ul>
          <p>
            <b>Microsoft Clarity.</b> Every page of zoorik.com, this one included, loads Microsoft
            Clarity once the page has finished loading. Clarity records how the page is used, so
            that we can see what helps visitors and what gets in their way. While you are on a page,
            it sends Microsoft:
          </p>
          <ul>
            <li>your clicks, taps, scrolling and mouse movements, and the size of your window;</li>
            <li>
              when you copy the command on zoorik.com/assessment, click a link to book a demo, or
              click our email address: the name of that action, so that we can count how often each
              one happens and on which pages. It is only the name: not the command, and nothing you
              then do on Cal.com or in your email app;
            </li>
            <li>
              the page’s address, the page you came from, and what the page showed and how it
              changed, so that we can replay the visit and see heatmaps. Clarity hides what you type
              into a field, and the numbers and email addresses on the page, in your browser before
              anything is sent;
            </li>
            <li>your browser, operating system, device type and screen size;</li>
            <li>page-speed measures and script errors.</li>
          </ul>
          <p>
            Microsoft receives your IP address with each upload and uses it to work out your
            country. On zoorik.com, Clarity sets no cookies and uses no browser storage, so it does
            not link one page you view to the next, or one visit to the next. Microsoft also uses
            this data for its own purposes, including Microsoft Advertising, as the Microsoft
            Privacy Statement describes (
            <a href="https://privacy.microsoft.com/privacystatement" target="_blank" rel="noopener">
              https://privacy.microsoft.com/privacystatement
              <span className="sr"> (opens in a new tab)</span>
            </a>
            ). To stop Clarity recording your visits, turn on Global Privacy Control in your
            browser, opt out of Microsoft at{" "}
            <a href="https://optout.aboutads.info" target="_blank" rel="noopener">
              https://optout.aboutads.info<span className="sr"> (opens in a new tab)</span>
            </a>
            , or block scripts from clarity.ms.
          </p>
          <p>
            <b>Google Analytics.</b> Every page of zoorik.com, this one included, loads Google
            Analytics, through Google Tag Manager, once the page has finished loading. It counts
            visits and shows us which pages people read and how they found them. While you are on a
            page, it sends Google:
          </p>
          <ul>
            <li>
              the page’s address and title, the page you came from, and each new page you open on
              the site;
            </li>
            <li>
              when you reach the end of a page (90% of the way down), click a link that leaves
              zoorik.com, download a file, or start using a cost calculator: that you did it, not
              what you enter. It can also report a film starting, how far it plays and its end;
            </li>
            <li>your browser, operating system, device type, screen size and language.</li>
          </ul>
          <p>
            Google receives your IP address, uses it to work out your rough location and to detect
            spam, and then discards it. Outside the EEA, the UK and Switzerland, Google Analytics
            sets two cookies (<a href="#cookies">section&nbsp;6</a>) that hold a random id, so that
            it can link the pages you view and your return visits in the same browser. In the EEA,
            the UK and Switzerland it sets no cookies, so it does not link one page you view to the
            next, or one visit to the next. Google Signals, which links visits to signed-in Google
            accounts, is off. Google describes how it uses this data at{" "}
            <a
              href="https://policies.google.com/technologies/partner-sites"
              target="_blank"
              rel="noopener"
            >
              https://policies.google.com/technologies/partner-sites
              <span className="sr"> (opens in a new tab)</span>
            </a>
            . To stop Google Analytics, install Google’s opt-out add-on from{" "}
            <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener">
              https://tools.google.com/dlpage/gaoptout
              <span className="sr"> (opens in a new tab)</span>
            </a>
            , or block scripts from googletagmanager.com.
          </p>
          <p>
            <b>What Cloudflare adds.</b> Cloudflare hosts zoorik.com. It adds three things to every
            page, and keeps a log of requests:
          </p>
          <ul>
            <li>
              <b>Web Analytics:</b> a script that sends Cloudflare the page address and the page you
              came from (without query strings), your browser’s user agent and client hints, and
              page-speed measures. It sets no cookies and uses no browser storage.
            </li>
            <li>
              <b>Bot detection:</b> a script that sends Cloudflare signals about your browser, sets
              the cookies <code>cf_clearance</code> and <code>__cf_ob</code>, and stores{" "}
              <code>_cfPre_tabId</code> in your browser’s session storage (
              <a href="#cookies">section&nbsp;6</a>).
            </li>
            <li>
              <b>Network error reports:</b> if a page fails to load because of a network problem,
              your browser may report the failure to Cloudflare.
            </li>
            <li>
              <b>Request logs:</b> Cloudflare keeps a log of each request our site’s server code
              handles, with the page address and request details, for up to 7 days, so that we can
              fix problems.
            </li>
          </ul>
          <p>
            We use this to deliver the site, protect it from bots, see how fast it is and how it is
            used, fix problems, and improve it. Legal basis: our legitimate interest in running a
            secure, working website and making it&nbsp;better.
          </p>
          <h3 id="email-calls-leads">4.6 Email, calls and Marketplace listings</h3>
          <ul>
            <li>
              <b>Email.</b> When you email us at{" "}
              <a href="mailto:founders@zoorik.com">founders@zoorik.com</a>, we receive your email
              address, your name if you give it, your message and any attachments, such as an
              assessment file. Google Workspace hosts our email. We use it to answer you and to work
              out what Zoorik could do for you. Legal basis: steps you asked us to take before a
              contract, or our legitimate interest in answering you.
            </li>
            <li>
              <b>Calls.</b> When you book a call at{" "}
              <a href="https://cal.com/zoorik/talk" target="_blank" rel="noopener">
                cal.com/zoorik/talk<span className="sr"> (opens in a new tab)</span>
              </a>{" "}
              or{" "}
              <a href="https://cal.com/zoorik/support" target="_blank" rel="noopener">
                cal.com/zoorik/support<span className="sr"> (opens in a new tab)</span>
              </a>
              , you give your details to Cal.com and the booking reaches us. Calls booked at either
              page take place on Cal Video, Cal.com’s video service. We use the booking to hold the
              call. Legal basis: steps you asked us to take.
            </li>
            <li>
              <b>Marketplace leads and subscriptions.</b> If you ask to be contacted from Zoorik’s
              listing in Microsoft Marketplace, Microsoft sends us the details you gave, such as
              your name, email address, phone number, country, company and job title. If you
              subscribe to Zoorik in AWS Marketplace, AWS sends your browser to zoorik.com with a
              registration token and tells us your company and your AWS account id. We use these
              details to contact you about the product you chose. Legal basis: our legitimate
              interest in answering your request.
            </li>
            <li>The Zoorik service itself sends no email.</li>
          </ul>
          <h3 id="assessment">4.7 The free assessment</h3>
          <ul>
            <li>
              You run it with{" "}
              <code>
                npx <span className="one">-y</span> zoorik assess
              </code>
              . npm and PyPI, which serve it, see your IP address and your tool’s user agent. The
              older links zoorik.com/assess/k8s and zoorik.com/assess/disks redirect to the public
              scripts on GitHub; when you fetch one, Cloudflare and GitHub see the same.
            </li>
            <li>
              It runs on your machine or in your Cloud Shell, with your own signed-in{" "}
              <code>az</code>, <code>aws</code> and <code>kubectl</code> tools. It never contacts
              Zoorik. Its only other network call fetches public prices from Microsoft
              (prices.azure.com); AWS prices come through your own <code>aws</code> tool.
            </li>
            <li>
              It writes one PDF report on your machine and uploads nothing. The npx command keeps a
              private Python environment in <code>~/.cache/zoorik</code>, which it updates from PyPI
              each time you run it, and the assessment switches off the Azure CLI’s own usage
              telemetry for the <code>az</code> commands it runs.
            </li>
            <li>
              If you email the report to us, it contains the names of your clusters, node pools,
              namespaces and workloads, with machine sizes and counts, CPU and memory requests and
              peak use, and prices, and, where you have them, the names of your Azure subscriptions
              or AWS accounts and your VMs, with their sizes, disk sizes, used space and prices. Its{" "}
              <code>--anonymize</code> option replaces namespace and workload names with hashes, and{" "}
              <code>--anonymize-clusters</code> also replaces cluster names. Node-pool names are
              kept.
            </li>
            <li>
              If you allow it, the assessment runs one read-only command inside your Linux VMs
              through Azure Run Command or AWS Systems Manager Run Command. Your cloud keeps a
              record of it in your own account; we do not receive it.
            </li>
          </ul>
        </Section>
        <Section id="not-collected" title="5. What we do not collect">
          <ul>
            <li>
              <b>Sensitive personal data</b> as listed in India’s SPDI Rules: passwords, financial
              details, health, medical or biometric data, or sexual orientation.
            </li>
            <li>
              <b>Your password, or any Microsoft or Google token.</b> We read the sign-in token once
              to get the facts in <a href="#account">section&nbsp;4.1</a>, and keep no Microsoft or
              Google token.
            </li>
            <li>
              <b>Your cloud credentials.</b> Set-up runs under your own sign-in. Zoorik’s
              node-removal identity lives in your own cloud account.
            </li>
            <li>
              <b>Your Kubernetes Secrets and ConfigMaps.</b> The Zoorik agent can read only Zoorik’s
              own Secrets and ConfigMaps, and the cluster autoscaler’s status ConfigMap. Zoorik’s
              node daemon runs as root and can reach anything on its node, including mounted
              Secrets, but it has no connection to Zoorik.
            </li>
            <li>
              <b>Your pod logs, or a shell in your pods.</b> The Zoorik agent has no permission to
              read pod logs, or to exec into, attach to or port-forward to pods. It reads kubelet
              metrics through the Kubernetes node proxy, which could also reach the kubelet’s log
              and exec endpoints; Zoorik never calls them.
            </li>
            <li>
              <b>Environment variables, commands and image names.</b> The Zoorik agent reads pod
              specs to size and place workloads, and, inside your cluster, looks at environment
              variable names, Java option values, commands, arguments, image names and annotations
              to spot Java workloads. None of these is sent to us, except where a Kubernetes or
              cloud message the agent forwards quotes one (
              <a href="#cluster-data">section&nbsp;4.2</a>), and the image names of Zoorik’s own
              components, which its heartbeat reports. The only annotation sent is{" "}
              <code>coral.zoorik.com/configuration</code>.
            </li>
            <li>
              <b>The memory of your pods.</b> To move a running pod, Zoorik’s node daemon runs as
              root on each Linux node and checkpoints the pod. The checkpoint holds the pod’s
              memory, which can include secrets the program holds. It stays inside your cluster,
              moves between the two nodes over mutual TLS, and is deleted when the move ends. The
              node daemon has no connection to Zoorik.
            </li>
            <li>
              <b>Anything from the assessment scripts</b>, unless you email us the file.
            </li>
          </ul>
        </Section>
        <Section id="cookies" title="6. Cookies and browser storage">
          <p className="sub">
            <b>On the Zoorik console</b>
          </p>
          <Table
            head={["Name", "Type", "What it does", "How long it lasts"]}
            rows={[
              [
                rich(
                  <>
                    <code>__Host-coral_session</code>
                  </>,
                ),
                "Cookie",
                "Keeps you signed in",
                "Up to 12 hours; a session ends after 30 minutes idle, after 12 hours, or when you sign out",
              ],
              [
                rich(
                  <>
                    <code>__Host-coral_oidc_txn</code>
                  </>,
                ),
                "Cookie",
                "Protects a sign-in while it is in progress",
                "10 minutes, cleared when sign-in completes",
              ],
              [
                rich(
                  <>
                    <code>zoorik-cluster</code>
                  </>,
                ),
                "Local storage",
                "Remembers the last cluster you chose",
                "Until you clear it",
              ],
              [
                rich(
                  <>
                    <code>zoorik-connect-os</code>
                  </>,
                ),
                "Session storage",
                "Remembers the install tab you chose",
                "Until you close the tab",
              ],
              [
                rich(
                  <>
                    <code>zk-el-view</code>
                  </>,
                ),
                "Session storage",
                "Remembers how you view the event log",
                "Until you close the tab",
              ],
              [
                rich(
                  <>
                    <code>zoorik-connect-install</code>
                  </>,
                ),
                "Session storage",
                "Remembers whether you chose zoorikctl, Helm or Terraform to install",
                "Until you close the tab",
              ],
              [
                rich(
                  <>
                    <code>zoorik-connect-cloud</code>
                  </>,
                ),
                "Session storage",
                "Remembers the cloud you chose for a Helm install",
                "Until you close the tab",
              ],
              [
                rich(
                  <>
                    <code>zoorik-connect-tf-cloud</code>
                  </>,
                ),
                "Session storage",
                "Remembers the cloud you chose for a Terraform install",
                "Until you close the tab",
              ],
              [
                rich(
                  <>
                    <code>{"zk-older-plans:<cluster id>"}</code>
                  </>,
                ),
                "Session storage",
                "Remembers rebalancing plans made before you changed a cluster’s production mark or spot setting",
                "Until you close the tab",
              ],
              [
                rich(
                  <>
                    <code>_cfPre_tabId</code>
                  </>,
                ),
                "Session storage",
                "Set by Cloudflare’s bot-detection script, which Cloudflare adds to console pages",
                "Until you close the tab",
              ],
            ]}
            widths={[27.8, 13.9, 27.8, 30.5]}
          />
          <p>
            The two cookies are needed to sign in; both are Secure and HttpOnly, use SameSite=Lax,
            and are sent only to the address the console is served from. The console’s own seven
            storage items only remember your choices; <code>_cfPre_tabId</code> is Cloudflare’s, for
            bot detection. None is used for analytics or advertising. The console’s own code loads
            no analytics, tracking or third-party script, and its security policy blocks
            Cloudflare’s Web Analytics script.
          </p>
          <p className="sub">
            <b>On zoorik.com</b>
          </p>
          <Table
            head={["Name", "Type", "What it does", "How long it lasts"]}
            rows={[
              [
                rich(
                  <>
                    <code>cf_clearance</code>
                  </>,
                ),
                "Cookie",
                "Set by Cloudflare’s bot detection: records that your browser passed its check",
                "1 year",
              ],
              [
                rich(
                  <>
                    <code>__cf_ob</code>
                  </>,
                ),
                "Cookie",
                "Set by Cloudflare’s bot detection while its check runs",
                "Until you close your browser",
              ],
              [
                rich(
                  <>
                    <code>_cfPre_tabId</code>
                  </>,
                ),
                "Session storage",
                "Set by Cloudflare’s bot detection",
                "Until you close the tab",
              ],
              [
                rich(
                  <>
                    <code>_ga</code>
                  </>,
                ),
                "Cookie",
                "Set by Google Analytics outside the EEA, the UK and Switzerland: a random id that tells one browser from another",
                "Up to 2 years",
              ],
              [
                rich(
                  <>
                    <code>_ga_DPV4MD0ZBX</code>
                  </>,
                ),
                "Cookie",
                "Set by Google Analytics outside the EEA, the UK and Switzerland: keeps track of the visit",
                "Up to 2 years",
              ],
            ]}
            widths={[27.8, 13.9, 27.8, 30.5]}
          />
          <p>
            <code>cf_clearance</code>, <code>__cf_ob</code> and <code>_cfPre_tabId</code> are
            Cloudflare’s, for bot detection (<a href="#website">section&nbsp;4.5</a>).{" "}
            <code>cf_clearance</code> is set for zoorik.com and its subdomains, so your browser also
            sends it to the Zoorik console. The two <code>_ga</code> cookies are Google Analytics’,
            for counting visits (<a href="#website">section&nbsp;4.5</a>), and are set the same way.
            zoorik.com’s own code sets no other cookies, and Microsoft Clarity is set to use no
            cookies or storage here.
          </p>
          <p>
            You can block or clear cookies and storage in your browser. If you block the console’s
            cookies, you cannot sign in to&nbsp;Zoorik.
          </p>
        </Section>
        <Section id="sharing" title="7. Who we share data with">
          <p>
            We do not sell personal data and do not use it for advertising. We disclose personal
            data to a government body or court only when the law requires&nbsp;it.
          </p>
          <p>
            These companies help us run Zoorik. When one of them handles personal data for us, we
            stay responsible for it. For the cluster data we process for customers (
            <a href="#roles">section&nbsp;3</a>), our sub-processors are Microsoft Azure, Cloudflare
            and Google, which hosts our email.
          </p>
          <Table
            head={["Company", "What it does for us", "What it handles"]}
            rows={[
              [
                "Microsoft Azure",
                "Hosts the Zoorik service in the Central India region",
                "Everything the Zoorik service stores",
              ],
              ["Microsoft (Entra ID)", "Sign-in with Microsoft for Zoorik", "Your sign-in"],
              [
                "Microsoft Marketplace",
                "Our listings for Zoorik",
                "Lead details you give when asking to be contacted",
              ],
              [
                "Google",
                "Sign-in with Google for Zoorik, and our email (Google Workspace)",
                "Your sign-in, and email you send us with its attachments",
              ],
              [
                "AWS Marketplace",
                "Our listings for Zoorik",
                "When you subscribe: your company, your AWS account id and a registration token",
              ],
              [
                "Cloudflare",
                rich(
                  <Blocks>
                    <ul>
                      <li>DNS and the secure proxy in front of the Zoorik service</li>
                      <li>hosting for zoorik.com</li>
                      <li>get.zoorik.com and the assessment redirects</li>
                      <li>bot detection, web analytics, error reports and request logs</li>
                    </ul>
                  </Blocks>,
                ),
                "Every request in transit, including IP addresses, cookies and agent uploads (it decrypts and re-encrypts each request); what its scripts send",
              ],
              [
                "Microsoft (Clarity)",
                "Analytics for zoorik.com: recordings of visits, heatmaps and page statistics",
                rich(
                  <>
                    What <a href="#website">section&nbsp;4.5</a> lists, and your IP address.
                    Microsoft also uses it for its own purposes (<a href="#scope">section&nbsp;2</a>
                    )
                  </>,
                ),
              ],
              [
                "Google (Analytics)",
                "Analytics for zoorik.com: counts of visits, pages and actions",
                rich(
                  <>
                    What <a href="#website">section&nbsp;4.5</a> lists, and your IP address. Google
                    also uses it for its own purposes (<a href="#scope">section&nbsp;2</a>)
                  </>,
                ),
              ],
              [
                "GitHub",
                "Hosts zoorikctl, its Homebrew tap and Scoop bucket, the install scripts behind get.zoorik.com, the Zoorik agent images and Helm chart, and the assessment’s source and older scripts",
                "The IP address of whoever downloads them, including your clusters",
              ],
              [
                "npm and the Python Package Index (PyPI)",
                rich(
                  <>
                    Serve the free assessment (
                    <code>
                      npx <span className="one">-y</span> zoorik …
                    </code>
                    )
                  </>,
                ),
                "The IP address and tool user agent of whoever downloads it",
              ],
              [
                "HashiCorp (Terraform Registry)",
                "Lists Zoorik’s Terraform modules",
                "The IP address of whoever downloads them",
              ],
              [
                "Cal.com",
                "Our booking pages, and Cal Video, which hosts the calls booked through them",
                "What you enter when you book, and the call’s audio and video while it runs",
              ],
            ]}
            widths={[27.8, 27.8, 44.4]}
          />
          <p>
            Inside your organisation, other members see what <a href="#account">section&nbsp;4.1</a>{" "}
            describes and the cluster data your organisation connected.
          </p>
        </Section>
        <Section
          id="storage-transfers"
          title="8. Where data is stored, and international transfers"
        >
          <ul>
            <li>
              The Zoorik service’s databases, backups, key vault and container registry are in
              Microsoft Azure, Central India. Backups are not copied to another region. Sessions are
              held in memory only, inside our cluster.
            </li>
            <li>
              Our email, sign-in, hosting, download, website analytics, booking and video-call
              providers, and the cloud marketplaces, may process data in other countries, including
              the United States. Microsoft Clarity stores what it records in Microsoft’s cloud, and
              Google Analytics what it receives in Google’s cloud.
            </li>
            <li>
              If you are outside India, your data is transferred to India, where the Zoorik service
              is hosted. Some providers in <a href="#sharing">section&nbsp;7</a> handle data outside
              India. From about May 2027, India’s DPDP Act allows this except to countries the
              Government of India restricts. India has no EU adequacy decision. Where the law
              requires a safeguard for such a transfer, such as standard contractual clauses for
              data from the EU or UK, we put one in place; email us for a copy.
            </li>
          </ul>
        </Section>
        <Section id="retention" title="9. How long we keep data">
          <p className="sub">
            <b>Set by how the Zoorik service works</b>
          </p>
          <ul>
            <li>Sign-in cookie, on the console: 10 minutes, or until sign-in completes.</li>
            <li>
              Session, on the console: ends after 30 minutes idle, 12 hours, or sign-out; the
              server-side record is kept in memory only until then.
            </li>
            <li>
              Current inventory of namespaces, autoscalers, node pools and placements: replaced
              every 5 minutes.
            </li>
            <li>Short-lived workload signals: 24 hours.</li>
            <li>Database backups: 7 days.</li>
          </ul>
          <p className="sub">
            <b>Set by us</b>
          </p>
          <ul>
            <li>
              Your account, organisation and connect token records: while your organisation uses
              Zoorik, and for 30 days after it closes its account or you ask us to delete your data.
            </li>
            <li>
              Cluster data (usage history, inventory, events): while the cluster reports to us, and
              for 30 days after it stops reporting or the customer asks us to delete it.
            </li>
            <li>
              Logs: up to 1 year. Logs the law requires us to keep longer stay for the period it
              sets.
            </li>
            <li>
              Email, assessment files, bookings, and Marketplace leads and subscription notices: 2
              years after our last exchange with you.
            </li>
          </ul>
          <p>
            From about 13 May 2027, India’s DPDP Rules require us to keep personal data, and logs of
            how we processed it, for at least 1 year from that processing (rule 8(3)). Where that
            rule applies, we keep the data until that year has passed, even when that is later than
            the 30 days above, and then delete&nbsp;it.
          </p>
          <p className="sub">
            <b>Set by Cloudflare (zoorik.com)</b>
          </p>
          <ul>
            <li>Request logs: up to 7 days.</li>
          </ul>
          <p className="sub">
            <b>Set by Microsoft Clarity (zoorik.com)</b>
          </p>
          <ul>
            <li>
              Recordings of visits: 30 days. Recordings we mark as favourites, and a random sample
              Microsoft keeps: up to 9 months.
            </li>
            <li>Heatmaps: up to 9 months.</li>
          </ul>
          <p className="sub">
            <b>Set by Google Analytics (zoorik.com)</b>
          </p>
          <ul>
            <li>
              Data about each visit: up to 14 months. The totals in its standard reports are kept
              after that.
            </li>
          </ul>
          <p>
            <b>Disconnecting a cluster.</b> <code>zoorikctl cluster disconnect</code> removes Zoorik
            from your cluster and offers to undo Zoorik’s cloud changes: it puts back each node pool
            minimum Zoorik lowered, which may add machines, then removes the cloud identity it
            created. It does not contact Zoorik or delete the data we already hold; to have it
            deleted, email <a href="mailto:founders@zoorik.com">founders@zoorik.com</a>.
          </p>
        </Section>
        <Section id="security" title="10. How we protect data">
          <ul>
            <li>
              <b>In transit:</b> every connection to Zoorik from the internet uses HTTPS. Plain HTTP
              is redirected, and browsers are told to use HTTPS only (HSTS). Inside our cluster, the
              session store accepts connections only from Zoorik’s backend. Cloudflare re-encrypts
              traffic to our servers and checks their certificate, and our web gateway accepts
              connections only from Cloudflare. Zoorik’s backend reaches its database over TLS 1.2
              or later.
            </li>
            <li>
              <b>At rest:</b> Microsoft Azure encrypts our database and disks.
            </li>
            <li>
              <b>Sign-in:</b> no passwords; OpenID Connect with PKCE and a nonce; Secure, HttpOnly
              cookies; anti-forgery tokens; sessions end after 30 minutes idle or 12 hours. The
              console cannot be framed by other sites, and it loads scripts only from its own
              address, which is also where Cloudflare serves its bot-detection script (
              <a href="#cookies">section&nbsp;6</a>).
            </li>
            <li>
              <b>Separation:</b> row-level security in the database keeps each organisation’s data
              apart, and every agent upload is tied to the organisation of its authenticated
              credential.
            </li>
            <li>
              <b>Credentials:</b> connect tokens and cluster credentials are stored only as SHA-256
              fingerprints. A connect token works once and expires after 60 minutes; a cluster
              credential lasts 90 days and is replaced automatically before it expires. We hold no
              customer cloud credentials. Zoorik acts through an identity in your own cloud account.
            </li>
            <li>
              <b>Access:</b> only a small number of people at Zoorik, and the automated tools we use
              to build and deploy our products, can access or change the systems that run them.
            </li>
          </ul>
          <p>
            If a breach affects your personal data, we will tell you, and the authorities the law
            requires us to tell. To report a security problem, email{" "}
            <a href="mailto:founders@zoorik.com">founders@zoorik.com</a>.
          </p>
        </Section>
        <Section id="your-rights" title="11. Your rights">
          <h3 id="rights-how">11.1 How to use them</h3>
          <p>
            Email <a href="mailto:founders@zoorik.com">founders@zoorik.com</a> from the address you
            sign in to Zoorik with, or the address you used to contact us, and tell us what you
            want. We may ask you to confirm that you control that address. We reply within 30 days;
            if a request is complex, we will tell you within those 30 days why we need more time. If
            your data is part of a customer’s cluster data, ask that customer (
            <a href="#roles">section&nbsp;3</a>).
          </p>
          <h3 id="rights-india">11.2 If you are in India</h3>
          <p>
            We honour these rights now. India’s DPDP Act makes them legal rights from about 13 May
            2027. You&nbsp;can:
          </p>
          <ul>
            <li>
              get a summary of your personal data, what we do with it, and who we share it with;
            </li>
            <li>have your data corrected, completed, updated or erased;</li>
            <li>
              tell us that you no longer want us to use data you gave us (
              <a href="#what-we-collect">section&nbsp;4</a>): email us from the address you sign in
              to Zoorik with. We will stop, and tell you if that means you can no longer use Zoorik.
              This does not affect what we did before;
            </li>
            <li>
              nominate someone to use your rights if you die or cannot act: email us their name and
              contact details;
            </li>
            <li>
              raise a grievance with our grievance officer (<a href="#contact">section&nbsp;15</a>).
              If our answer does not resolve it, you can complain to the Data Protection Board of
              India.
            </li>
          </ul>
          <h3 id="rights-eu-uk">11.3 If you are in the EU or UK</h3>
          <p>
            You can ask for access to your data, correction, erasure, restriction, and a
            machine-readable copy (portability). You can withdraw consent at any time where we rely
            on it, and object, for reasons about your own situation, to processing based on our
            legitimate interests; we will then stop unless we have compelling reasons that outweigh
            your interests or need the data for a legal claim. You can complain to us, to your
            country’s data protection authority, or in the UK to the Information
            Commissioner’s&nbsp;Office.
          </p>
          <h3 id="rights-elsewhere">11.4 Elsewhere</h3>
          <p>Your local law may give you similar rights. Email us and we will&nbsp;help.</p>
          <h3 id="rights-required">11.5 Do you have to give us data?</h3>
          <p>
            You can browse zoorik.com without giving us your name or email address; Cloudflare,
            Microsoft Clarity and Google Analytics still receive what{" "}
            <a href="#website">section&nbsp;4.5</a> describes, and{" "}
            <a href="#website">section&nbsp;4.5</a> says how to stop Clarity and Google Analytics
            recording your visits. To use Zoorik, you must sign in with Microsoft or Google.
          </p>
          <h3 id="rights-automated">11.6 Automated decisions</h3>
          <p>
            We make no decision that has legal or similarly significant effects on you based only on
            automated processing. Zoorik does make some account decisions automatically: for
            example, it adds you to an organisation as a Viewer when you connect a cluster from a
            subscription or account that organisation already holds (
            <a href="#account">section&nbsp;4.1</a>). You can ask us to review any of them.
          </p>
        </Section>
        <Section id="children" title="12. Children">
          <p>
            Zoorik is a service for businesses and is not meant for anyone under 18. We do not
            knowingly collect data from anyone under 18. If you think someone under 18 has given us
            personal data, email <a href="mailto:founders@zoorik.com">founders@zoorik.com</a> and we
            will delete it.
          </p>
        </Section>
        <Section id="changes" title="13. Changes to this policy">
          <p>
            When we change this policy, we post the new version here and update the date at the top.
            Before we use your personal data for a new purpose, we will tell you and update this
            policy first: we will email the people who sign in to Zoorik. Earlier versions are
            available on request from <a href="mailto:founders@zoorik.com">founders@zoorik.com</a>.
          </p>
        </Section>
        <Section id="language" title="14. Language">
          <p>This policy is in English only.</p>
        </Section>
        <Section id="contact" title="15. Contact us and grievance officer">
          <p>
            <b>Email:</b> <a href="mailto:founders@zoorik.com">founders@zoorik.com</a> ·{" "}
            <b>Post:</b> our registered office (<a href="#who-we-are">section&nbsp;1</a>).
          </p>
          <p>
            <b>Grievance officer and privacy contact (India).</b> This person handles grievances and
            answers questions about how we process your personal data. Every reply we send to a
            rights request includes these details.
          </p>
          <ul>
            <li>
              <b>Name and title:</b> Sheldon, CXO
            </li>
            <li>
              <b>Email:</b> <a href="mailto:founders@zoorik.com">founders@zoorik.com</a>
            </li>
            <li>
              <b>Postal address:</b> Zoorik Private Limited, Vaishnavi Signature, No. 78/9, Outer
              Ring Road, Bellandur, Bangalore South, Bangalore 560103, Karnataka
            </li>
          </ul>
          <p>
            We acknowledge a grievance within 2 working days and resolve it within 30&nbsp;days.
          </p>
        </Section>
      </Doc>
      <HelpLine title="Questions about this page?" />
    </Shell>
  );
}
