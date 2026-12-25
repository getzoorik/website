import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { MarketplaceButtons } from "./marketplace-buttons";

/**
 * The two stores as buttons: each its
 * mark and its name, opening Zoorik's own page in that store with the new-tab
 * arrow, or our page about the stores where that store has none.
 */
describe("MarketplaceButtons", () => {
  const draw = () =>
    render(<MarketplaceButtons className="foot-mb" idSuffix="t" label="Available in" />).container
      .firstElementChild!;

  it("draws one button per store, mark, name, hint and arrow, to Zoorik's page in the store, or ours where it has none", () => {
    const row = draw();
    expect(row).toHaveClass("mkt-btns", "foot-mb");
    expect(row.firstElementChild).toHaveClass("mkt-on");
    const buttons = [...row.querySelectorAll<HTMLAnchorElement>("a.mkt-b")];
    expect(buttons.map((a) => [a.textContent, a.getAttribute("href")])).toEqual([
      ["AWS Marketplace", "/marketplaces"],
      [
        "Microsoft Marketplace (opens in a new tab)",
        "https://marketplace.microsoft.com/en-us/partners/04f64eb0-8878-4f14-9578-bc5d104737e7/overview",
      ],
    ]);
    expect(buttons[0]).not.toHaveAttribute("target");
    expect(buttons[1]).toHaveAttribute("target", "_blank");
    expect(buttons[1]).toHaveAttribute("rel", "noopener noreferrer");
    /* The mock's order: the mark, the name, then for an address of the store the hidden hint and the arrow. */
    const [ours, store] = buttons.map((a) => [...a.children].map((el) => el.getAttribute("class")));
    expect(ours).toEqual([expect.stringContaining("mkt-mk"), null]);
    expect(store).toEqual([expect.stringContaining("mkt-mk"), null, "sr-only", "ext"]);
    expect(buttons[0]).not.toHaveAttribute("target");
    expect(buttons[1]).toHaveAttribute("target", "_blank");
    expect(buttons[1]).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("keeps each copy's Azure gradient ids apart", () => {
    const ids = [...draw().querySelectorAll("[id]")].map((el) => el.id);
    expect(ids).toEqual(["azA-mkt-t", "azC-mkt-t"]);
  });
});
