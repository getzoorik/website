import { routes } from "@/config/site";
import type { OpenSourceGuide } from "@/content/open-source";

/**
 * `/amoeba-troubleshooting`: a check list in the docs guide frame (`OsGuidePage`), one section per symptom, opening on
 * its short answer, with each check under it as an h3 (the cause, then the fix), then "Still stuck?" and the foot
 * links. The symptoms keep their first headings' addresses (`id`), so older links still land. Text is the guides'
 * markup-lite: `code`, **bold** and [text](href).
 *
 * Product level: every check traces to a line in the public guide or FAQ, never to an internal document. No
 * thresholds, no internal timings, no phase names, no slot counts. Re-read those sources before changing a line.
 */

/** The printed date ("Updated 3 November 2026"), which the sitemap gives the page too. */
export const troubleshootingUpdated = "3 November 2026";

export const troubleshootingGuides: Readonly<Record<"amoeba", OpenSourceGuide>> = {
  amoeba: {
    route: routes.amoebaTroubleshooting,
    product: "amoeba",
    updated: troubleshootingUpdated,
    meta: {
      title: "Amoeba troubleshooting",
      description:
        "What to check, in order, when Amoeba doesn’t list a VM or EC2 instance or hasn’t rightsized its disks yet, and the fix for each.",
    },
    hero: {
      title: "Amoeba troubleshooting",
      deck: "What to check, in order, when a VM is missing or its disks aren’t rightsized yet.",
    },
    sections: [
      {
        title: "VM not showing",
        id: "amoeba-is-not-showing-my-vm",
        blocks: [
          {
            kind: "p",
            text: "**Short answer.** Amoeba lists only running VMs with at least one data disk, from the Azure subscriptions Zoorik can read. The line under the list gives the reason for any VM it can’t onboard. On AWS, it works on running EC2 instances that Systems Manager manages. Used space and savings appear once the VM’s agent reports.",
          },
          { kind: "h3", text: "Onboarding list" },
          {
            kind: "p",
            text: "The line under “Onboard VMs” gives the reason, such as a stopped VM or one with only an OS disk. Amoeba works only on data disks, never the OS disk, and their data must sit on mounted filesystems.",
          },
          {
            kind: "p",
            text: "Fix the reason, for example start the VM, then open “Onboard VMs” again. On Azure, the list comes from Azure Resource Graph and can be a little behind. If you just created, started or changed the VM, try again a little later.",
          },
          { kind: "h3", text: "Azure connection" },
          {
            kind: "table",
            head: ["State", "What it means"],
            rows: [
              [
                "Verifying",
                "Zoorik can’t read a subscription yet. The console says why: Zoorik’s app isn’t in your directory, the role isn’t assigned, or the directory wasn’t found.",
              ],
              ["Connected", "Zoorik reads your subscriptions through the role."],
              [
                "Access lost",
                "Zoorik lost read access to a subscription. Figures from Azure keep their last value, with its date, and onboarding waits.",
              ],
            ],
            widths: ["24%", "76%"],
          },
          {
            kind: "ul",
            items: [
              "**Verifying:** run the connect script the console shows in Azure Cloud Shell, with your own Azure sign-in, then click “Verify”. The script adds Zoorik’s app to your directory, creates the role “Zoorik Storage Operator” and assigns it on each subscription you name. You need permission for all three.",
              "**Directory not found:** check the directory (tenant) ID you entered in “Connect Azure”.",
              "**Access lost:** check the role is still assigned to Zoorik’s app on that subscription. If it isn’t, run the connect script again. Zoorik checks access again regularly.",
            ],
          },
          { kind: "h3", text: "Subscription not included" },
          {
            kind: "p",
            text: "The script assigns the role only on the subscriptions you name, and Zoorik acts in your Azure only through that role. Run the script for the VM’s subscription too, then click “Verify” again to pick it up.",
          },
          { kind: "h3", text: "EC2 instances" },
          {
            kind: "p",
            text: "On AWS, Amoeba works on running EC2 instances managed by AWS Systems Manager, with the SSM agent connected. Each must be a Nitro type that exposes EBS as NVMe, with at least one EBS data volume.",
          },
          {
            kind: "p",
            text: "Connect the instance to Systems Manager, and check its type and volumes. If the account isn’t connected, enter its AWS account ID, then run the script in AWS CloudShell that creates the IAM role `ZoorikStorageOperator`.",
          },
          { kind: "h3", text: "Waiting for the first report" },
          {
            kind: "p",
            text: "Amoeba installs its agent on each VM you onboard, through Azure Run Command or AWS Systems Manager. On Overview, the VM’s agent reads “Installing”, then “Connected” once its first report arrives. Until then, used space and savings read “Available once the agent reports”.",
          },
          {
            kind: "p",
            text: "Each VM must reach Zoorik, for the agent’s reports and commands, and the sites the agent downloads from.",
          },
          { kind: "h3", text: "Failed install or stopped agent" },
          {
            kind: "p",
            text: "The console says why an install failed: the script failed, Azure refused the run, or the install stalled. It also says when Zoorik can’t reach the subscription, or the first report didn’t arrive in time. Amoeba tries again for as long as the VM stays onboarded.",
          },
          {
            kind: "p",
            text: "An agent that stops reporting reads “Disconnected”. Amoeba reinstalls it, but never during a move step or a pool operation. Until it reconnects, the pool stays mounted but can’t expand or shrink.",
          },
          {
            kind: "p",
            text: "“Needs you” on Overview lists agents to reinstall. To reinstall now, click “Reinstall” in Settings → Agent while the VM is running. It starts straight away, or when the current move step ends.",
          },
        ],
      },
      {
        title: "Disks not rightsized",
        id: "amoeba-has-not-rightsized-my-disks-yet",
        blocks: [
          {
            kind: "p",
            text: "**Short answer.** Amoeba first moves a VM’s data onto one btrfs pool sized to your data, then grows and shrinks the pool with it. A move can wait on the agent, free disk slots, a pause or a Linux requirement. A shrink waits until your data goes down and stays down, or for you in “Manual”.",
          },
          { kind: "h3", text: "Agent not reporting" },
          {
            kind: "p",
            text: "The move starts by itself after the agent’s first report, and “Ready for a pool” means it has reported. While the agent isn’t reporting, the pool can’t expand or shrink. If it hasn’t reported, or reads “Disconnected”, see [VM not showing](#amoeba-is-not-showing-my-vm).",
          },
          { kind: "h3", text: "Declined VM" },
          {
            kind: "p",
            text: "During the move, the pool’s disks attach beside the source disks, so the VM needs a few free disk slots. A VM Amoeba declines, for example one with too few slots, shows why and stays on its own disks. The Disks page shows how many data-disk slots are in use.",
          },
          {
            kind: "p",
            text: "Free some disk slots for the pool. Amoeba doesn’t move a VM that uses Azure Disk Encryption as it is. For one of those, email us.",
          },
          { kind: "h3", text: "Paused move" },
          {
            kind: "p",
            text: "The move pauses when a step can’t go on safely. For example, the VM can’t take a pool, a copy fails, or Amoeba can’t tell whether the switch worked. A disk error found after the switch also pauses it. Pool → Migration shows where it paused and why.",
          },
          {
            kind: "p",
            text: "Fix the reason shown, then click “Resume” when it appears. If Amoeba couldn’t tell whether the switch worked, the move waits for you to click “Resume”.",
          },
          { kind: "h3", text: "Linux requirements" },
          { kind: "p", text: "A Linux VM needs:" },
          {
            kind: "ul",
            items: [
              "A recent kernel with btrfs, built in or as a module. Amoeba loads the module if it isn’t loaded. Without btrfs, the move pauses.",
              "rsync, btrfs-progs and psmisc. The installer doesn’t add them.",
              "Every process that keeps a data mount open to run as a systemd service. Otherwise the switch can’t finish.",
              "cgroup v2, for the agent’s disk-load readings. Without it, the copy doesn’t slow down when your apps are busy.",
            ],
          },
          {
            kind: "p",
            text: "Amoeba checks the running kernel, never the OS name. Install what’s missing and run each service that uses a data mount under systemd. Then click “Resume” if the move paused.",
          },
          { kind: "h3", text: "Shrink timing" },
          {
            kind: "p",
            text: "A shrink waits until the move is done and Amoeba has seen enough of your use. Then it runs when your data goes down and stays down. Meanwhile, the pool still grows before it fills. Nothing needs fixing: Operations logs each expand and shrink, with its outcome and reason.",
          },
          { kind: "h3", text: "Shrink setting" },
          {
            kind: "p",
            text: "“When Zoorik shrinks”, in Settings → Shrinking, is “Auto” by default: each shrink starts by itself when the pool is quiet. In “Manual”, a shrink waits on Operations as “Waiting for you”, and Overview lists it under “Needs you”. Expands are automatic either way.",
          },
          {
            kind: "p",
            text: "Click “Start shrink” on Operations, or switch the setting to “Auto” and click “Save”.",
          },
          { kind: "h3", text: "“Can’t shrink now”" },
          {
            kind: "p",
            text: "In “Manual”, a shrink that fails a check reads “Can’t shrink now” on Operations, with the reason:",
          },
          {
            kind: "table",
            head: ["Reason", "What to do"],
            rows: [
              [
                "No smaller layout would hold your data with room to grow.",
                "Nothing. Amoeba shrinks when your data goes down and stays down.",
              ],
              [
                "The pool is filling too fast to move the data safely.",
                "Nothing. Amoeba grows the pool before it fills.",
              ],
              [
                "The other disks couldn’t keep up with the VM’s disk load.",
                "Nothing. Amoeba doesn’t shrink onto disks that couldn’t serve your load.",
              ],
              [
                "Amoeba is waiting for disk-load readings from the agent.",
                "Check the agent is reporting. On Linux, it needs cgroup v2 for these readings.",
              ],
              [
                "The VM’s kernel is too old, or doesn’t support btrfs.",
                "Use a recent kernel with btrfs.",
              ],
              [
                "The pool reports disk errors.",
                "Email us. Amoeba never shrinks a pool that reports disk errors.",
              ],
              [
                "The VM size isn’t in Azure’s size list for its region yet.",
                "Email us if it stays.",
              ],
            ],
            widths: ["50%", "50%"],
          },
        ],
      },
      {
        title: "Still stuck?",
        blocks: [
          {
            kind: "p",
            text: "The [Amoeba product guide](/amoeba-guide) and the [Amoeba FAQ](/amoeba-faq) have the full detail.",
          },
          {
            kind: "p",
            text: "Email founders@zoorik.com, or [pick a time to talk](https://cal.com/zoorik/talk). Tell us what “Onboard VMs”, the VM’s agent, Pool → Migration and Operations show. Remove tokens, keys and other secrets first.",
          },
        ],
      },
    ],
    related: [
      { text: "Amoeba product guide: Before you start", href: "/amoeba-guide#before-you-start" },
      {
        text: "Amoeba product guide: Moving onto a pool",
        href: "/amoeba-guide#moving-a-vm-onto-its-pool",
      },
      {
        text: "Amoeba product guide: What stops a shrink",
        href: "/amoeba-guide#what-stops-a-shrink",
      },
      { text: "Amoeba product guide: Stay in control", href: "/amoeba-guide#stay-in-control" },
      {
        text: "Amoeba FAQ: What happens if the agent stops reporting?",
        href: "/amoeba-faq#what-happens-if-the-agent-stops",
      },
      {
        text: "Amoeba FAQ: Which Linux distributions does Amoeba support?",
        href: "/amoeba-faq#which-linux-distributions-does-amoeba-support",
      },
    ],
  },
};
