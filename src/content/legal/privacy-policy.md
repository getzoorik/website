# Privacy Policy

**Effective date:** 28 December 2026 · **Version:** 1.7

This policy explains what personal data Zoorik collects, why, who we share it with, where we keep it, how long we keep it, and how you can see, correct or delete it. Where a point is technical, we say exactly what happens.

## The short version

- You sign in to Zoorik with Microsoft or Google. We never see your password.
- We keep your name, your email address and your sign-in details so that you can use Zoorik.
- The Zoorik agent sends us usage figures, an inventory of your nodes and workloads, and events. Its Kubernetes permissions do not let it read your Secrets or ConfigMaps. Its node daemon runs as root on each Linux node so that it can move running pods; the daemon has no connection to Zoorik, and nothing it can reach is sent to us.
- zoorik.com has no forms that send what you enter. Cloudflare hosts it, measures visits and checks for bots, Microsoft Clarity records how visitors use its pages, and Google Analytics counts visits, with cookies outside the EEA, the UK and Switzerland.
- The free assessment scripts upload nothing. You decide whether to email us the file they write.
- The Zoorik service's data are stored in Microsoft Azure, in the Central India region.
- To see, correct, export or delete your data, email founders@zoorik.com.

## 1. Who we are

"Zoorik", "we" and "us" mean Zoorik Private Limited, a company incorporated in India, CIN U62011KA2026PTC228102, with its registered office at Vaishnavi Signature, No. 78/9, Outer Ring Road, Bellandur, Bangalore South, Bangalore 560103, Karnataka.

Zoorik makes one product, also called Zoorik, which rebalances Kubernetes clusters on Azure and AWS. You can reach us at founders@zoorik.com. Section 15 names our grievance officer.

## 2. What this policy covers

- **zoorik.com**, including zoorik.com/login and zoorik.com/assessment. www.zoorik.com and our other domains only redirect to zoorik.com.
- **Zoorik**: the service and its console, currently at dev.zoorik.com/coral.
- **The Zoorik agent** and its node daemon, which you install in your own clusters.
- **zoorikctl**, our command-line tool, downloaded through get.zoorik.com, and **our Helm chart and Terraform modules**, which you can use instead of zoorikctl to install the Zoorik agent and create its cloud identity.
- **The free assessment**: the `zoorik` package on npm and PyPI, which you run with `npx -y zoorik assess`, and the older scripts at zoorik.com/assess/k8s and zoorik.com/assess/disks.
- **Email** you send us, **calls** you book with us, and **leads and subscriptions** that reach us from Microsoft Marketplace and AWS Marketplace.

**What other companies do for themselves.** When you sign in with Microsoft or Google, book a call through Cal.com, download from GitHub, or visit zoorik.com while Microsoft Clarity and Google Analytics record the visit, those companies also use your data for their own purposes, under their own privacy policies. This policy covers what reaches Zoorik and what those companies do for us (section 7). It does not cover sites we only link to, such as LinkedIn, X, Reddit, Medium, our YouTube channel, and the AI assistants our footer opens with a question about the page (ChatGPT, Claude, Perplexity and Grok).

## 3. Our two roles

**We decide how the data is used (controller).** This covers your Zoorik account, our website, email you send us, calls you book, Marketplace leads and subscriptions, assessment files you send us, and our own logs. India's Digital Personal Data Protection Act, 2023 (the DPDP Act) calls this role a "Data Fiduciary"; the GDPR calls it a "controller".

**We act for our customer (processor).** When an organisation connects a cluster, the Zoorik agent sends us data about that cluster (section 4.2). The customer organisation is the controller of that data. We use it only to provide Zoorik to that customer, under the customer's agreement with us.

If your personal data appears in a customer's cluster data, that customer's privacy notice applies, so please contact them. If you contact us instead, we will refer you to them.

## 4. What we collect, and why

**Legal basis in India.** Under India's DPDP Act, we use the data in sections 4.1, 4.3 and 4.6 because you, or the person who connected your organisation, gave it to us or let our products read it for that purpose (section 7(a) of the Act). If you tell us you no longer want us to use it, we stop. We do not rely on your consent for anything else. The "Legal basis" entries below are the bases under the GDPR (section 11.3).

### 4.1 Your Zoorik account

You sign in with Microsoft (a work, school or personal account) or Google. Your browser goes to them, they check your password, and they send us a signed sign-in token. We ask only for your basic profile and email address (the `openid`, `profile` and `email` scopes). We keep only the facts in that token, and no Microsoft or Google token.

| What we keep | Why | Legal basis |
|---|---|---|
| Your email address, whether it is verified (Google must confirm it or we refuse the sign-in; for Microsoft work accounts we use Microsoft's flag that your organisation owns the email domain, and we treat personal Microsoft accounts as unverified), and your display name | To create your account, recognise you and show your name | To provide Zoorik under our contract with you or your organisation; where the contract is with your organisation, our legitimate interest in providing the service it bought |
| Your sign-in identity: the provider and its issuer, your id there (your Microsoft Entra object id or Google account id), your directory (your Microsoft tenant id or Google Workspace domain), and when we first and last saw this sign-in | To recognise you each time you sign in | As above |
| Your organisation's name and status (active, suspended or closed), and your role in it (Owner, Admin or Viewer) | To group your organisation's people and clusters, and to decide what you can see and do | As above |
| Each connect token you create (each time you click Connect): who created it and in which organisation, whether you turned on Workload optimization and Node optimization, when it was issued, expired and used, and which cluster it connected. We store only a fingerprint (SHA-256 digest) of the token | To connect your cluster securely, and to record who connected it | As above, and our legitimate interest in security |
| Your session: a fingerprint of your session token, your person id, email address and display name, an anti-forgery (CSRF) token and timestamps | To keep you signed in and block forged requests | As above |

**Your organisation**
- When your first cluster connects, Zoorik creates an organisation and makes you its Owner. It is named after your email domain, or "[your name]'s organization" if your email is unverified or on a consumer domain such as gmail.com.
- If someone later connects a cluster from an Azure subscription or AWS account your organisation already holds, they join your organisation as a Viewer.
- Zoorik records your person id with the settings, policies and rules you create or change, with the actions you start on a cluster, such as a rebalancing run, and when you mark a cluster as not production.
- Other members can see your display name on rebalancing plans and runs you started, and your person id on workload events you started and on a cluster you marked as not production.
- These records keep your person id after you leave the organisation.

### 4.2 Cluster data the Zoorik agent sends (we act for the customer)

**How the agent connects.** Inside your environment, the agent reads from the Kubernetes API, each node's kubelet and your cloud's instance metadata. It also calls your cloud's API to look up and remove nodes, and to lower a node pool's minimum size when that minimum alone keeps a node Zoorik has emptied, recording the earlier minimum in a tag on the pool. It does this with an identity in your own account. The only place outside your cluster and cloud account it sends data to is Zoorik, over outbound HTTPS. It fetches its instructions from Zoorik and accepts no connection from outside your cluster.

| What | When | What it contains |
|---|---|---|
| Registration | When the agent registers | The agent's id and version; the cluster's name and resource id (an AKS resource id, which includes your Azure subscription id, or an EKS ARN); the capabilities it detected; and the cloud account from instance metadata (your Azure subscription id and resource group, or your AWS account id and region) |
| Heartbeat | Every 60 seconds | The agent's id; the cluster's name and resource id; its capabilities; the images of Zoorik's components it runs and whether an update worked; the cluster autoscaler's status; and, for each node pool Zoorik may empty, its name, node count and the names of nodes Zoorik has tainted |
| Usage | Read every 30 seconds, sent as 5-minute summaries | CPU, memory, out-of-memory kills, probe failures and CPU pressure per container, tagged with the namespace, the workload's kind and name, and the container's name |
| Inventory | Every 5 minutes | Nodes (name, id, cloud provider id, pool, VM size, zone, region, capacity and requests); workloads (namespace, kind, name, replicas, each container's requests and limits, whether probes are set, scheduling facts, PodDisruptionBudgets, autoscalers); namespaces, LimitRanges, ResourceQuotas and NodePools; up to 64 labels per workload and namespace; the value of the `coral.zoorik.com/configuration` annotation; the names of pods that hold a node |
| Events | When they happen | Out-of-memory kills, memory-pressure evictions and startup failures, with the pod's name and id and its memory figures; node notices such as spot interruptions, with the node's name and id; what Zoorik did to a workload (resized or replaced pods, deleted a stuck pod, took over or handed back an autoscaler) and why, with the pod's name and id; the pods Zoorik moved off a node |
| Kubernetes messages | When Kubernetes refuses or cannot carry out a change Zoorik makes to a workload | The message text, cut to 1,024 characters: a ResourceQuota, LimitRange or admission policy refusing a pod, an eviction or an in-place resize, or the scheduler being unable to place a pod |
| Node actions | While Zoorik drains, cordons or removes a node, or changes a node pool, and when it finishes | The node and pool; the pods it moved (namespace, name and id) and how; the outcome; and a message that can name pods and quote the reason Kubernetes or your cloud API gave for refusing a step. These messages are not shortened |

If the agent cannot reach us, it keeps usage summaries for later in a buffer of up to 1 GiB inside its own pod, in your cluster.

Most of this data describes machines and software, not people, but it can contain personal data: a namespace, label, node name or message might include a person's name. Members of the customer's organisation see this data in the Zoorik console.

### 4.3 zoorikctl and downloads

- zoorikctl sends us your connect token and a user agent naming the zoorikctl version, your operating system and your architecture. We use the token to connect your cluster to your organisation, and the user agent to see which versions are in use and fix problems. Legal basis: to provide Zoorik, and our legitimate interest in supporting the versions people run.
- `zoorikctl cluster disconnect` does not contact Zoorik.
- Cloud set-up runs under your own `az` or `aws` sign-in, so we never receive your cloud credentials.
- When you download zoorikctl through get.zoorik.com, Cloudflare and GitHub see your IP address and your download tool's user agent. When you install it from our Homebrew tap (getzoorik/tap) or Scoop bucket (getzoorik/scoop-bucket), install the Zoorik agent with our Helm chart (`oci://ghcr.io/getzoorik/charts/coral-agent`), or your cluster pulls the Zoorik agent images from GitHub's registry, GitHub sees them. When you use our Terraform modules from the Terraform Registry, HashiCorp and GitHub see them.
- A Helm or Terraform install does not contact Zoorik; the agent does once it starts (section 4.2).
- zoorikctl's region is labelled "us". That is only a label: it points at the Zoorik service hosted in Central India (section 8).

### 4.4 Our logs

- Zoorik's backend identifies organisations, clusters, people and requests in its logs by id, not by email address. Some lines contain cluster names, node names and cluster resource ids.
- Zoorik's backend does not log your IP address or your browser's user agent.
- The gateway in front of the Zoorik service writes a line for each request with the IP address and user agent of whoever made it, which Cloudflare passes on. These lines stay on our cluster's machines, are not collected anywhere else, and are deleted when the machine's log rotates or the machine is replaced.
- Cloudflare sits in front of our servers and handles every request, including your IP address (section 7).

We use logs to run the service, keep it secure and fix problems. Legal basis: our legitimate interest in doing those things.

### 4.5 zoorik.com

**What the site itself does**
- It has no forms that send what you enter. Its two cost calculators work out their figures in your browser. The product you pick on zoorik.com/assessment is written into the page's address, which Clarity and Google Analytics record with the page; nothing else you choose there leaves your browser. The Copy button writes the command only to your clipboard: Clarity learns that you copied it, not what (below).
- Apart from Google Analytics (below), its own code sets no cookies and uses no browser storage. It serves its own fonts.
- It has no advertising, no chat widget and no embedded maps. Its own code loads two analytics services, Microsoft Clarity and Google Analytics, and Cloudflare adds its Web Analytics as it serves each page (all below). No page of it loads anything from YouTube.

**Microsoft Clarity.** Every page of zoorik.com, this one included, loads Microsoft Clarity once the page has finished loading. Clarity records how the page is used, so that we can see what helps visitors and what gets in their way. While you are on a page, it sends Microsoft:
- your clicks, taps, scrolling and mouse movements, and the size of your window;
- when you copy the command on zoorik.com/assessment, click a link to book a demo, or click our email address: the name of that action, so that we can count how often each one happens and on which pages. It is only the name: not the command, and nothing you then do on Cal.com or in your email app;
- the page's address, the page you came from, and what the page showed and how it changed, so that we can replay the visit and see heatmaps. Clarity hides what you type into a field, and the numbers and email addresses on the page, in your browser before anything is sent;
- your browser, operating system, device type and screen size;
- page-speed measures and script errors.

Microsoft receives your IP address with each upload and uses it to work out your country. On zoorik.com, Clarity sets no cookies and uses no browser storage, so it does not link one page you view to the next, or one visit to the next. Microsoft also uses this data for its own purposes, including Microsoft Advertising, as the Microsoft Privacy Statement describes (https://privacy.microsoft.com/privacystatement). To stop Clarity recording your visits, turn on Global Privacy Control in your browser, opt out of Microsoft at https://optout.aboutads.info, or block scripts from clarity.ms.

**Google Analytics.** Every page of zoorik.com, this one included, loads Google Analytics, through Google Tag Manager, once the page has finished loading. It counts visits and shows us which pages people read and how they found them. While you are on a page, it sends Google:
- the page's address and title, the page you came from, and each new page you open on the site;
- when you reach the end of a page (90% of the way down), click a link that leaves zoorik.com, download a file, or start using a cost calculator: that you did it, not what you enter. It can also report a film starting, how far it plays and its end;
- your browser, operating system, device type, screen size and language.

Google receives your IP address, uses it to work out your rough location and to detect spam, and then discards it. Outside the EEA, the UK and Switzerland, Google Analytics sets two cookies (section 6) that hold a random id, so that it can link the pages you view and your return visits in the same browser. In the EEA, the UK and Switzerland it sets no cookies, so it does not link one page you view to the next, or one visit to the next. Google Signals, which links visits to signed-in Google accounts, is off. Google describes how it uses this data at https://policies.google.com/technologies/partner-sites. To stop Google Analytics, install Google's opt-out add-on from https://tools.google.com/dlpage/gaoptout, or block scripts from googletagmanager.com.

**What Cloudflare adds.** Cloudflare hosts zoorik.com. It adds three things to every page, and keeps a log of requests:
- **Web Analytics:** a script that sends Cloudflare the page address and the page you came from (without query strings), your browser's user agent and client hints, and page-speed measures. It sets no cookies and uses no browser storage.
- **Bot detection:** a script that sends Cloudflare signals about your browser, sets the cookies `cf_clearance` and `__cf_ob`, and stores `_cfPre_tabId` in your browser's session storage (section 6).
- **Network error reports:** if a page fails to load because of a network problem, your browser may report the failure to Cloudflare.
- **Request logs:** Cloudflare keeps a log of each request our site's server code handles, with the page address and request details, for up to 7 days, so that we can fix problems.

We use this to deliver the site, protect it from bots, see how fast it is and how it is used, fix problems, and improve it. Legal basis: our legitimate interest in running a secure, working website and making it better.

### 4.6 Email, calls and Marketplace listings

- **Email.** When you email us at founders@zoorik.com, we receive your email address, your name if you give it, your message and any attachments, such as an assessment file. Google Workspace hosts our email. We use it to answer you and to work out what Zoorik could do for you. Legal basis: steps you asked us to take before a contract, or our legitimate interest in answering you.
- **Calls.** When you book a call at cal.com/zoorik/talk or cal.com/zoorik/support, you give your details to Cal.com and the booking reaches us. Calls booked at either page take place on Cal Video, Cal.com's video service. We use the booking to hold the call. Legal basis: steps you asked us to take.
- **Marketplace leads and subscriptions.** If you ask to be contacted from Zoorik's listing in Microsoft Marketplace, Microsoft sends us the details you gave, such as your name, email address, phone number, country, company and job title. If you subscribe to Zoorik in AWS Marketplace, AWS sends your browser to zoorik.com with a registration token and tells us your company and your AWS account id. We use these details to contact you about the product you chose. Legal basis: our legitimate interest in answering your request.
- The Zoorik service itself sends no email.

### 4.7 The free assessment

- You run it with `npx -y zoorik assess`. npm and PyPI, which serve it, see your IP address and your tool's user agent. The older links zoorik.com/assess/k8s and zoorik.com/assess/disks redirect to the public scripts on GitHub; when you fetch one, Cloudflare and GitHub see the same.
- It runs on your machine or in your Cloud Shell, with your own signed-in `az`, `aws` and `kubectl` tools. It never contacts Zoorik. Its only other network call fetches public prices from Microsoft (prices.azure.com); AWS prices come through your own `aws` tool.
- It writes one PDF report on your machine and uploads nothing. The npx command keeps a private Python environment in `~/.cache/zoorik`, which it updates from PyPI each time you run it, and the assessment switches off the Azure CLI's own usage telemetry for the `az` commands it runs.
- If you email the report to us, it contains the names of your clusters, node pools, namespaces and workloads, with machine sizes and counts, CPU and memory requests and peak use, and prices, and, where you have them, the names of your Azure subscriptions or AWS accounts and your VMs, with their sizes, disk sizes, used space and prices. Its `--anonymize` option replaces namespace and workload names with hashes, and `--anonymize-clusters` also replaces cluster names. Node-pool names are kept.
- If you allow it, the assessment runs one read-only command inside your Linux VMs through Azure Run Command or AWS Systems Manager Run Command. Your cloud keeps a record of it in your own account; we do not receive it.

## 5. What we do not collect

- **Sensitive personal data** as listed in India's SPDI Rules: passwords, financial details, health, medical or biometric data, or sexual orientation.
- **Your password, or any Microsoft or Google token.** We read the sign-in token once to get the facts in section 4.1, and keep no Microsoft or Google token.
- **Your cloud credentials.** Set-up runs under your own sign-in. Zoorik's node-removal identity lives in your own cloud account.
- **Your Kubernetes Secrets and ConfigMaps.** The Zoorik agent can read only Zoorik's own Secrets and ConfigMaps, and the cluster autoscaler's status ConfigMap. Zoorik's node daemon runs as root and can reach anything on its node, including mounted Secrets, but it has no connection to Zoorik.
- **Your pod logs, or a shell in your pods.** The Zoorik agent has no permission to read pod logs, or to exec into, attach to or port-forward to pods. It reads kubelet metrics through the Kubernetes node proxy, which could also reach the kubelet's log and exec endpoints; Zoorik never calls them.
- **Environment variables, commands and image names.** The Zoorik agent reads pod specs to size and place workloads, and, inside your cluster, looks at environment variable names, Java option values, commands, arguments, image names and annotations to spot Java workloads. None of these is sent to us, except where a Kubernetes or cloud message the agent forwards quotes one (section 4.2), and the image names of Zoorik's own components, which its heartbeat reports. The only annotation sent is `coral.zoorik.com/configuration`.
- **The memory of your pods.** To move a running pod, Zoorik's node daemon runs as root on each Linux node and checkpoints the pod. The checkpoint holds the pod's memory, which can include secrets the program holds. It stays inside your cluster, moves between the two nodes over mutual TLS, and is deleted when the move ends. The node daemon has no connection to Zoorik.
- **Anything from the assessment scripts**, unless you email us the file.

## 6. Cookies and browser storage

**On the Zoorik console**

| Name | Type | What it does | How long it lasts |
|---|---|---|---|
| `__Host-coral_session` | Cookie | Keeps you signed in | Up to 12 hours; a session ends after 30 minutes idle, after 12 hours, or when you sign out |
| `__Host-coral_oidc_txn` | Cookie | Protects a sign-in while it is in progress | 10 minutes, cleared when sign-in completes |
| `zoorik-cluster` | Local storage | Remembers the last cluster you chose | Until you clear it |
| `zoorik-connect-os` | Session storage | Remembers the install tab you chose | Until you close the tab |
| `zk-el-view` | Session storage | Remembers how you view the event log | Until you close the tab |
| `zoorik-connect-install` | Session storage | Remembers whether you chose zoorikctl, Helm or Terraform to install | Until you close the tab |
| `zoorik-connect-cloud` | Session storage | Remembers the cloud you chose for a Helm install | Until you close the tab |
| `zoorik-connect-tf-cloud` | Session storage | Remembers the cloud you chose for a Terraform install | Until you close the tab |
| `zk-older-plans:<cluster id>` | Session storage | Remembers rebalancing plans made before you changed a cluster's production mark or spot setting | Until you close the tab |
| `_cfPre_tabId` | Session storage | Set by Cloudflare's bot-detection script, which Cloudflare adds to console pages | Until you close the tab |

The two cookies are needed to sign in; both are Secure and HttpOnly, use SameSite=Lax, and are sent only to the address the console is served from. The console's own seven storage items only remember your choices; `_cfPre_tabId` is Cloudflare's, for bot detection. None is used for analytics or advertising. The console's own code loads no analytics, tracking or third-party script, and its security policy blocks Cloudflare's Web Analytics script.

**On zoorik.com**

| Name | Type | What it does | How long it lasts |
|---|---|---|---|
| `cf_clearance` | Cookie | Set by Cloudflare's bot detection: records that your browser passed its check | 1 year |
| `__cf_ob` | Cookie | Set by Cloudflare's bot detection while its check runs | Until you close your browser |
| `_cfPre_tabId` | Session storage | Set by Cloudflare's bot detection | Until you close the tab |
| `_ga` | Cookie | Set by Google Analytics outside the EEA, the UK and Switzerland: a random id that tells one browser from another | Up to 2 years |
| `_ga_DPV4MD0ZBX` | Cookie | Set by Google Analytics outside the EEA, the UK and Switzerland: keeps track of the visit | Up to 2 years |

`cf_clearance`, `__cf_ob` and `_cfPre_tabId` are Cloudflare's, for bot detection (section 4.5). `cf_clearance` is set for zoorik.com and its subdomains, so your browser also sends it to the Zoorik console. The two `_ga` cookies are Google Analytics', for counting visits (section 4.5), and are set the same way. zoorik.com's own code sets no other cookies, and Microsoft Clarity is set to use no cookies or storage here.

You can block or clear cookies and storage in your browser. If you block the console's cookies, you cannot sign in to Zoorik.

## 7. Who we share data with

We do not sell personal data and do not use it for advertising. We disclose personal data to a government body or court only when the law requires it.

These companies help us run Zoorik. When one of them handles personal data for us, we stay responsible for it. For the cluster data we process for customers (section 3), our sub-processors are Microsoft Azure, Cloudflare and Google, which hosts our email.

| Company | What it does for us | What it handles |
|---|---|---|
| Microsoft Azure | Hosts the Zoorik service in the Central India region | Everything the Zoorik service stores |
| Microsoft (Entra ID) | Sign-in with Microsoft for Zoorik | Your sign-in |
| Microsoft Marketplace | Our listings for Zoorik | Lead details you give when asking to be contacted |
| Google | Sign-in with Google for Zoorik, and our email (Google Workspace) | Your sign-in, and email you send us with its attachments |
| AWS Marketplace | Our listings for Zoorik | When you subscribe: your company, your AWS account id and a registration token |
| Cloudflare | DNS and the secure proxy in front of the Zoorik service; hosting for zoorik.com; get.zoorik.com and the assessment redirects; bot detection, web analytics, error reports and request logs | Every request in transit, including IP addresses, cookies and agent uploads (it decrypts and re-encrypts each request); what its scripts send |
| Microsoft (Clarity) | Analytics for zoorik.com: recordings of visits, heatmaps and page statistics | What section 4.5 lists, and your IP address. Microsoft also uses it for its own purposes (section 2) |
| Google (Analytics) | Analytics for zoorik.com: counts of visits, pages and actions | What section 4.5 lists, and your IP address. Google also uses it for its own purposes (section 2) |
| GitHub | Hosts zoorikctl, its Homebrew tap and Scoop bucket, the install scripts behind get.zoorik.com, the Zoorik agent images and Helm chart, and the assessment's source and older scripts | The IP address of whoever downloads them, including your clusters |
| npm and the Python Package Index (PyPI) | Serve the free assessment (`npx -y zoorik …`) | The IP address and tool user agent of whoever downloads it |
| HashiCorp (Terraform Registry) | Lists Zoorik's Terraform modules | The IP address of whoever downloads them |
| Cal.com | Our booking pages, and Cal Video, which hosts the calls booked through them | What you enter when you book, and the call's audio and video while it runs |

Inside your organisation, other members see what section 4.1 describes and the cluster data your organisation connected.

## 8. Where data is stored, and international transfers

- The Zoorik service's databases, backups, key vault and container registry are in Microsoft Azure, Central India. Backups are not copied to another region. Sessions are held in memory only, inside our cluster.
- Our email, sign-in, hosting, download, website analytics, booking and video-call providers, and the cloud marketplaces, may process data in other countries, including the United States. Microsoft Clarity stores what it records in Microsoft's cloud, and Google Analytics what it receives in Google's cloud.
- If you are outside India, your data is transferred to India, where the Zoorik service is hosted. Some providers in section 7 handle data outside India. From about May 2027, India's DPDP Act allows this except to countries the Government of India restricts. India has no EU adequacy decision. Where the law requires a safeguard for such a transfer, such as standard contractual clauses for data from the EU or UK, we put one in place; email us for a copy.

## 9. How long we keep data

**Set by how the Zoorik service works**
- Sign-in cookie, on the console: 10 minutes, or until sign-in completes.
- Session, on the console: ends after 30 minutes idle, 12 hours, or sign-out; the server-side record is kept in memory only until then.
- Current inventory of namespaces, autoscalers, node pools and placements: replaced every 5 minutes.
- Short-lived workload signals: 24 hours.
- Database backups: 7 days.

**Set by us**
- Your account, organisation and connect token records: while your organisation uses Zoorik, and for 30 days after it closes its account or you ask us to delete your data.
- Cluster data (usage history, inventory, events): while the cluster reports to us, and for 30 days after it stops reporting or the customer asks us to delete it.
- Logs: up to 1 year. Logs the law requires us to keep longer stay for the period it sets.
- Email, assessment files, bookings, and Marketplace leads and subscription notices: 2 years after our last exchange with you.

From about 13 May 2027, India's DPDP Rules require us to keep personal data, and logs of how we processed it, for at least 1 year from that processing (rule 8(3)). Where that rule applies, we keep the data until that year has passed, even when that is later than the 30 days above, and then delete it.

**Set by Cloudflare (zoorik.com)**
- Request logs: up to 7 days.

**Set by Microsoft Clarity (zoorik.com)**
- Recordings of visits: 30 days. Recordings we mark as favourites, and a random sample Microsoft keeps: up to 9 months.
- Heatmaps: up to 9 months.

**Set by Google Analytics (zoorik.com)**
- Data about each visit: up to 14 months. The totals in its standard reports are kept after that.

**Disconnecting a cluster.** `zoorikctl cluster disconnect` removes Zoorik from your cluster and offers to undo Zoorik's cloud changes: it puts back each node pool minimum Zoorik lowered, which may add machines, then removes the cloud identity it created. It does not contact Zoorik or delete the data we already hold; to have it deleted, email founders@zoorik.com.

## 10. How we protect data

- **In transit:** every connection to Zoorik from the internet uses HTTPS. Plain HTTP is redirected, and browsers are told to use HTTPS only (HSTS). Inside our cluster, the session store accepts connections only from Zoorik's backend. Cloudflare re-encrypts traffic to our servers and checks their certificate, and our web gateway accepts connections only from Cloudflare. Zoorik's backend reaches its database over TLS 1.2 or later.
- **At rest:** Microsoft Azure encrypts our database and disks.
- **Sign-in:** no passwords; OpenID Connect with PKCE and a nonce; Secure, HttpOnly cookies; anti-forgery tokens; sessions end after 30 minutes idle or 12 hours. The console cannot be framed by other sites, and it loads scripts only from its own address, which is also where Cloudflare serves its bot-detection script (section 6).
- **Separation:** row-level security in the database keeps each organisation's data apart, and every agent upload is tied to the organisation of its authenticated credential.
- **Credentials:** connect tokens and cluster credentials are stored only as SHA-256 fingerprints. A connect token works once and expires after 60 minutes; a cluster credential lasts 90 days and is replaced automatically before it expires. We hold no customer cloud credentials. Zoorik acts through an identity in your own cloud account.
- **Access:** only a small number of people at Zoorik, and the automated tools we use to build and deploy our products, can access or change the systems that run them.

If a breach affects your personal data, we will tell you, and the authorities the law requires us to tell. To report a security problem, email founders@zoorik.com.

## 11. Your rights

### 11.1 How to use them

Email founders@zoorik.com from the address you sign in to Zoorik with, or the address you used to contact us, and tell us what you want. We may ask you to confirm that you control that address. We reply within 30 days; if a request is complex, we will tell you within those 30 days why we need more time. If your data is part of a customer's cluster data, ask that customer (section 3).

### 11.2 If you are in India

We honour these rights now. India's DPDP Act makes them legal rights from about 13 May 2027. You can:
- get a summary of your personal data, what we do with it, and who we share it with;
- have your data corrected, completed, updated or erased;
- tell us that you no longer want us to use data you gave us (section 4): email us from the address you sign in to Zoorik with. We will stop, and tell you if that means you can no longer use Zoorik. This does not affect what we did before;
- nominate someone to use your rights if you die or cannot act: email us their name and contact details;
- raise a grievance with our grievance officer (section 15). If our answer does not resolve it, you can complain to the Data Protection Board of India.

### 11.3 If you are in the EU or UK

You can ask for access to your data, correction, erasure, restriction, and a machine-readable copy (portability). You can withdraw consent at any time where we rely on it, and object, for reasons about your own situation, to processing based on our legitimate interests; we will then stop unless we have compelling reasons that outweigh your interests or need the data for a legal claim. You can complain to us, to your country's data protection authority, or in the UK to the Information Commissioner's Office.

### 11.4 Elsewhere

Your local law may give you similar rights. Email us and we will help.

### 11.5 Do you have to give us data?

You can browse zoorik.com without giving us your name or email address; Cloudflare, Microsoft Clarity and Google Analytics still receive what section 4.5 describes, and section 4.5 says how to stop Clarity and Google Analytics recording your visits. To use Zoorik, you must sign in with Microsoft or Google.

### 11.6 Automated decisions

We make no decision that has legal or similarly significant effects on you based only on automated processing. Zoorik does make some account decisions automatically: for example, it adds you to an organisation as a Viewer when you connect a cluster from a subscription or account that organisation already holds (section 4.1). You can ask us to review any of them.

## 12. Children

Zoorik is a service for businesses and is not meant for anyone under 18. We do not knowingly collect data from anyone under 18. If you think someone under 18 has given us personal data, email founders@zoorik.com and we will delete it.

## 13. Changes to this policy

When we change this policy, we post the new version here and update the date at the top. Before we use your personal data for a new purpose, we will tell you and update this policy first: we will email the people who sign in to Zoorik. Earlier versions are available on request from founders@zoorik.com.

## 14. Language

This policy is in English only.

## 15. Contact us and grievance officer

**Email:** founders@zoorik.com · **Post:** our registered office (section 1).

**Grievance officer and privacy contact (India).** This person handles grievances and answers questions about how we process your personal data. Every reply we send to a rights request includes these details.
- **Name and title:** Sheldon, CXO
- **Email:** founders@zoorik.com
- **Postal address:** Zoorik Private Limited, Vaishnavi Signature, No. 78/9, Outer Ring Road, Bellandur, Bangalore South, Bangalore 560103, Karnataka

We acknowledge a grievance within 2 working days and resolve it within 30 days.
