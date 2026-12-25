import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { amoebaStudy, caseStudiesHub } from "@/content/case-studies";

/* The nav and the footer read the pathname. */
const pathname = vi.hoisted(() => ({ current: "/value-lab" }));
vi.mock("next/navigation", () => ({ usePathname: () => pathname.current }));

import AmoebaStudyRoute, { metadata as amoebaMeta } from "@/app/(classic)/amoeba-value-lab/page";
import ValueLabRoute, { metadata as hubMeta } from "@/app/(classic)/value-lab/page";

/**
 * Value Lab: the metadata, the hub (what the studies saved so far, the two studies' cards, "Want to be next?" under
 * them, the closing row), the Amoeba study's hero, result band, numbered sections and drawings, no placeholder, and
 * where the site links the studies: in the footer's Resources column, never the header.
 */

const text = (el: Element | null): string => (el?.textContent ?? "").replace(/[\s ]+/g, " ").trim();

const hub = () => {
  pathname.current = "/value-lab";
  return render(<ValueLabRoute />).container;
};
const amoeba = () => {
  pathname.current = "/amoeba-value-lab";
  return render(<AmoebaStudyRoute />).container;
};

describe("the case studies' metadata", () => {
  it("titles, describes and canonicalises the hub", () => {
    expect(hubMeta.title).toBe("Value Lab");
    expect(hubMeta.description).toBe(
      "Coral and Amoeba case studies from our own AKS cluster and Azure lab VMs: what each reduced, with every figure at list prices.",
    );
    expect(hubMeta.alternates).toEqual({ canonical: "/value-lab" });
    expect(hubMeta).not.toHaveProperty("robots");
    expect(hubMeta.openGraph).toMatchObject({
      url: "/value-lab",
      title: "Value Lab | Zoorik",
    });
  });

  it("titles, describes and canonicalises the Amoeba study, with its own card", () => {
    expect(amoebaMeta.title).toBe("How Amoeba rightsized our btrfs pool by 25%");
    expect(amoebaMeta.description).toBe(
      "Amoeba case study: on our own Azure lab VM, a btrfs pool went from 96 GiB to 72 GiB while it stayed mounted, with 0 app errors.",
    );
    expect(amoebaMeta.alternates).toEqual({ canonical: "/amoeba-value-lab" });
    expect(amoebaMeta.openGraph).toMatchObject({
      url: "/amoeba-value-lab",
      title: "How Amoeba rightsized our btrfs pool by 25% | Zoorik",
      images: [
        {
          url: "/og/pages/value-lab-amoeba-lab-vms.png",
          alt: "Zoorik. How Amoeba rightsized our own lab VM’s btrfs pool by 25%.",
        },
      ],
    });
  });
});

describe("/value-lab", () => {
  it("opens on its name and line, and beside them what the studies saved so far", () => {
    /* Reduced motion: the figure shows at once, with no count from $0.00 (`saved-so-far.test.tsx` counts it). */
    const reduce = vi.spyOn(window, "matchMedia").mockImplementation(
      (query: string) =>
        ({
          matches: query.includes("reduce"),
          media: query,
          addEventListener: vi.fn(),
          removeEventListener: vi.fn(),
          addListener: vi.fn(),
          removeListener: vi.fn(),
        }) as unknown as MediaQueryList,
    );
    const hero = hub().querySelector("main > header.hero.doc-hero#top")!;
    reduce.mockRestore();
    const [words, total] = [...hero.querySelectorAll(".doc-hero-grid > *")];
    expect(text(words!.querySelector("h1"))).toBe("Value Lab");
    expect(text(words!.querySelector(".doc-deck"))).toBe(
      "Coral and Amoeba case studies from our own AKS cluster and Azure lab VMs, every figure at list prices.",
    );
    expect(total).toHaveClass("dl", "vl-total");
    expect(total!.querySelector(".vl-tk .vl-sig")).toHaveAttribute("aria-hidden", "true");
    /* The label, then the date pushed to the right edge by its own margin. */
    expect(text(total!.querySelector(".vl-tk"))).toBe("Saved so farAs of 12 Oct 2026");
    expect(text(total!.querySelector(".vl-tk time"))).toBe("As of 12 Oct 2026");
    expect(total!.querySelector(".vl-tk time")).toHaveAttribute("datetime", "2026-10-12");
    expect(text(total!.querySelector(".vl-tn"))).toBe("$213.89 a month");
    expect(text(total!.querySelector(".vl-tl"))).toBe(
      "About $2,567 a year, from the Coral study at Azure list prices.",
    );
  });

  it("prints the Coral card's bill before less its bill after as the total", () => {
    const [coral] = caseStudiesHub.cards;
    expect(caseStudiesHub.total.amount).toBeCloseTo(coral!.before.value - coral!.after.value, 6);
  });

  it("puts the two studies side by side on the band and Want to be next? (the design partner program) on a row under them, rising as they arrive", () => {
    const section = hub().querySelector("main > section#studies.sec.sec-band")!;
    expect(section).toHaveAttribute("aria-label", "Value Lab studies");
    const [pair, row] = [...section.querySelectorAll(".wrap > .as-grid")];
    expect(row).toHaveClass("as-grid", "vl-next");
    const [featured, newest] = [...pair!.children];
    expect(pair!.children).toHaveLength(2);
    const next = row!.firstElementChild;
    expect(row!.children).toHaveLength(1);
    expect(featured).toHaveClass("as-card", "as-mini", "vl-fc", "rise");
    expect(next).toHaveClass("as-cal", "rise");
    expect(text(featured!.querySelector(".vl-flag"))).toBe("Kubernetes");
    expect(featured!.querySelector("svg.vl-own")).toHaveAttribute("viewBox", "0 0 512 512");
    expect(featured!.querySelectorAll("svg.vl-own rect")).toHaveLength(15);
    expect(text(featured!.querySelector("h2.as-h"))).toBe("Our own AKS cluster");
    expect(text(featured!.querySelector("p"))).toBe(
      "Coral reduced its machine cost by 58% in eight days.",
    );
    const bars = featured!.querySelector(".vl-bars")!;
    expect(bars).toHaveAttribute("aria-hidden", "true");
    expect(
      [...bars.querySelectorAll(".vl-col")].map((col) => [
        text(col.querySelector("b")),
        (col.querySelector("i") as HTMLElement).style.getPropertyValue("--h"),
        text(col.querySelector("small")),
      ]),
    ).toEqual([
      ["$368.65", "1", "Before"],
      ["$154.76", "0.420", "With Coral"],
    ]);
    expect(text(bars.querySelector(".vl-per"))).toBe("a month");
    const read = featured!.querySelector("a.btn-ink")!;
    expect(read).toHaveAttribute("href", "/coral-value-lab");
    expect(text(read)).toBe("Read the Coral Value Lab study");
    expect(text(next!.querySelector("h2.as-h"))).toBe("Want to be next?");
    expect(text(next!.querySelector("p"))).toBe(
      "Design partners run Coral and Amoeba free on non-production clusters and disks. If you agree, your results become a case study.",
    );
    const go = next!.querySelector("a.cta-go")!;
    expect(go).toHaveAttribute("href", "/design-partners");
    expect(text(go)).toBe("Become a design partner");
    /* The Amoeba study beside it: its pool before and with Amoeba, on one scale. */
    expect(newest).toHaveClass("as-card", "as-mini", "vl-fc", "rise");
    expect(text(newest!.querySelector(".vl-flag"))).toBe("Block storage");
    expect(newest!.querySelector("svg.vl-own")).toHaveAttribute("viewBox", "0 0 512 512");
    expect(text(newest!.querySelector("h2.as-h"))).toBe("Our own Azure lab VM");
    expect(text(newest!.querySelector("p"))).toBe(
      "Amoeba rightsized its btrfs pool by 25% while it stayed mounted.",
    );
    expect(
      [...newest!.querySelectorAll(".vl-bars .vl-col")].map((col) => [
        col.querySelector("b")!.textContent,
        (col.querySelector("i") as HTMLElement).style.getPropertyValue("--h"),
        text(col.querySelector("small")),
      ]),
    ).toEqual([
      ["96 GiB", "1", "Before"],
      ["72 GiB", "0.750", "With Amoeba"],
    ]);
    expect(text(newest!.querySelector(".vl-per"))).toBe("btrfs pool");
    expect(newest!.querySelector("a.btn-ink")).toHaveAttribute("href", "/amoeba-value-lab");
    expect(text(newest!.querySelector("a.btn-ink"))).toBe("Read the Amoeba Value Lab study");
  });

  it("lists no client study until the first one exists, and ends on the closing row for both products", () => {
    const container = hub();
    expect([...container.querySelectorAll("main > section")].map((s) => s.id)).toEqual([
      "studies",
      "assess",
    ]);
    const row = container.querySelector("main > section#assess:last-child")!;
    expect(row.querySelector("a.btn-ink")).toHaveAttribute("href", "/assessment");
    expect(text(row.querySelector("#contact p"))).toBe(
      "Thirty minutes with the people who build Coral and Amoeba.",
    );
  });
});

describe("/amoeba-value-lab", () => {
  it("opens on the kicker, the headline with its green line and the opening, with no download", () => {
    const hero = amoeba().querySelector("main > header.hero.doc-hero.cs-hero#top")!;
    expect(text(hero.querySelector(".cs-kick"))).toBe(
      "Value Lab · Amoeba on Azure VMs · October 2026",
    );
    const h1 = hero.querySelector("h1")!;
    expect(text(h1)).toBe("How Amoeba rightsized our own lab VM’s btrfs pool by 25%");
    expect(text(h1.querySelector(".cs-g"))).toBe("btrfs pool by 25%");
    expect(h1.querySelector("[translate='no']")).toHaveTextContent("Amoeba");
    expect(hero.querySelector(".doc-deck b")!.textContent).toBe("96 GiB to 72 GiB");
    expect(hero.querySelector(".doc-hero-grid, .dl, a[download]")).toBeNull();
  });

  it("puts the result first: the date and publisher, the four figures in one line, what Amoeba is", () => {
    const band = amoeba().querySelector("main > section.cs-band")!;
    expect(band).toHaveAttribute("aria-label", "The result");
    expect(text(band.querySelector("p.doc-updated"))).toBe("19 October 2026 · Published by Zoorik");
    expect(
      [...band.querySelectorAll(".cs-stats > p.cs-stat")].map((stat) => [
        text(stat.querySelector(".cs-v")),
        text(stat.querySelector(".cs-k")),
        stat.querySelector(".cs-v")!.classList.contains("is-good"),
      ]),
    ).toEqual([
      ["−25%", "pool size on Lab VM A", true],
      ["96 → 72 GiB", "holding the same 60.07 GiB of data", false],
      ["0", "lost mounts or test app errors", true],
      ["8 min 14 s", "from our click to the smaller pool", false],
    ]);
    expect(text(band.querySelector(".doc-call p"))).toMatch(
      /^Amoeba is Zoorik’s block storage optimization for Windows and Linux VMs on Azure and AWS\./,
    );
  });

  it("numbers its six sections, each name beside its text, the product's name kept out of translation", () => {
    const container = amoeba();
    const sections = [...container.querySelectorAll("article.ar-frame > section.fq-sec")];
    expect(sections.map((section) => [section.id, text(section.querySelector("h2"))])).toEqual([
      ["the-starting-point", "1Starting point"],
      ["connecting-amoeba", "2Connecting Amoeba"],
      ["what-amoeba-did", "3What Amoeba did"],
      ["how-the-apps-and-data-came-through", "4Effect on the apps and data"],
      ["how-they-stayed-safe", "5Safeguards"],
      ["the-result", "6Result"],
    ]);
    expect(container.querySelector("#connecting-amoeba h2 [translate='no']")).toHaveTextContent(
      "Amoeba",
    );
    /* A chip is plain text. */
    expect(
      [...container.querySelectorAll("nav.fq-chips a")].map((a) => [
        a.getAttribute("href"),
        a.innerHTML,
      ])[1],
    ).toEqual(["#connecting-amoeba", "Connecting Amoeba"]);
  });

  it("draws the VMs and their disks as cards, one square per 8 GiB, a run per disk", () => {
    const start = amoeba().querySelector("#the-starting-point")!;
    const row = start.querySelector(".cs-mrow.is-2")!;
    expect(row).toHaveAttribute("role", "img");
    expect(row.getAttribute("aria-label")).toBe(amoebaStudy.start.label);
    const cards = [...row.querySelectorAll(":scope > .cs-mc")];
    expect(cards.map((card) => card.className)).toEqual(["cs-mc is-keep", "cs-mc is-old"]);
    expect(
      cards.map((card) =>
        [...card.querySelectorAll(".cs-cores.is-disks > span")].map((run) => run.children.length),
      ),
    ).toEqual([
      [8, 4],
      [4, 4],
    ]);
    expect(cards.map((card) => text(card.querySelector(".cs-mp")))).toEqual(["96 GiB", "64 GiB"]);
    expect([...start.querySelectorAll(".cs-sum > *")].map(text)).toEqual([
      "On 19 October 2026, as each VM’s step began",
      "2 lab VMs on Azure · 1 on a btrfs pool, 1 new",
    ]);
  });

  it("tells what Amoeba did in two dated steps: the move onto a pool, then a shrink on our click", () => {
    const did = amoeba().querySelector("#what-amoeba-did")!;
    expect([...did.querySelectorAll(".cs-chap > h3")].map((h3) => [h3.id, text(h3)])).toEqual([
      ["move-onto-a-pool", "Move onto a pool"],
      ["shrink-on-a-click", "Shrink on our click"],
    ]);
    expect([...did.querySelectorAll(".cs-pill")].map(text)).toEqual([
      "2 folders moved · 0 failed writes at the switch",
      "−24 GiB of disk",
    ]);
    const swap = did.querySelector(".cs-swap")!;
    expect(swap).toHaveAttribute("role", "img");
    const [before, after] = [...swap.querySelectorAll(".cs-mc")];
    expect(before!.querySelector(".cs-mp")).toBeNull();
    expect(after!.querySelector(".cs-cores, .cs-mp")).toBeNull();
    expect(text(after!.querySelector(".cs-mnote"))).toBe(
      "Source disks: a safety snapshot each, then deleted",
    );
    const shrink = did.querySelector(".cs-stage:last-child .cs-mrow")!;
    expect([...shrink.querySelectorAll(".cs-badge")].map(text)).toEqual([
      "Stays",
      "Removed",
      "Added",
    ]);
    expect(
      [...shrink.querySelectorAll(".cs-mc")].map((card) => card.querySelectorAll("i").length),
    ).toEqual([8, 4, 1]);
  });

  it("charts what the test app felt, longest at 78%, the slowest write at each row's end, then what we checked", () => {
    const through = amoeba().querySelector("#how-the-apps-and-data-came-through")!;
    const bars = through.querySelector(".cs-hb.is-ms")!;
    expect(bars.getAttribute("aria-label")).toBe(amoebaStudy.through.felt.alt);
    expect(
      [...bars.querySelectorAll<HTMLElement>(".cs-hr")].map((row) => [
        row.querySelector<HTMLElement>("i")!.style.width,
        text(row.querySelector("b")),
        text(row.querySelector("small")),
      ]),
    ).toEqual([
      ["50.1%", "18 ms", "slowest 198 ms"],
      ["72.4%", "26 ms", "slowest 270 ms"],
      ["78%", "28 ms", "slowest 2,420 ms"],
      ["55.7%", "20 ms", "slowest 68 ms"],
    ]);
    const table = through.querySelector("table.cs-tb.is-wrap.is-left")!;
    expect(
      [...table.querySelectorAll<HTMLTableRowElement>("tbody tr")].map((tr) =>
        [...tr.cells].map((cell) => [text(cell), cell.className]),
      ),
    ).toEqual([
      [
        ["Test app", ""],
        ["0 errors", "cs-g"],
        ["No write failed", "cs-g"],
      ],
      [
        ["Folders mounted", ""],
        ["5,677 of 5,677 checks before the shrink, and 118 of 118 during it", "cs-g"],
        ["Every check", "cs-g"],
      ],
      [
        ["Checksums matched", ""],
        ["not checked", "is-muted"],
        ["Every test file, before and after the switch", "cs-g"],
      ],
    ]);
  });

  it("opens The result on the pool's steps, one scale, then the table and the share removed", () => {
    const result = amoeba().querySelector("#the-result")!;
    const steps = result.querySelector(".cs-wf.is-3")!;
    const pct = (value: string) => Number.parseFloat(value);
    expect(
      [...steps.querySelectorAll<HTMLElement>(".cs-bar")].map((bar) => [
        bar.className,
        pct(bar.style.bottom),
        pct(bar.style.height),
        text(bar),
      ]),
    ).toEqual([
      ["cs-bar is-start", 0, 100, "96 GiB"],
      ["cs-bar is-drop", 75, 25, "−24 GiB"],
      ["cs-bar is-end", 0, 75, "72 GiB"],
    ]);
    const table = result.querySelector(".cs-two table.cs-tb.is-fit")!;
    expect([...table.querySelectorAll("thead th")].map(text)).toEqual([
      "Lab VM",
      "Before",
      "After",
      "Difference",
      "Each month",
    ]);
    expect(
      [...table.querySelectorAll<HTMLTableRowElement>("tbody tr")].map((tr) =>
        [...tr.cells].map(text),
      ),
    ).toEqual([["Lab VM A, Manual", "96 GiB", "72 GiB", "24 GiB less", "$3.60 less"]]);
    expect(text(result.querySelector(".cs-two .cs-cap"))).toBe(
      "Each month: Amoeba’s own figure, at Azure list prices.",
    );
    const donut = result.querySelector("svg.cs-donut")!;
    expect(donut).toHaveAttribute("aria-label", "25% less");
    expect(donut.querySelectorAll("circle")[1]).toHaveAttribute("stroke-dasharray", "87.96 351.86");
  });

  it("ends on the fine print, offers no PDF, and closes on the closing row for Amoeba", () => {
    const container = amoeba();
    expect(container.querySelector("a[download], a.cs-dl")).toBeNull();
    const foot = container.querySelector("article.ar-frame > .fq-upd.ar-foot:last-child")!;
    expect(text(foot)).toMatch(/^Zoorik’s own lab VMs on Azure, on 19 October 2026\./);
    expect(text(foot)).toMatch(/Results depend on each VM’s data\.$/);
    const row = container.querySelector("section#assess")!;
    expect(row.querySelector("a.btn-ink")).toHaveAttribute("href", "/assessment");
    expect(text(row.querySelector("#contact p"))).toBe(
      "Thirty minutes with the people who build Amoeba.",
    );
  });
});

describe("both pages", () => {
  it.each([
    ["the hub", hub],
    ["the Amoeba study", amoeba],
  ])(
    "%s ships no placeholder; the footer's Resources column links each study after Research papers, never the header",
    (_, page) => {
      const container = page();
      expect(container.innerHTML).not.toMatch(/\[OWNER|ph-chip|To come/);
      /* Outside the page itself, only the footer leads to the studies, and nothing to the hub. */
      const outside = [
        ...container.querySelectorAll(
          "a[href='/value-lab'], a[href='/coral-value-lab'], a[href='/amoeba-value-lab']",
        ),
      ].filter((a) => !a.closest("main"));
      expect(outside.map((a) => [text(a), a.getAttribute("href")])).toEqual([
        ["Coral Value Lab", "/coral-value-lab"],
        ["Amoeba Value Lab", "/amoeba-value-lab"],
      ]);
      for (const link of outside) expect(link.closest("footer")).not.toBeNull();
      expect(text(outside[0]!.previousElementSibling)).toBe("Research papers");
      expect(outside[0]!.nextElementSibling).toBe(outside[1]);
      expect(container.querySelector(".nav [aria-current], .nav .is-cur")).toBeNull();
    },
  );
});
