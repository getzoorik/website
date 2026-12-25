import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { howItWorksSteps } from "@/content/how-it-works";

import { StepCard } from "./how-it-works-section";

/** The marks are drawn to the figures beside them, so what is guarded is a mark that draws other proportions. */
describe("StepCard", () => {
  it("draws Amoeba's marks to Amoeba's figures", () => {
    const { container } = render(
      <div>
        {howItWorksSteps.map((step, index) => (
          <StepCard step={step} order={index} key={step.ordinal} />
        ))}
      </div>,
    );

    /* Four disks; and the split and the kept share of the cost, handed to the rule and the donut. */
    expect(container.querySelectorAll(".hw-bank.b4 .hw-col")).toHaveLength(4);
    expect(container.querySelector<HTMLElement>(".hw-bar")!.style.gridTemplateColumns).toBe(
      "48.83fr 10.16fr 41.02fr",
    );
    expect(
      container.querySelector<HTMLElement>(".hw-donut")!.style.getPropertyValue("--keep"),
    ).toBe("33.12%");
  });
});
