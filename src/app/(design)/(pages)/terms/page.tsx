import type { Metadata } from "next";

import { PageScript } from "@/design/behaviour/page-script";
import { Blocks, Doc, HelpLine, Note, Section, Top } from "@/design/kit";
import { pageMetadata } from "@/design/metadata";
import { Shell } from "@/design/shell";

import "@/styles/design/pages/terms.css";

const path = "/terms";

export const metadata: Metadata = pageMetadata(path);

export default function TermsPage(): React.JSX.Element {
  return (
    <Shell path={path} script={<PageScript />}>
      <Top
        title="Terms of use"
        line="The agreement between Zoorik and the organisations that use our products."
        kind="read"
      />
      <Doc
        intro={
          <>
            <p>Effective 2 November 2026 · Version&nbsp;1.1</p>
            <p>
              These terms are the agreement between Zoorik and the organisation that uses our
              products. Read them with our <a href="/privacy">Privacy Policy</a> (
              <a href="/privacy">zoorik.com/privacy</a>), which explains how we handle personal
              data.
            </p>
          </>
        }
      >
        <Section id="short-version" title="The short version">
          <ul>
            <li>
              These terms cover zoorik.com, Coral, Amoeba, zoorikctl, our agents and the free
              assessment scripts.
            </li>
            <li>Our products are for businesses. You accept these terms for your organisation.</li>
            <li>
              Coral and Amoeba make real changes in your clusters and cloud accounts. Some Coral
              settings are on as soon as a cluster connects. Check these settings, and keep your own
              backups.
            </li>
            <li>
              Once the switch to the new disks is checked, Amoeba deletes your original disks, and
              their snapshots 7 days after that.
            </li>
            <li>Your data stays yours. We use it only to run our products for you.</li>
            <li>
              Savings figures are estimates. We promise no level of savings or uptime unless a
              signed agreement does.
            </li>
            <li>
              You can stop at any time. Indian law applies, and the courts in Bengaluru decide
              disputes.
            </li>
          </ul>
        </Section>
        <Section id="terms-agreement" title="The agreement">
          <h3 id="who-we-are">1. Who we are</h3>
          <p>
            “Zoorik”, “we” and “us” mean Zoorik Private Limited, a company incorporated in India,
            CIN U62011KA2026PTC228102, with its registered office at Vaishnavi Signature, No. 78/9,
            Outer Ring Road, Bellandur, Bangalore South, Bangalore 560103,&nbsp;Karnataka.
          </p>
          <p>
            “You” means the organisation that uses our products. The people who use them for it must
            follow these terms&nbsp;too.
          </p>
          <h3 id="scope">2. What these terms cover</h3>
          <ul>
            <li>
              <b>zoorik.com</b> and our other websites.
            </li>
            <li>
              <b>Coral</b>, which rebalances Kubernetes clusters on Azure and AWS: its console, its
              agent and its node daemon.
            </li>
            <li>
              <b>Amoeba</b>, which rightsizes block storage on Azure: its console, its agent and its
              set-up script.
            </li>
            <li>
              <b>zoorikctl</b>, our command-line tool.
            </li>
            <li>
              <b>The free assessment scripts</b> at zoorik.com/assess/k8s and
              zoorik.com/assess/disks.
            </li>
          </ul>
          <p>Together we call these “our products”.</p>
          <h3 id="accepting">3. Accepting these terms</h3>
          <ul>
            <li>
              You accept these terms for your organisation when you accept them in Coral or Amoeba,
              or when you first sign in to Coral, connect a cluster or connect Amoeba, whichever
              comes first. By doing so you confirm that you are allowed to accept them for your
              organisation. If you are not, do not use our products.
            </li>
            <li>
              Our products are for businesses, not for personal use. You must be at least 18 to use
              them.
            </li>
            <li>
              If your organisation has signed a separate agreement with us, that agreement wins
              where it differs from these terms. If you buy through a cloud marketplace, the
              contract you accept there governs that purchase and wins where it differs from these
              terms.
            </li>
          </ul>
        </Section>
        <Section id="terms-use" title="Using our products">
          <h3 id="account">4. Your organisation’s account</h3>
          <ul>
            <li>
              You sign in to Coral with Microsoft or Google. The first person to connect a cluster
              becomes the Owner of the organisation. Anyone who later connects a cluster from an
              Azure subscription or AWS account your organisation already holds joins it as a
              Viewer, who can see everything but change nothing. To change someone’s role or remove
              them, email <a href="mailto:founders@zoorik.com">founders@zoorik.com</a>.
            </li>
            <li>Amoeba has one organisation for each Azure directory you connect.</li>
            <li>
              Your organisation is responsible for everything done in its account. Keep your Coral
              sign-in secure, and tell us at once if you think someone has misused your account.
            </li>
          </ul>
          <h3 id="what-changes">5. What our products change, and your instructions</h3>
          <p>
            Coral and Amoeba act in your clusters and cloud accounts. The settings you turn on or
            leave on, and the choices you make in our products, are your instructions to us. We act
            on them, and we use the access you give us only to carry them out and to run our
            products for&nbsp;you.
          </p>
          <p>
            <b>Coral.</b> Depending on its settings, Coral:
          </p>
          <ul>
            <li>
              changes the CPU, memory and number of replicas of your workloads, and creates or takes
              over their HorizontalPodAutoscalers, which can restart or replace their pods;
            </li>
            <li>moves pods between nodes;</li>
            <li>drains and removes nodes, and changes node pools;</li>
            <li>
              if your cluster has no node provisioner or cluster autoscaler when you connect it,
              turns on your cloud’s own (Node Auto Provisioning on AKS, Karpenter on EKS), after you
              confirm.
            </li>
          </ul>
          <p>
            <b>What is on when a cluster connects.</b> Workload optimization, Node optimization and
            the Evictor are all on, unless you switch Workload optimization or Node optimization off
            in the Connect dialog. You can switch the Evictor off only in Settings. With Node
            optimization on, Coral drains and removes the nodes it finds surplus without asking
            first. Switching Node optimization off does not stop the Evictor, which empties nodes in
            any pool your cluster autoscaler or Karpenter manages. No workload’s CPU, memory or
            replicas change until you turn on Automatically optimize, which is off at first.
            Rebalancing runs only when someone in your organisation starts it or saves a schedule.
          </p>
          <Note
            text={
              <Blocks>
                <p>
                  <b>Rebalancing and PodDisruptionBudgets</b>
                </p>
                <p>
                  A rebalancing run moves pods only in ways that respect your PodDisruptionBudgets.
                  If pods are still on a node 45 minutes later, Coral leaves that node in place and
                  goes on with the rest of the&nbsp;run.
                </p>
              </Blocks>
            }
          />
          <p>
            <b>Amoeba.</b> Choosing a VM in Amoeba is your instruction to us to:
          </p>
          <ul>
            <li>install the Amoeba agent on it;</li>
            <li>
              copy its data disks onto a pool of new disks, inside the VM, then switch each disk
              over, which briefly stops and restarts the services that use it;
            </li>
            <li>
              once the switch is checked and each original disk’s snapshot has succeeded, delete the
              original disks;
            </li>
            <li>delete those snapshots 7 days after that;</li>
            <li>grow and shrink the pool, deleting pool disks it no longer needs.</li>
          </ul>
          <p>
            A move only goes forward: Amoeba cannot move a VM back to its original disks. Once a
            snapshot is deleted, the data on that original disk cannot be&nbsp;recovered.
          </p>
          <p className="sub">
            <b>Your part.</b>
          </p>
          <ul>
            <li>
              Check each setting before you rely on it, and try our products on systems you can
              afford to disturb first.
            </li>
            <li>Keep your own backups of any data you cannot afford to lose.</li>
            <li>
              Do not use our products on systems where an automatic change could put anyone’s life
              or safety at risk.
            </li>
          </ul>
          <p>
            <b>Your cloud bill.</b> Your cloud provider bills you for your resources, including the
            nodes your cluster’s provisioner adds and the disks and snapshots Amoeba creates or
            keeps. The savings our products show are estimates.
          </p>
          <h3 id="proper-use">6. Using our products properly</h3>
          <p>You must not:</p>
          <ul>
            <li>
              use our products on clusters, subscriptions or accounts you are not allowed to manage;
            </li>
            <li>use them to break the law or your cloud provider’s terms;</li>
            <li>
              try to reach another organisation’s data, or test our security without our written
              permission (we welcome security reports at{" "}
              <a href="mailto:founders@zoorik.com">founders@zoorik.com</a>);
            </li>
            <li>copy, change or reverse engineer our software, except where the law allows it;</li>
            <li>
              overload or disrupt our products, resell them, or use them to build a competing
              product.
            </li>
          </ul>
        </Section>
        <Section id="terms-data" title="Data and software">
          <h3 id="your-data">7. Your data</h3>
          <ul>
            <li>
              Your data stays yours. You let us process it only to provide, secure and support our
              products for you, as our <a href="/privacy">Privacy Policy</a> describes.
            </li>
            <li>
              You are responsible for having the right to give us your data, including any personal
              data in your cluster or VM data.
            </li>
            <li>If you send us feedback or ideas, we may use them freely, with no duty to you.</li>
          </ul>
          <h3 id="processing-for-you">8. When we process personal data for you</h3>
          <p>
            When your cluster or VM data contains personal data, we process it for you (
            <a href="/privacy#roles">Privacy Policy, section&nbsp;3</a>). For that data, we:
          </p>
          <ul>
            <li>
              act only on your instructions: these terms, your settings and choices in our products,
              and what you ask us in writing;
            </li>
            <li>make sure everyone at Zoorik who can access it keeps it confidential;</li>
            <li>
              protect it as <a href="/privacy#security">section&nbsp;10 of the Privacy Policy</a>{" "}
              describes;
            </li>
            <li>
              use only the sub-processors listed in{" "}
              <a href="/privacy#sharing">section&nbsp;7 of the Privacy Policy</a>, bind each one to
              protect the data as these terms do, and stay responsible for them; tell you before we
              add or replace one, so that you can object, and if we cannot resolve your objection
              you may stop using the product concerned;
            </li>
            <li>
              help you answer requests from people about their data, and meet your own legal duties;
            </li>
            <li>tell you without undue delay after we learn of a breach that affects it;</li>
            <li>
              delete it when you stop using our products, as{" "}
              <a href="/privacy#retention">section&nbsp;9 of the Privacy Policy</a> describes,
              unless the law requires us to keep it;
            </li>
            <li>
              answer your reasonable written security questions, once a year, so you can show you
              meet your duties.
            </li>
          </ul>
          <p>
            If the GDPR or the UK GDPR applies to that data, we will sign a data processing
            agreement with you that includes the European Commission’s standard contractual clauses
            (and, for UK data, the UK addendum); email{" "}
            <a href="mailto:founders@zoorik.com">founders@zoorik.com</a>.
          </p>
          <h3 id="our-software">9. Our software</h3>
          <ul>
            <li>
              We own our products. While you use them, we give your organisation a limited,
              non-exclusive, non-transferable right to use them, and to install zoorikctl and our
              agents, for its own business.
            </li>
            <li>You may run the free assessment scripts to assess your own environments.</li>
            <li>Open-source parts of our products come under their own licences.</li>
            <li>Zoorik, Coral and Amoeba, and their logos, are our trademarks.</li>
          </ul>
        </Section>
        <Section id="terms-service" title="Fees and service">
          <h3 id="fees">10. Fees</h3>
          <ul>
            <li>zoorik.com and the free assessment scripts are free.</li>
            <li>
              If you pay for a product, the price, billing period and payment terms are in your
              order or your marketplace purchase. Prices do not include taxes, such as GST, unless
              they say so.
            </li>
          </ul>
          <h3 id="availability">11. Availability and changes</h3>
          <ul>
            <li>
              We work to keep our products available, but we promise no level of uptime unless a
              signed agreement does.
            </li>
            <li>
              We may change or remove features. If a change takes away something you rely on, we
              will tell you in advance where we can.
            </li>
          </ul>
          <h3 id="stopping">12. Stopping, suspension and ending</h3>
          <p className="sub">
            <b>You can stop at any time.</b>
          </p>
          <ul>
            <li>
              <b>Coral:</b> <code>zoorikctl cluster disconnect</code> removes Coral from your
              cluster and offers to remove the cloud identity it created. Running pods keep their
              current resources, and a node provisioner that connecting turned on stays in your
              cluster.
            </li>
            <li>
              <b>Amoeba:</b> wait until no VM shows “Creating pool” in the Amoeba console. Then
              remove the Zoorik Storage Operator role assignment, or remove Zoorik’s app from your
              directory, and run <code>systemctl disable --now amoeba-agent</code> on each VM. Your
              data stays on the <code>zoorik-amoeba-pool-…</code> disks, and nothing grows them once
              Amoeba stops, so keep them and watch their free space. Snapshots Amoeba has not
              deleted yet stay in your subscription until you delete them.
            </li>
            <li>
              Stopping does not delete the data we hold straight away. We delete it within 30 days
              after you stop, or after you ask us at{" "}
              <a href="mailto:founders@zoorik.com">founders@zoorik.com</a>, as{" "}
              <a href="/privacy#retention">section&nbsp;9 of the Privacy Policy</a> describes.
            </li>
          </ul>
          <p>
            <b>We may suspend or end your access</b> if you break these terms, do not pay, or your
            use puts others or our products at risk. We will tell you first, unless the risk is
            urgent or the law stops us.
          </p>
          <p>
            Sections&nbsp;7, 8, 9, 12 to 16, 18 and 19, and any fees you already owe, still apply
            after access&nbsp;ends.
          </p>
        </Section>
        <Section id="terms-liability" title="Liability">
          <h3 id="no-promises">13. What we do not promise</h3>
          <ul>
            <li>
              To the extent the law allows, we provide our products “as is” and “as available”,
              without any promise that they are fit for a particular purpose or free of errors.
            </li>
            <li>
              Recommendations and savings figures are estimates. A change to a workload or a node
              can affect how your systems run. You decide which changes to allow.
            </li>
            <li>We are not responsible for your cloud provider’s services, prices or outages.</li>
          </ul>
          <h3 id="liability">14. Limits on liability</h3>
          <ul>
            <li>
              Neither of us is liable to the other for indirect or consequential losses, or for lost
              profits, revenue or business. This does not limit fees you owe us or your duties under{" "}
              <a href="#claims">section&nbsp;15</a>.
            </li>
            <li>
              We are not liable for the loss of data that you could have restored from a backup kept
              as <a href="#what-changes">section&nbsp;5</a> asks.
            </li>
            <li>
              Our total liability to you for all claims is limited to the greater of what you paid
              us in the 12 months before the claim arose and ₹10,000.
            </li>
            <li>
              These limits do not apply to fraud, wilful misconduct, or any liability the law does
              not allow us to limit.
            </li>
          </ul>
          <h3 id="claims">15. Claims against us</h3>
          <p>
            If someone else makes a claim against us because of your data or your instructions to
            us, or because you used our products against these terms or the law, you will defend us
            and pay the losses and reasonable costs that result. This does not cover a claim caused
            by our own breach of these terms. We will tell you about the claim promptly and let you
            control its&nbsp;defence.
          </p>
        </Section>
        <Section id="terms-general" title="General">
          <h3 id="confidentiality">16. Confidentiality</h3>
          <p>
            Each of us keeps the other’s non-public information confidential and uses it only for
            these terms. This does not cover information that is public, that the receiver already
            had or built on its own, or that the law requires it to disclose; in that last case, the
            receiver tells the other first where the law&nbsp;allows.
          </p>
          <h3 id="changes">17. Changes to these terms</h3>
          <p>
            When we change these terms, we post the new version here and update the date at the top.
            Before an important change takes effect, we will email Coral users at least 30 days
            ahead. Amoeba keeps no contact details, so for Amoeba we will show a notice in the
            Amoeba console at least 30 days ahead. A change the law requires may take effect sooner.
            If you keep using our products after a change takes effect, the new terms apply. If you
            do not agree, stop using&nbsp;them.
          </p>
          <h3 id="law-disputes">18. Law and disputes</h3>
          <ul>
            <li>Indian law governs these terms.</li>
            <li>
              If a dispute arises, email us first, and we will both try to settle it within 30 days.
            </li>
            <li>If we cannot, the courts in Bengaluru, Karnataka, decide it, and only they.</li>
          </ul>
          <h3 id="general">19. General</h3>
          <ul>
            <li>
              These terms, the <a href="/privacy">Privacy Policy</a> and any order or agreement you
              sign with us are the whole agreement between us about our products.
            </li>
            <li>
              You may not transfer these terms without our written consent. We may transfer them as
              part of a merger, acquisition or sale of our business.
            </li>
            <li>
              Neither of us is responsible for delays caused by events outside its reasonable
              control.
            </li>
            <li>
              If a court finds part of these terms unenforceable, the rest still applies. Not
              enforcing a term is not a waiver of it.
            </li>
            <li>
              We send notices to the email address of your Coral organisation’s Owner. Amoeba keeps
              no contact details, so for Amoeba we show notices in the Amoeba console. Send notices
              to us at <a href="mailto:founders@zoorik.com">founders@zoorik.com</a>.
            </li>
            <li>You must follow the export control and sanctions laws that apply to you.</li>
            <li>These terms are written in English, and the English version applies.</li>
          </ul>
          <h3 id="contact">20. Contact us</h3>
          <p>
            <b>Email:</b> <a href="mailto:founders@zoorik.com">founders@zoorik.com</a> ·{" "}
            <b>Post:</b> our registered office (<a href="#who-we-are">section&nbsp;1</a>). For
            privacy questions and grievances, see{" "}
            <a href="/privacy#contact">section&nbsp;15 of the Privacy Policy</a>.
          </p>
        </Section>
      </Doc>
      <HelpLine title="Questions about this page?" />
    </Shell>
  );
}
