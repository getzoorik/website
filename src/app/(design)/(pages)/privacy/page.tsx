import type { Metadata } from "next";

import { PageScript } from "@/design/behaviour/page-script";
import { Blocks, Doc, HelpLine, Note, Section, Table, Top, rich } from "@/design/kit";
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
            <p>Effective 6 November 2026 · Version&nbsp;1.6</p>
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
            <li>
              You sign in to Coral and Amoeba with Microsoft or Google. We never see your password.
            </li>
            <li>
              We keep your name, your email address and your sign-in details so that you can use
              Coral and Amoeba.
            </li>
            <li>
              The Coral agent sends us usage figures, an inventory of your nodes and workloads, and
              events. Its Kubernetes permissions do not let it read your Secrets or ConfigMaps. Its
              node daemon runs as root on each Linux node so that it can move running pods; the
              daemon has no connection to Zoorik, and nothing it can reach is sent to us.
            </li>
            <li>
              To connect Amoeba on Azure, your admin gives Zoorik’s Amoeba app a role in your
              subscription. On AWS, your admin creates a role in your account that Zoorik can assume
              only with your organisation’s external ID. Either role lets Zoorik run commands as
              root on your VMs, create, change and delete disks, and create and delete snapshots;
              the Azure role also lets it read the settings of every resource in the subscription.
            </li>
            <li>
              Amoeba’s agent runs as root on each VM you choose. Every 30 seconds it sends us
              storage figures, your mount paths and disk ids, and the names of the services writing
              to each disk. Once Amoeba starts moving a VM’s data, the agent also sends disk-speed
              figures every 2 seconds. The contents of your files are never sent to us.
            </li>
            <li>
              zoorik.com has no forms that send what you enter. Cloudflare hosts it, measures visits
              and checks for bots, Microsoft Clarity records how visitors use its pages, and Google
              Analytics counts visits, with cookies outside the EEA, the UK and Switzerland. The
              Coral and Amoeba pages play their films in YouTube’s player.
            </li>
            <li>
              The free assessment scripts upload nothing. You decide whether to email us the file
              they write.
            </li>
            <li>
              Coral’s and Amoeba’s data are stored in Microsoft Azure, in the Central India region.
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
            Zoorik makes two products: Coral, which rebalances Kubernetes clusters on Azure and AWS,
            and Amoeba, which rightsizes block storage on Azure and AWS. You can reach us at{" "}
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
              <b>Coral</b>: the service and its console, currently at dev.zoorik.com/coral.
            </li>
            <li>
              <b>The Coral agent</b> and its node daemon, which you install in your own clusters.
            </li>
            <li>
              <b>Amoeba</b>: the service and its console, currently at dev.zoorik.com/amoeba;{" "}
              <b>the Amoeba agent</b>, which Amoeba installs on the VMs you choose on Azure or AWS;
              and <b>Amoeba’s set-up scripts</b>, which you run in Azure Cloud Shell or AWS
              CloudShell.
            </li>
            <li>
              <b>zoorikctl</b>, our command-line tool, downloaded through get.zoorik.com, and{" "}
              <b>our Helm chart and Terraform modules</b>, which you can use instead of zoorikctl to
              install the Coral agent and create its cloud identity.
            </li>
            <li>
              <b>The free assessment</b>: the <code>zoorik</code> package on npm and PyPI, which you
              run with{" "}
              <code>
                npx <span className="one">-y</span> zoorik assess coral
              </code>{" "}
              or{" "}
              <code>
                npx <span className="one">-y</span> zoorik assess amoeba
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
            Google, book a call through Cal.com, download from GitHub, visit zoorik.com while
            Microsoft Clarity and Google Analytics record the visit, or reach a film that YouTube’s
            player shows on zoorik.com, those companies also use your data for their own purposes,
            under their own privacy policies. This policy covers what reaches Zoorik and what those
            companies do for us (<a href="#sharing">section&nbsp;7</a>). It does not cover sites we
            only link to, such as LinkedIn, X, Reddit, Medium, our YouTube channel, and the AI
            assistants our footer opens with a question about the page (ChatGPT, Claude, Perplexity
            and Grok).
          </p>
        </Section>
        <Section id="roles" title="3. Our two roles">
          <p>
            <b>We decide how the data is used (controller).</b> This covers your Coral account, your
            Amoeba account and your Amoeba organisation’s records, our website, email you send us,
            calls you book, Marketplace leads and subscriptions, assessment files you send us, and
            our own logs. India’s Digital Personal Data Protection Act, 2023 (the DPDP Act) calls
            this role a “Data Fiduciary”; the GDPR calls it a “controller”.
          </p>
          <p>
            <b>We act for our customer (processor).</b> When an organisation connects a cluster, the
            Coral agent sends us data about that cluster (
            <a href="#cluster-data">section&nbsp;4.2</a>). When an organisation connects Amoeba,
            Amoeba reads data about its Azure or AWS VMs and disks, and the Amoeba agent sends us
            data about those VMs (<a href="#amoeba">section&nbsp;4.3</a>). The customer organisation
            is the controller of that data. We use it only to provide Coral or Amoeba to that
            customer, under the customer’s agreement with us.
          </p>
          <p>
            If your personal data appears in a customer’s cluster or VM data, that customer’s
            privacy notice applies, so please contact them. If you contact us instead, we will refer
            you to&nbsp;them.
          </p>
        </Section>
        <Section id="what-we-collect" title="4. What we collect, and why">
          <p>
            <b>Legal basis in India.</b> Under India’s DPDP Act, we use the data in{" "}
            <a href="#account">sections&nbsp;4.1</a>, <a href="#amoeba">4.3</a> (your Amoeba account
            and organisation), <a href="#zoorikctl">4.4</a> and <a href="#email-calls-leads">4.7</a>{" "}
            because you, or the person who connected your organisation, gave it to us or let our
            products read it for that purpose (section&nbsp;7(a) of the Act). If you tell us you no
            longer want us to use it, we stop. We do not rely on your consent for anything else. The
            “Legal basis” entries below are the bases under the GDPR (
            <a href="#rights-eu-uk">section&nbsp;11.3</a>).
          </p>
          <h3 id="account">4.1 Your Coral account</h3>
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
                "To provide Coral under our contract with you or your organisation; where the contract is with your organisation, our legitimate interest in providing the service it bought",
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
              When your first cluster connects, Coral creates an organisation and makes you its
              Owner. It is named after your email domain, or “[your name]’s organization” if your
              email is unverified or on a consumer domain such as gmail.com.
            </li>
            <li>
              If someone later connects a cluster from an Azure subscription or AWS account your
              organisation already holds, they join your organisation as a Viewer.
            </li>
            <li>
              Coral records your person id with the settings, policies and rules you create or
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
            4.2 Cluster data the Coral agent sends (we act for the customer)
          </h3>
          <p>
            <b>How the agent connects.</b> Inside your environment, the agent reads from the
            Kubernetes API, each node’s kubelet and your cloud’s instance metadata. It also calls
            your cloud’s API to look up and remove nodes, and to lower a node pool’s minimum size
            when that minimum alone keeps a node Coral has emptied, recording the earlier minimum in
            a tag on the pool. It does this with an identity in your own account. The only place
            outside your cluster and cloud account it sends data to is Zoorik, over outbound HTTPS.
            It fetches Coral’s instructions from Zoorik and accepts no connection from outside your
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
                        and, for each node pool Coral may empty, its name, node count and the names
                        of nodes Coral has tainted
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
                        what Coral did to a workload (resized or replaced pods, deleted a stuck pod,
                        took over or handed back an autoscaler) and why, with the pod’s name and id
                      </li>
                      <li>the pods Coral moved off a node</li>
                    </ul>
                  </Blocks>,
                ),
              ],
              [
                "Kubernetes messages",
                "When Kubernetes refuses or cannot carry out a change Coral makes to a workload",
                "The message text, cut to 1,024 characters: a ResourceQuota, LimitRange or admission policy refusing a pod, an eviction or an in-place resize, or the scheduler being unable to place a pod",
              ],
              [
                "Node actions",
                "While Coral drains, cordons or removes a node, or changes a node pool, and when it finishes",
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
            Members of the customer’s organisation see this data in the Coral&nbsp;console.
          </p>
          <h3 id="amoeba">4.3 Amoeba</h3>
          <p>
            Amoeba rightsizes block storage on Azure and AWS. It moves the data on a VM’s data disks
            onto a pool of new disks (managed disks on Azure, gp3 EBS volumes on AWS) sized to what
            you use, then grows and shrinks that pool. Your Amoeba organisation is separate from any
            Coral&nbsp;organisation.
          </p>
          <p>
            <b>Signing in.</b> You sign in to Amoeba with Microsoft or Google. Amoeba asks only for
            your basic profile and email address (the <code>openid</code>, <code>profile</code> and{" "}
            <code>email</code> scopes) and keeps no Microsoft or Google token. Your first sign-in
            creates your Amoeba organisation.
          </p>
          <p>
            <b>Connecting Amoeba on Azure.</b> In Amoeba’s Connect window you enter your directory
            (tenant) id and a subscription id, and Amoeba writes a set-up script for that
            subscription. You run it in Azure Cloud Shell, signed in to your own Azure account. It
            adds Zoorik’s Amoeba app (one Microsoft Entra app, registered by Zoorik and used for
            every customer) to your directory, creates a custom role called Zoorik Storage Operator,
            and gives that role to the app on the subscription you entered. Amoeba acts in your
            subscription only through that app, with the role you gave it. We never receive your
            Azure password or a token for you.
          </p>
          <p>
            <b>Connecting Amoeba on AWS.</b> You enter your AWS account id in Amoeba, then run the
            script it writes in AWS CloudShell, signed in to your own AWS account. The script
            creates an IAM role called ZoorikStorageOperator, which trusts Zoorik’s AWS account only
            when Zoorik presents your organisation’s external ID, and attaches the role’s policy.
            Zoorik’s servers assume the role for up to an hour at a time, in a session named after
            your organisation’s external ID, so your CloudTrail records each session. We never
            receive your AWS keys or a token for you.
          </p>
          <p>
            On either cloud, Amoeba records the connection for your organisation and checks it every
            15 seconds until the script has run, then every 5 minutes, so that it sees if access was
            removed. An Azure directory or AWS account that one Amoeba organisation holds cannot be
            connected to&nbsp;another.
          </p>
          <p>
            <b>What the Azure role allows.</b> It lets Zoorik’s app read the settings of every
            resource in the subscription; change and reapply VMs and run commands on them as root
            (as SYSTEM on Windows VMs); join network interfaces, which Azure checks when a disk is
            attached; create, change and delete managed disks; and create and delete snapshots. It
            also includes the right to create a download link for a disk, because Azure checks that
            right when a snapshot is taken; Amoeba never requests the link.
          </p>
          <p>
            <b>What the AWS role allows.</b> It lets Zoorik read regions, EC2 instances, volumes,
            snapshots, instance types, your account’s name, and Systems Manager’s status and command
            results; create, change, attach, detach, tag and delete EBS volumes; create, tag and
            delete snapshots; run shell scripts as root on your instances through Systems Manager (
            <code>AWS-RunShellScript</code>); and use your KMS keys only through EC2, so that
            encrypted volumes keep their key.
          </p>
          <p>
            <b>Choosing a VM is an instruction.</b> Choosing a VM in Amoeba is your organisation’s
            instruction to us to:
          </p>
          <ul>
            <li>install the Amoeba agent on it;</li>
            <li>
              watch its disk use for 7 days, then, at its quietest hour, copy its data disks onto a
              pool of new disks, inside the VM;
            </li>
            <li>
              once the switch to the pool is checked and each original disk’s snapshot has
              succeeded, delete the original disks;
            </li>
            <li>delete those snapshots 7 days after that;</li>
            <li>
              grow and shrink the pool, deleting pool disks it no longer needs. Shrinks run on their
              own unless you set the VM to manual.
            </li>
          </ul>
          <Note
            text={
              <Blocks>
                <p>
                  Once a snapshot is deleted, the data on that original disk cannot
                  be&nbsp;recovered.
                </p>
              </Blocks>
            }
          />
          <p>
            <b>What Amoeba reads from your cloud (we act for the customer).</b> On Azure: the VMs it
            can manage and their data disks: ids, names, resource group, region, zone, size,
            operating system type, image, name and version, power state, and each disk’s name, type,
            size and performance. Also your subscriptions’ and directory’s display names, and
            Amoeba’s own tags on disks and snapshots. On AWS: each instance’s ARN, Name tag, region,
            zone, type, whether it runs Windows, the operating system name and version Systems
            Manager reports, its power state and its data volumes, and your account’s name. It reads
            nothing from billing, Cost Management, Azure Monitor, the Activity Log, Microsoft Graph,
            AWS Cost Explorer or CloudTrail. Prices come from Microsoft’s public price list
            (prices.azure.com) and from the AWS Price List, which Zoorik reads with its own AWS
            account.
          </p>
          <p>
            To keep your onboarded VMs current, Amoeba also checks every VM in your connected
            subscriptions and AWS accounts every 60 seconds (its id, size and power state, and on
            Azure its operating system name and version), and every data disk attached to a VM in
            any subscription or AWS account that holds a VM you onboarded. It keeps only the rows
            for VMs you onboarded. The list of VMs you can onboard is kept only in our server’s
            memory, for up to 60 seconds. Today it leaves out Windows VMs, VMs that are not running,
            VMs with no data disk and, on AWS, instances that Systems Manager does not manage or
            whose volumes are not&nbsp;NVMe.
          </p>
          <p>
            <b>The Amoeba agent.</b> Amoeba installs the agent on each VM you choose by running a
            short command as root through Azure Run Command or AWS Systems Manager. The command
            carries a single-use token, valid for 30 minutes, which the installer exchanges with
            Amoeba for the VM’s own key. The installer may install curl, Java 17 and a few system
            packages from your distribution’s mirrors, and it downloads the agent from GitHub.
            Amoeba redirects that download to GitHub, and the installer sends the VM’s agent key
            with it, so GitHub sees your VM’s IP address and receives that key. Amoeba installs each
            new agent release the same way, one VM per organisation at a time, and reinstalls an
            agent that stops reporting. The agent runs as root as a systemd service, opens no port,
            and connects out only to Amoeba. It acts only on commands Amoeba signs with that VM’s
            own key.
          </p>
          <p className="sub">
            <b>What the agent sends us (we act for the customer).</b>
          </p>
          <ul>
            <li>
              Every 30 seconds, a storage report for each data mount: its path, filesystem type, the
              managed disks and devices behind it, total and used space, read and write performance,
              and the name of the systemd service writing to it, such as{" "}
              <code>postgresql.service</code>. To find that service, the agent looks at which mount
              each open file is on; file paths are not sent.
            </li>
            <li>
              The VM’s resource id, the agent’s version, the kernel release, the kernel’s boot id
              and a few filesystem facts.
            </li>
            <li>
              Once Amoeba starts moving the VM’s data, every 2 seconds: the wait time and queue
              length of the disk behind the first folder it moves (your original disk until the
              switch, then a pool disk), the VM’s I/O pressure, and the agent’s own read and write
              rates.
            </li>
            <li>
              Replies to Amoeba’s commands, which can include device names, mount points and error
              messages that quote paths on your VM.
            </li>
            <li>
              For a pool operation that has ended, the last 1 KiB of its error output, which can
              name devices.
            </li>
            <li>Copy progress during a migration.</li>
            <li>
              If an install, restart or update fails, the last lines of the agent’s log from the
              VM’s system journal (keys removed, up to 300 characters). These can name mount paths,
              devices, services and files.
            </li>
          </ul>
          <p>
            The agent’s reports contain no hostname, IP address, user names or process lists, and
            the contents of your files are never sent to us. Our servers and Cloudflare still see
            the public IP address your VM connects from. The rest of the agent’s log stays in the
            VM’s&nbsp;journal.
          </p>
          <p>
            <b>What we store.</b> Your Amoeba account and your organisation’s record are ours (
            <a href="#roles">section&nbsp;3</a>); we hold the rest for your organisation. Legal
            basis for our part: to provide Amoeba under our contract with you or your organisation,
            and our legitimate interest in security. We store your Amoeba account: your email
            address, whether it is verified, your display name, and your sign-in identity (the
            provider and its issuer, your id there, your Microsoft tenant id if you sign in with
            Microsoft, and when we first and last saw it). We also store your organisation (a random
            id, which is also your AWS external ID, and a name taken from your email domain or your
            name); your connections (your Azure directory id or AWS account id and its name, your
            subscriptions’ or accounts’ ids and names, and when Amoeba lost access); the VMs and
            disks you onboard, including each VM’s operating system name and version; usage history
            (hourly peaks of used and free space and of disk speed for each VM, pool and mount, kept
            31 days; daily savings; and an hour-of-week activity profile); each VM’s agent key,
            status and version; pool and migration records, including mount paths, plans and errors;
            an audit log of the actions Amoeba takes; and the agent’s recent reports, each kept
            until 72 hours after the end of the day (UTC) it arrived, so for 3 to 4 days. Names of
            your directory, subscriptions, AWS accounts, resource groups, VMs, disks, mounts and
            services are kept as you wrote them, and any of them might include a person’s name. Each
            Amoeba organisation has one member today: the person whose first sign-in created it.
            Only that person sees this data in Amoeba.
          </p>
          <p>
            <b>What Amoeba changes.</b> In your subscription or AWS account, it creates pool disks
            named <code>zoorik-amoeba-pool-…</code>, tags and detaches your original disks,
            snapshots them as <code>zoorik-amoeba-snap-…</code>, and deletes them as described
            above. On the VM, the agent formats the new disks as a btrfs pool and copies your files
            into it with rsync. It backs up <code>/etc/fstab</code>, takes the moved folders’ lines
            out of it, and adds its own boot service, <code>amoeba-pool-mounts.service</code>, which
            mounts the pool’s folders at those paths. It stops and restarts the services that use a
            mount while it switches the mount over.
          </p>
          <Note
            text={
              <Blocks>
                <p>
                  <b>Stopping Amoeba</b>
                </p>
                <p>
                  First remove Amoeba’s access. On Azure, remove the Zoorik Storage Operator role
                  assignment or remove Zoorik’s app from your directory; on AWS, delete the
                  ZoorikStorageOperator role. This stops the changes Amoeba makes through your
                  cloud, including reinstalling the agent. Then stop the agent on each VM with{" "}
                  <code>systemctl disable --now amoeba-agent</code>. Leave{" "}
                  <code>amoeba-pool-mounts.service</code> in place, because it mounts your folders
                  from the pool when the VM starts. Until the agent is stopped, it keeps reporting
                  to us and carrying out Amoeba’s commands. Amoeba deletes none of the data we hold
                  when access stops; to have it deleted, email us.
                </p>
              </Blocks>
            }
          />
          <h3 id="zoorikctl">4.4 zoorikctl and downloads</h3>
          <ul>
            <li>
              zoorikctl sends us your connect token and a user agent naming the zoorikctl version,
              your operating system and your architecture. We use the token to connect your cluster
              to your organisation, and the user agent to see which versions are in use and fix
              problems. Legal basis: to provide Coral, and our legitimate interest in supporting the
              versions people run.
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
              (getzoorik/tap) or Scoop bucket (getzoorik/scoop-bucket), install the Coral agent with
              our Helm chart (<code>oci://ghcr.io/getzoorik/charts/coral-agent</code>), or your
              cluster pulls the Coral agent images from GitHub’s registry, GitHub sees them. When
              you use our Terraform modules from the Terraform Registry, HashiCorp and GitHub see
              them.
            </li>
            <li>
              A Helm or Terraform install does not contact Zoorik; the agent does once it starts (
              <a href="#cluster-data">section&nbsp;4.2</a>).
            </li>
            <li>
              zoorikctl’s region is labelled “us”. That is only a label: it points at the Coral
              service hosted in Central India (<a href="#storage-transfers">section&nbsp;8</a>).
            </li>
          </ul>
          <h3 id="logs">4.5 Our logs</h3>
          <ul>
            <li>
              Coral’s backend identifies organisations, clusters, people and requests in its logs by
              id, not by email address. Some lines contain cluster names, node names and cluster
              resource ids.
            </li>
            <li>Coral’s backend does not log your IP address or your browser’s user agent.</li>
            <li>
              The gateway in front of Coral and Amoeba writes a line for each request with the IP
              address and user agent of whoever made it, which Cloudflare passes on. These lines
              stay on our cluster’s machines, are not collected anywhere else, and are deleted when
              the machine’s log rotates or the machine is replaced.
            </li>
            <li>
              Amoeba’s backend logs directory, subscription, AWS account and VM ids, and, at
              sign-in, person and organisation ids (not email addresses). It also logs the names of
              the disks it creates, attaches and deletes, the agent’s install progress, and the
              reasons the agent gives for refusing a command, which can include mount paths, device
              names and error messages. It logs the IP address of an agent connection it refuses or
              that fails while connecting.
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
          <h3 id="website">4.6 zoorik.com</h3>
          <p className="sub">
            <b>What the site itself does</b>
          </p>
          <ul>
            <li>
              It has no forms that send what you enter. Its two cost calculators work out their
              figures in your browser. The product you pick on zoorik.com/assessment is written into
              the page’s address (for example <code>?p=amoeba</code>), which Clarity and Google
              Analytics record with the page; nothing else you choose there leaves your browser. The
              Copy button writes the command only to your clipboard: Clarity learns that you copied
              it, not what (below).
            </li>
            <li>
              Apart from Google Analytics (below), its own code sets no cookies and uses no browser
              storage. It serves its own fonts.
            </li>
            <li>
              It has no advertising, no chat widget and no embedded maps. Its own code loads two
              analytics services, Microsoft Clarity and Google Analytics, and Cloudflare adds its
              Web Analytics as it serves each page (all below). Its one embedded video player is
              YouTube’s, on two pages (below).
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
            <b>YouTube.</b> zoorik.com/coral and zoorik.com/amoeba each show a 2-minute film in
            YouTube’s player, in its privacy-enhanced mode (youtube-nocookie.com). The player loads
            when you scroll to the film, and the film then starts by itself: with its sound if you
            have already clicked, tapped or typed on the page, otherwise muted until you do. If your
            device asks for reduced motion, the player loads only when you press play or a chapter.
            Once it loads, your browser connects to YouTube, which is Google: Google receives your
            IP address, your browser and device details and how you use the player, and the player
            may set cookies and use browser storage. Google uses this under its own privacy policy (
            <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">
              https://policies.google.com/privacy<span className="sr"> (opens in a new tab)</span>
            </a>
            ). No other page of zoorik.com loads anything from YouTube. To avoid it, block
            youtube-nocookie.com in your browser, or leave the page before you reach the film.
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
          <h3 id="email-calls-leads">4.7 Email, calls and Marketplace listings</h3>
          <ul>
            <li>
              <b>Email.</b> When you email us at{" "}
              <a href="mailto:founders@zoorik.com">founders@zoorik.com</a>, we receive your email
              address, your name if you give it, your message and any attachments, such as an
              assessment file. Google Workspace hosts our email. We use it to answer you and to work
              out what Coral or Amoeba could do for you. Legal basis: steps you asked us to take
              before a contract, or our legitimate interest in answering you.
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
              <b>Marketplace leads and subscriptions.</b> If you ask to be contacted from Coral’s or
              Amoeba’s listing in Microsoft Marketplace, Microsoft sends us the details you gave,
              such as your name, email address, phone number, country, company and job title. If you
              subscribe to Coral or Amoeba in AWS Marketplace, AWS sends your browser to zoorik.com
              with a registration token and tells us your company and your AWS account id. We use
              these details to contact you about the product you chose. Legal basis: our legitimate
              interest in answering your request.
            </li>
            <li>Coral itself sends no email.</li>
          </ul>
          <h3 id="assessment">4.8 The free assessment</h3>
          <ul>
            <li>
              You run it with{" "}
              <code>
                npx <span className="one">-y</span> zoorik assess coral
              </code>{" "}
              or{" "}
              <code>
                npx <span className="one">-y</span> zoorik assess amoeba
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
              peak use, and prices (Coral), or the names of your Azure subscriptions or AWS accounts
              and your VMs, with their sizes, disk sizes, used space and prices (Amoeba). Coral’s{" "}
              <code>--anonymize</code> option replaces namespace and workload names with hashes, and{" "}
              <code>--anonymize-clusters</code> also replaces cluster names. Node-pool names are
              kept.
            </li>
            <li>
              If you allow it, the Amoeba assessment runs one read-only command inside your Linux
              VMs through Azure Run Command or AWS Systems Manager Run Command. Your cloud keeps a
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
              to get the facts in <a href="#account">sections&nbsp;4.1</a> and{" "}
              <a href="#amoeba">4.3</a>, and keep no Microsoft or Google token.
            </li>
            <li>
              <b>Your cloud credentials.</b> Set-up runs under your own sign-in. Coral’s
              node-removal identity lives in your own cloud account. Amoeba acts through Zoorik’s
              app with the role you give it on Azure, and by assuming the role you create on AWS.
            </li>
            <li>
              <b>Your Kubernetes Secrets and ConfigMaps.</b> The Coral agent can read only Zoorik’s
              own Secrets and ConfigMaps, and the cluster autoscaler’s status ConfigMap. Coral’s
              node daemon runs as root and can reach anything on its node, including mounted
              Secrets, but it has no connection to Zoorik.
            </li>
            <li>
              <b>Your pod logs, or a shell in your pods.</b> The Coral agent has no permission to
              read pod logs, or to exec into, attach to or port-forward to pods. It reads kubelet
              metrics through the Kubernetes node proxy, which could also reach the kubelet’s log
              and exec endpoints; Coral never calls them.
            </li>
            <li>
              <b>Environment variables, commands and image names.</b> The Coral agent reads pod
              specs to size and place workloads, and, inside your cluster, looks at environment
              variable names, Java option values, commands, arguments, image names and annotations
              to spot Java workloads. None of these is sent to us, except where a Kubernetes or
              cloud message the agent forwards quotes one (
              <a href="#cluster-data">section&nbsp;4.2</a>), and the image names of Coral’s own
              components, which its heartbeat reports. The only annotation sent is{" "}
              <code>coral.zoorik.com/configuration</code>.
            </li>
            <li>
              <b>The memory of your pods.</b> To move a running pod, Coral’s node daemon runs as
              root on each Linux node and checkpoints the pod. The checkpoint holds the pod’s
              memory, which can include secrets the program holds. It stays inside your cluster,
              moves between the two nodes over mutual TLS, and is deleted when the move ends. The
              node daemon has no connection to Zoorik.
            </li>
            <li>
              <b>The contents of your files (Amoeba).</b> They are never sent to us. The Amoeba
              agent copies them only between disks attached to the VM, and the original disks and
              their snapshots stay in your subscription or AWS account until Amoeba deletes them (
              <a href="#amoeba">section&nbsp;4.3</a>). The agent’s regular reports carry no file
              names, but an error message or a failed-install log extract can quote a path on your
              VM.
            </li>
            <li>
              <b>Anything from the assessment scripts</b>, unless you email us the file.
            </li>
          </ul>
        </Section>
        <Section id="cookies" title="6. Cookies and browser storage">
          <p className="sub">
            <b>On the Coral console</b>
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
            <b>On the Amoeba console</b>
          </p>
          <Table
            head={["Name", "Type", "What it does", "How long it lasts"]}
            rows={[
              [
                rich(
                  <>
                    <code>__Host-amoeba_session</code>
                  </>,
                ),
                "Cookie",
                "Keeps you signed in",
                "Up to 12 hours; a session ends after 30 minutes idle, after 12 hours, or when you sign out",
              ],
              [
                rich(
                  <>
                    <code>__Host-amoeba_oidc_txn</code>
                  </>,
                ),
                "Cookie",
                "Protects a sign-in while it is in progress",
                "10 minutes, cleared when sign-in completes",
              ],
              [
                rich(
                  <>
                    <code>zoorik-amoeba-vm</code>
                  </>,
                ),
                "Local storage",
                "Remembers the last VM you opened (Amoeba’s number for it)",
                "Until you clear it",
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
            and are sent only to the address the console is served from. The console’s own code
            loads no analytics, tracking or third-party script; <code>_cfPre_tabId</code> is
            Cloudflare’s, for bot detection. The console puts Amoeba’s own number for the open VM,
            not its cloud resource id, in its page and API addresses.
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
            Cloudflare’s, for bot detection (<a href="#website">section&nbsp;4.6</a>).{" "}
            <code>cf_clearance</code> is set for zoorik.com and its subdomains, so your browser also
            sends it to the Coral and Amoeba consoles. The two <code>_ga</code> cookies are Google
            Analytics’, for counting visits (<a href="#website">section&nbsp;4.6</a>), and are set
            the same way. zoorik.com’s own code sets no other cookies, and Microsoft Clarity is set
            to use no cookies or storage here. YouTube’s player on the Coral and Amoeba pages may
            set its own cookies and browser storage once it loads (
            <a href="#website">section&nbsp;4.6</a>).
          </p>
          <p>
            You can block or clear cookies and storage in your browser. If you block the consoles’
            cookies, you cannot sign in to Coral or&nbsp;Amoeba.
          </p>
        </Section>
        <Section id="sharing" title="7. Who we share data with">
          <p>
            We do not sell personal data and do not use it for advertising. We disclose personal
            data to a government body or court only when the law requires&nbsp;it.
          </p>
          <p>
            These companies help us run Zoorik. When one of them handles personal data for us, we
            stay responsible for it. For the cluster and VM data we process for customers (
            <a href="#roles">section&nbsp;3</a>), our sub-processors are Microsoft Azure, Cloudflare
            and Google, which hosts our email.
          </p>
          <Table
            head={["Company", "What it does for us", "What it handles"]}
            rows={[
              [
                "Microsoft Azure",
                "Hosts Coral and Amoeba in the Central India region",
                "Everything Coral and Amoeba store",
              ],
              [
                "Microsoft (Entra ID)",
                "Sign-in with Microsoft for Coral and Amoeba",
                "Your sign-in",
              ],
              [
                "Microsoft Marketplace",
                "Our listings for Coral and Amoeba",
                "Lead details you give when asking to be contacted",
              ],
              [
                "Google",
                "Sign-in with Google for Coral and Amoeba, and our email (Google Workspace)",
                "Your sign-in, and email you send us with its attachments",
              ],
              [
                "Amazon Web Services",
                "Zoorik’s own AWS account, through which Amoeba assumes the role you create and reads AWS prices",
                "Your AWS account id and your organisation’s external ID in each request to assume the role",
              ],
              [
                "AWS Marketplace",
                "Our listings for Coral and Amoeba",
                "When you subscribe: your company, your AWS account id and a registration token",
              ],
              [
                "Cloudflare",
                rich(
                  <Blocks>
                    <ul>
                      <li>DNS and the secure proxy in front of Coral and Amoeba</li>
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
                    What <a href="#website">section&nbsp;4.6</a> lists, and your IP address.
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
                    What <a href="#website">section&nbsp;4.6</a> lists, and your IP address. Google
                    also uses it for its own purposes (<a href="#scope">section&nbsp;2</a>)
                  </>,
                ),
              ],
              [
                "Google (YouTube)",
                "Plays the films on zoorik.com/coral and zoorik.com/amoeba",
                rich(
                  <>
                    What <a href="#website">section&nbsp;4.6</a> lists, and your IP address. Google
                    also uses it for its own purposes (<a href="#scope">section&nbsp;2</a>)
                  </>,
                ),
              ],
              [
                "GitHub",
                "Hosts zoorikctl, its Homebrew tap and Scoop bucket, the install scripts behind get.zoorik.com, the Coral agent images and Helm chart, the Amoeba agent releases, and the assessment’s source and older scripts",
                rich(
                  <>
                    The IP address of whoever downloads them, including your clusters and VMs; and,
                    when Amoeba installs its agent on a VM, that VM’s agent key (
                    <a href="#amoeba">section&nbsp;4.3</a>)
                  </>,
                ),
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
                "Lists Coral’s Terraform modules",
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
            describes and the cluster data your organisation connected. In Amoeba, your
            organisation’s one member, the person whose sign-in created it, sees its VM data (
            <a href="#amoeba">section&nbsp;4.3</a>).
          </p>
        </Section>
        <Section
          id="storage-transfers"
          title="8. Where data is stored, and international transfers"
        >
          <ul>
            <li>
              Coral’s and Amoeba’s databases, backups, key vault and container registry are in
              Microsoft Azure, Central India. Backups are not copied to another region. Sessions are
              held in memory only, inside our cluster.
            </li>
            <li>
              Our email, sign-in, hosting, download, website analytics, video, booking and
              video-call providers, and the cloud marketplaces, may process data in other countries,
              including the United States. Amoeba makes its requests to assume your AWS role, and
              reads AWS prices, through AWS’s us-east-1 region in the United States. Microsoft
              Clarity stores what it records in Microsoft’s cloud, and Google Analytics what it
              receives in Google’s cloud.
            </li>
            <li>
              If you are outside India, your data is transferred to India, where Coral and Amoeba
              are hosted. Some providers in <a href="#sharing">section&nbsp;7</a> handle data
              outside India. From about May 2027, India’s DPDP Act allows this except to countries
              the Government of India restricts. India has no EU adequacy decision. Where the law
              requires a safeguard for such a transfer, such as standard contractual clauses for
              data from the EU or UK, we put one in place; email us for a copy.
            </li>
          </ul>
        </Section>
        <Section id="retention" title="9. How long we keep data">
          <p className="sub">
            <b>Set by how Coral and Amoeba work</b>
          </p>
          <ul>
            <li>Sign-in cookie, on either console: 10 minutes, or until sign-in completes.</li>
            <li>
              Session, on either console: ends after 30 minutes idle, 12 hours, or sign-out; the
              server-side record is kept in memory only until then.
            </li>
            <li>
              Current inventory of namespaces, autoscalers, node pools and placements: replaced
              every 5 minutes.
            </li>
            <li>Short-lived workload signals: 24 hours.</li>
            <li>Database backups: 7 days.</li>
            <li>
              Amoeba’s recent agent reports, and the disk-speed readings and copy progress it
              receives while it moves a VM’s data: deleted 72 hours after the end of the day (UTC)
              they arrived, so after 3 to 4 days; Amoeba’s hourly usage history: 31 days; the list
              of VMs you can onboard: in memory only, for up to 60 seconds.
            </li>
            <li>
              Your original disks after an Amoeba migration: deleted once Amoeba has checked the
              switch of your folders to the pool, and only once their snapshot has succeeded; the
              snapshots: deleted 7 days after the disk (<a href="#amoeba">section&nbsp;4.3</a>). A
              spare pool disk Amoeba added but did not use: deleted after 24 hours.
            </li>
          </ul>
          <p className="sub">
            <b>Set by us</b>
          </p>
          <ul>
            <li>
              Your account, organisation and connect token records: while your organisation uses
              Coral, and for 30 days after it closes its account or you ask us to delete your data.
            </li>
            <li>
              Amoeba account, organisation, connection, VM, usage and migration records, and the
              audit log: while your organisation uses Amoeba, and for 30 days after it stops or asks
              us to delete them.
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
            <b>Disconnecting a cluster.</b> <code>zoorikctl cluster disconnect</code> removes Coral
            from your cluster and offers to undo Coral’s cloud changes: it puts back each node pool
            minimum Coral lowered, which may add machines, then removes the cloud identity it
            created. It does not contact Zoorik or delete the data we already hold; to have it
            deleted, email <a href="mailto:founders@zoorik.com">founders@zoorik.com</a>.
          </p>
        </Section>
        <Section id="security" title="10. How we protect data">
          <ul>
            <li>
              <b>In transit:</b> every connection to Zoorik from the internet uses HTTPS. Plain HTTP
              is redirected, and browsers are told to use HTTPS only (HSTS). Inside our cluster, the
              session store accepts connections only from Coral’s backend. Cloudflare re-encrypts
              traffic to our servers and checks their certificate, and our web gateway accepts
              connections only from Cloudflare. Coral reaches its database over TLS 1.2 or later.
              Amoeba reaches its database over TLS and checks the database’s certificate.
            </li>
            <li>
              <b>At rest:</b> Microsoft Azure encrypts our database and disks.
            </li>
            <li>
              <b>Coral sign-in:</b> no passwords; OpenID Connect with PKCE and a nonce; Secure,
              HttpOnly cookies; anti-forgery tokens; sessions end after 30 minutes idle or 12 hours.
              The console cannot be framed by other sites, and it loads scripts only from its own
              address, which is also where Cloudflare serves its bot-detection script (
              <a href="#cookies">section&nbsp;6</a>).
            </li>
            <li>
              <b>Amoeba sign-in:</b> no passwords; OpenID Connect with PKCE and a nonce; Secure,
              HttpOnly cookies; anti-forgery tokens; sessions end after 30 minutes idle or 12 hours.
            </li>
            <li>
              <b>Separation (Coral):</b> row-level security in the database keeps each
              organisation’s data apart, and every agent upload is tied to the organisation of its
              authenticated credential.
            </li>
            <li>
              <b>Separation (Amoeba):</b> Amoeba’s code limits every console read and action to the
              signed-in organisation, and each agent key works only for its own VM.
            </li>
            <li>
              <b>Credentials (Coral):</b> connect tokens and cluster credentials are stored only as
              SHA-256 fingerprints. A connect token works once and expires after 60 minutes; a
              cluster credential lasts 90 days and is replaced automatically before it expires. We
              hold no customer cloud credentials. Coral acts through an identity in your own cloud
              account.
            </li>
            <li>
              <b>Credentials (Amoeba):</b> Amoeba acts through Zoorik’s app, which your admin
              approves and gives a role; Zoorik proves the app’s identity to Microsoft with a
              credential that only Zoorik’s servers can use. On AWS, Amoeba assumes the role you
              create, with your organisation’s external ID, using an access key for Zoorik’s own AWS
              account that only Zoorik’s servers hold. Each Amoeba agent has its own key, which
              signs Amoeba’s commands to it. A single-use token delivers the key at install, and
              every reinstall replaces it. Amoeba stores the key itself, not a fingerprint, because
              it needs the key to sign commands.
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
            sign in to Coral or Amoeba with, or the address you used to contact us, and tell us what
            you want. For Amoeba, also include your Azure directory id or AWS account id. We may ask
            you to confirm that you control that address. We reply within 30 days; if a request is
            complex, we will tell you within those 30 days why we need more time. If your data is
            part of a customer’s cluster or VM data, ask that customer (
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
              to Coral or Amoeba with and, for Amoeba, include your Azure directory id or AWS
              account id. We will stop, and tell you if that means you can no longer use Coral or
              Amoeba. This does not affect what we did before;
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
            <a href="#website">section&nbsp;4.6</a> describes, as does YouTube once its player loads
            on the Coral and Amoeba pages, and <a href="#website">section&nbsp;4.6</a> says how to
            stop Clarity and Google Analytics recording your visits. To use Coral or Amoeba, you
            must sign in with Microsoft or Google. To use Amoeba, your admin must also connect your
            Azure subscription or AWS account (<a href="#amoeba">section&nbsp;4.3</a>).
          </p>
          <h3 id="rights-automated">11.6 Automated decisions</h3>
          <p>
            We make no decision that has legal or similarly significant effects on you based only on
            automated processing. Coral does make some account decisions automatically: for example,
            it adds you to an organisation as a Viewer when you connect a cluster from a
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
            policy first: we will email the people who sign in to Coral or Amoeba, and also show the
            notice in the Amoeba console. Earlier versions are available on request from{" "}
            <a href="mailto:founders@zoorik.com">founders@zoorik.com</a>.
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
