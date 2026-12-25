// @vitest-environment node
import { describe, expect, it, vi } from "vitest";

vi.mock("next/font/google", () => ({
  Inter: () => ({ variable: "font-inter", className: "font-inter" }),
  IBM_Plex_Mono: () => ({ variable: "font-plex-mono", className: "font-plex-mono" }),
  Barlow: () => ({ variable: "font-barlow", className: "font-barlow" }),
}));

const { metadata: layout } = await import("./layout");
const { viewport: designViewport } = await import("./(design)/layout");
const { viewport: classicViewport } = await import("./(classic)/layout");
const { metadata: home } = await import("./(design)/(home)/page");
const { metadata: login } = await import("./(design)/login/page");
const { metadata: signup } = await import("./(design)/signup/page");
const { metadata: amoeba } = await import("./(classic)/amoeba/page");
const { metadata: amoebaFaq } = await import("./(classic)/amoeba-faq/page");

/* The pages of the design are checked against their list in src/design/pages.test.tsx. */
describe("page metadata", () => {
  it("resolves every relative URL against the canonical origin", () => {
    expect(String(layout.metadataBase)).toBe("https://zoorik.com/");
  });

  it("titles every page through one template, and the home page with the whole title", () => {
    const title = "Zoorik | Unified Kubernetes Infrastructure Optimization";
    expect(layout.title).toEqual({ default: title, template: "%s | Zoorik" });
    expect(home.title).toEqual({ absolute: title });
    expect(login.title).toBe("Sign in");
    expect(signup.title).toBe("Sign up for free");
    expect(amoeba.title).toBe("Amoeba: Block storage optimization");
  });

  it("keeps each full title within the 60 characters a search result shows", () => {
    /* "<title> | Zoorik", at most 60. */
    const { default: whole, template } = layout.title as { default: string; template: string };
    expect(template.replace("%s", String(amoeba.title)).length).toBeLessThanOrEqual(60);
    expect(whole).toHaveLength(55);
  });

  it("describes the home page and Amoeba's in their own words", () => {
    expect(home.description).toBe(
      "Zoorik continuously secures and optimizes Kubernetes infrastructure on AKS and EKS, reducing costs and security risks autonomously without downtime.",
    );
    expect(amoeba.description).toBe(
      "Amoeba rightsizes Azure managed disks and Amazon EBS volumes on Windows and Linux VMs to your data, autonomously and without any downtime.",
    );
  });

  it("puts a canonical on the indexed pages only, never in the layout", () => {
    expect(layout).not.toHaveProperty("alternates");
    /* the home page draws its canonical itself, with the slash (src/design/pages.test.tsx) */
    expect(home).not.toHaveProperty("alternates");
    expect(amoeba.alternates).toEqual({ canonical: "/amoeba" });
    expect(amoeba).not.toHaveProperty("robots");
    for (const page of [login, signup]) {
      expect(page).not.toHaveProperty("alternates");
      expect(page.robots).toEqual({ index: false, follow: true });
    }
  });

  it("lets every indexed page show a large image preview and an uncapped snippet (the layout's robots)", () => {
    expect(layout.robots).toEqual({
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    });
  });

  it("paints the browser's chrome in the ground each design opens on", () => {
    expect(designViewport.themeColor).toBe("#FFFFFF");
    expect(classicViewport.themeColor).toBe("#070F52");
  });

  it("titles, describes and canonicalises the Amoeba FAQ as its mock does", () => {
    const description =
      "How Amoeba keeps your data safe, grows and shrinks block storage without any downtime, and what it needs and costs on Azure and AWS.";
    expect(amoebaFaq.title).toBe("Amoeba FAQ");
    expect(amoebaFaq.description).toBe(description);
    expect(amoebaFaq.alternates).toEqual({ canonical: "/amoeba-faq" });
    expect(amoebaFaq.openGraph).toMatchObject({
      url: "/amoeba-faq",
      title: "Amoeba FAQ | Zoorik",
      description,
    });
  });
});
