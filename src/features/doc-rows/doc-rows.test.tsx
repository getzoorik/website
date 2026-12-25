import { render } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

import { DocRelated, DocRow, DocRows, DocUpdated } from "@/features/doc-rows/doc-rows";
import { DocPlaceholder } from "@/features/documents/doc-placeholder";

/**
 * The rows in groups, the one frame the FAQ, the guide and the Learn articles share: the frames' classes, a row's
 * summary, and the sheet's place. Each page's own test covers its content.
 */

const group = (id: string, rows: React.ReactNode) => ({ id, title: id, chip: id, rows });

describe("DocRows", () => {
  it("draws the FAQ's frame: chips ahead of the column, what stays open first, then the groups", () => {
    const { container } = render(
      <DocRows
        top={<DocUpdated>Updated 9 October 2026</DocUpdated>}
        groups={[
          group(
            "one",
            <DocRow id="q" n={1} title="Q?">
              A
            </DocRow>,
          ),
        ]}
        end={<p className="fq-ask">Ask</p>}
      />,
    );
    const article = container.querySelector(".sec.doc-body > .wrap > nav.fq-chips + article")!;
    expect(article.className).toBe("doc-main fq-main");
    expect([...article.children].map((child) => child.className)).toEqual([
      "fq-upd",
      "fq-sec",
      "fq-ask",
    ]);
    const section = article.querySelector("section#one")!;
    expect(section).toHaveAttribute("aria-labelledby", "one-h");
    expect(
      section.querySelector(":scope > h2#one-h + .fq-sec-b > .fq-list > details.fq"),
    ).not.toBeNull();
  });

  it("draws an article's frame, its open block, its sections and its foot set as prose", () => {
    const { container } = render(
      <DocRows
        frame="article"
        top={<p>open</p>}
        groups={[group("one", null), group("two", null)]}
        foot={<p>foot</p>}
      />,
    );
    const article = container.querySelector("article")!;
    expect(article.className).toBe("doc-main fq-main ar-frame");
    expect(article.firstElementChild!.className).toBe("fq-upd doc-prose");
    expect(article.querySelector("section#one > div")!.className).toBe("fq-sec-b doc-prose");
    expect(article.lastElementChild!.className).toBe("fq-upd ar-foot doc-prose");
    expect(
      [...container.querySelectorAll(".fq-chips a")].map((a) => a.getAttribute("href")),
    ).toEqual(["#one", "#two"]);
  });

  it("draws the guides' frame with gd-main and a plain open block, a lede over the rows and a Related line after", () => {
    const { container } = render(
      <DocRows
        frame="guide"
        top={<p>open</p>}
        groups={[
          {
            ...group(
              "one",
              <DocRow id="r" n={1} title="Row" prose>
                body
              </DocRow>,
            ),
            lede: "Lede.",
            after: (
              <DocRelated
                links={[
                  { text: "A", href: "/a" },
                  { text: "B", href: "/b" },
                ]}
              />
            ),
          },
        ]}
      />,
    );
    expect(container.querySelector("article")!.className).toBe("doc-main fq-main gd-main");
    expect(container.querySelector("article > .fq-upd")!.className).toBe("fq-upd");
    const body = container.querySelector(".fq-sec-b")!;
    expect([...body.children].map((child) => child.className)).toEqual([
      "gd-lede",
      "fq-list",
      "doc-related",
    ]);
    expect(body.querySelector(".doc-related")!.textContent).toBe("Related: A · B");
  });
});

describe("a row", () => {
  it("is a closed details: its numeral hidden from screen readers, its h3, a chevron; then its body", () => {
    const { container } = render(
      <DocRow id="who-we-are" n={7} title="Who we are" prose>
        <p>Text</p>
      </DocRow>,
    );
    const row = container.querySelector("details#who-we-are")!;
    expect(row.className).toBe("fq gd-row");
    expect(row).not.toHaveAttribute("open");
    const summary = row.querySelector(":scope > summary")!;
    expect([...summary.children].map((child) => child.tagName.toLowerCase())).toEqual([
      "span",
      "h3",
      "svg",
    ]);
    expect(summary.querySelector(".fq-n")).toHaveAttribute("aria-hidden", "true");
    expect(summary.querySelector(".fq-n")!.textContent).toBe("07");
    expect(row.querySelector(":scope > .fq-body")!.className).toBe("fq-body doc-prose");
  });
});

describe("the pieces the rows share with the documents kit", () => {
  it("prints a placeholder's “To come: ” as its own text, kept out of search snippets", () => {
    const { container } = render(<DocPlaceholder>the console address</DocPlaceholder>);
    const ph = container.querySelector("span.ph")!;
    expect(ph).toHaveAttribute("data-nosnippet");
    expect(ph.innerHTML).toBe('<span class="ph-k">To come: </span>the console address');
  });

  it("loads its sheet after the documents' own", () => {
    const globals = readFileSync("src/app/(classic)/globals.css", "utf8");
    expect(globals.indexOf('"../../styles/doc-rows.css"')).toBeGreaterThan(
      globals.indexOf('"../../styles/documents.css"'),
    );
  });
});
