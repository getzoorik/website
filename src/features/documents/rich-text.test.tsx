import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { richText } from "@/features/documents/rich-text";

const html = (text: string): string => render(<p>{richText(text)}</p>).container.innerHTML;

describe("richText", () => {
  it("pairs the runs from the left, so a link between two runs is in neither", () => {
    expect(html("**One.** See [the guide](/coral-guide) and **Two.**")).toBe(
      '<p><b>One.</b> See <a href="/coral-guide">the guide</a> and <b>Two.</b></p>',
    );
  });

  it("links an address at zoorik.com, and keeps the names out of translation", () => {
    expect(html("Email founders@zoorik.com about Coral.")).toBe(
      '<p>Email <a href="mailto:founders@zoorik.com">founders@zoorik.com</a> about <span translate="no">Coral</span>.</p>',
    );
  });
});
