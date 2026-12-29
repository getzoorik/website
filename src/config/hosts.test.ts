// @vitest-environment node
import {
  getRedirectUrl,
  unstable_getResponseFromNextConfig,
} from "next/experimental/testing/server";
import { describe, expect, it } from "vitest";

import { generateStaticParams } from "@/app/(classic)/learn/[slug]/page";
import { routes } from "@/config/site";
import { alternativesPages, versusPages, versusRoute } from "@/content/learn-compare";

import nextConfig from "../../next.config";

const respond = (url: string) => unstable_getResponseFromNextConfig({ url, nextConfig });

describe("the alias hosts, www.zoorik.com included", () => {
  it("308 to the apex with the path and query kept", async () => {
    for (const host of [
      "www.zoorik.com",
      "zoorik.in",
      "www.zoorik.net",
      "zoorick.com",
      "www.zoorick.com",
    ]) {
      const root = await respond(`https://${host}/`);
      expect(root.status, host).toBe(308);
      expect(getRedirectUrl(root)).toBe("https://zoorik.com/");
      const deep = await respond(`https://${host}/assessment?p=coral`);
      expect(deep.status, host).toBe(308);
      expect(getRedirectUrl(deep)).toBe("https://zoorik.com/assessment?p=coral");
    }
  });

  it("leaves the apex alone", async () => {
    expect((await respond("https://zoorik.com/assessment")).status).toBe(200);
  });

  it("only ever uses the two rule shapes OpenNext substitutes correctly", async () => {
    /* The host rules: the ones with a `has`. The /resources moves below are
       literal; the /compare move substitutes one never-empty `:slug` (OpenNext
       compiles the destination whenever the match holds a parameter, and only an
       empty match, as `:path*` at the root, comes out literally). */
    const rules = ((await nextConfig.redirects?.()) ?? []).filter((rule) => rule.has);
    expect(rules.length).toBeGreaterThan(0);
    for (const rule of rules) expect(["/", "/:path+"]).toContain(rule.source);
  });
});

describe("the Docs hub's old address", () => {
  it("308s /resources to /docs, the hub's address since the relaunch", async () => {
    const hub = await respond("https://zoorik.com/resources");
    expect(hub.status).toBe(308);
    expect(getRedirectUrl(hub)).toBe("https://zoorik.com/docs");
  });

  it("308s each PDF that moved straight to its file's name now, file for file", async () => {
    for (const [file, now] of [
      ["coral-product-guide.pdf", "zoorik-product-guide.pdf"],
      ["coral-faq.pdf", "zoorik-faq.pdf"],
    ]) {
      const pdf = await respond(`https://zoorik.com/resources/${file}`);
      expect(pdf.status, file).toBe(308);
      expect(getRedirectUrl(pdf)).toBe(`https://zoorik.com/docs/${now}`);
    }
  });

  it("308s the old Zoorik one-pager's addresses to Zoorik's one-pager in one step", async () => {
    for (const [from, to] of [
      ["/resources/coral-one-pager.pdf", "/docs/zoorik-one-pager.pdf"],
      ["/docs/coral-one-pager.pdf", "/docs/zoorik-one-pager.pdf"],
    ]) {
      const old = await respond(`https://zoorik.com${from}`);
      expect(old.status, from).toBe(308);
      expect(getRedirectUrl(old), from).toBe(`https://zoorik.com${to}`);
    }
    expect((await respond("https://zoorik.com/docs/zoorik-one-pager.pdf")).status).toBe(200);
  });

  it("moves nothing else under /resources: an address that never moved is not sent to /docs", async () => {
    expect((await respond("https://zoorik.com/resources/any-other.pdf")).status).toBe(200);
  });

  it("names its paths literally, with no parameter for OpenNext to substitute", async () => {
    const rules = ((await nextConfig.redirects?.()) ?? []).filter(
      (rule) => !rule.has && rule.source.startsWith("/resources"),
    );
    expect(rules.length).toBeGreaterThan(0);
    for (const rule of rules) {
      expect(rule.source, rule.source).not.toMatch(/[:*(]/);
      expect(rule.destination, rule.source).toMatch(/^\/docs(\/[a-z-]+\.pdf)?$/);
      expect(rule.permanent, rule.source).toBe(true);
    }
  });

  it("reaches an alias host's old address through the apex", async () => {
    const alias = await respond("https://www.zoorik.com/resources");
    expect(alias.status).toBe(308);
    expect(getRedirectUrl(alias)).toBe("https://zoorik.com/resources");
  });
});

/** Each old address, and the page it now 301s to. */
async function expectMoved(moves: readonly (readonly [string, string])[]) {
  for (const [from, to] of moves) {
    const old = await respond(`https://zoorik.com${from}`);
    expect(old.status, from).toBe(301);
    expect(getRedirectUrl(old), from).toBe(`https://zoorik.com${to}`);
    expect((await respond(`https://zoorik.com${to}`)).status, to).toBe(200);
  }
}

describe("the case studies' old addresses", () => {
  it("301s /case-studies to Value Lab, which stays where it is, and each study's old address straight to its own at the root", async () => {
    await expectMoved([
      ["/case-studies", "/value-lab"],
      ["/case-studies/coral-dev-cluster", "/coral-value-lab"],
      ["/value-lab/coral-dev-cluster", "/coral-value-lab"],
    ]);
  });

  it("moves no other address under /case-studies or /value-lab", async () => {
    expect((await respond("https://zoorik.com/case-studies/no-such-study")).status).toBe(200);
    expect((await respond("https://zoorik.com/value-lab/no-such-study")).status).toBe(200);
  });
});

describe("the troubleshooting pages' old addresses under /docs", () => {
  it("301s each of the two old pages to the troubleshooting page", async () => {
    await expectMoved([
      ["/docs/coral-not-connecting-to-cluster", "/troubleshooting"],
      ["/docs/coral-not-removing-nodes", "/troubleshooting"],
    ]);
  });
});

describe("the guide's and FAQ's old addresses under the product", () => {
  it("301s the guide and the FAQ straight to their own addresses at the root", async () => {
    await expectMoved([
      ["/coral/guide", "/guide"],
      ["/coral/faq", "/faq"],
    ]);
  });
});

describe("the pages whose address named the product", () => {
  const moves = [
    ["/coral", routes.coral],
    ["/coral-guide", routes.coralGuide],
    ["/coral-faq", routes.coralFaq],
    ["/coral-troubleshooting", routes.coralTroubleshooting],
    ["/coral-works-with-cluster-autoscaler", routes.coralWorksWithClusterAutoscaler],
    ["/coral-works-with-karpenter", routes.coralWorksWithKarpenter],
    ["/coral-works-with-aks-node-auto-provisioning", routes.coralWorksWithNodeAutoProvisioning],
    ["/coral-works-with-keda", routes.coralWorksWithKeda],
    ["/coral-works-with-helm", routes.coralWorksWithHelm],
    ["/coral-works-with-terraform", routes.coralWorksWithTerraform],
    ["/docs/install-coral-with-helm", routes.docsInstallHelm],
    ["/docs/install-coral-with-terraform", routes.docsInstallTerraform],
  ] as const;

  it("serves each page at an address without the product's old name", () => {
    for (const [, to] of moves) expect(to, to).not.toMatch(/coral/);
  });

  it("301s each old address to its new one in a single hop", async () => {
    await expectMoved(moves);
    const rules = (await nextConfig.redirects?.()) ?? [];
    for (const [from, to] of moves) {
      expect(
        rules.filter((rule) => rule.source === from),
        from,
      ).toEqual([{ source: from, destination: to, statusCode: 301 }]);
    }
  });

  it("301s each PDF whose file name named the product to its new name in a single hop", async () => {
    await expectMoved([
      ["/docs/coral-product-guide.pdf", "/docs/zoorik-product-guide.pdf"],
      ["/docs/coral-faq.pdf", "/docs/zoorik-faq.pdf"],
      ["/docs/coral-case-study-dev-cluster.pdf", "/docs/zoorik-case-study-dev-cluster.pdf"],
    ]);
  });

  it("301s each share card whose file name named the product to its new name in a single hop", async () => {
    await expectMoved([
      ["/og/pages/coral-vs-azure-advisor.png", "/og/pages/zoorik-vs-azure-advisor.png"],
      [
        "/og/pages/coral-vs-aws-compute-optimizer.png",
        "/og/pages/zoorik-vs-aws-compute-optimizer.png",
      ],
      ["/og/pages/docs-install-coral-with-helm.png", "/og/pages/docs-install-with-helm.png"],
      [
        "/og/pages/docs-install-coral-with-terraform.png",
        "/og/pages/docs-install-with-terraform.png",
      ],
    ]);
  });
});

describe("the research papers' first address", () => {
  it("301s /research-cloud-cost-optimization to /cloud-cost-optimization-research-papers", async () => {
    await expectMoved([
      ["/research-cloud-cost-optimization", "/cloud-cost-optimization-research-papers"],
    ]);
  });
});

describe("the six pages that moved to the address of their search", () => {
  const moves = [
    ["/learn/how-to-reduce-cloud-costs", routes.cloudCostOptimization],
    ["/learn/reduce-kubernetes-cost", routes.kubernetesCostOptimization],
    ["/disk-cost-calculator", routes.ebsAndAzureDiskPricing],
    ["/node-cost-calculator", routes.eksAndAksPricingCalculator],
    ["/coral-for-aks", routes.aksCostOptimization],
    ["/coral-for-eks", routes.eksCostOptimization],
  ] as const;

  it("301s each old address to its new one in a single hop", async () => {
    await expectMoved(moves);
    for (const [from, to] of moves) {
      const rules = ((await nextConfig.redirects?.()) ?? []).filter((rule) => rule.source === from);
      expect(rules, from).toEqual([{ source: from, destination: to, statusCode: 301 }]);
    }
  });

  it("answers the two articles' old /learn addresses before the /learn/[slug] route, which no longer lists them", async () => {
    const listed = generateStaticParams().map(({ slug }) => slug);
    for (const slug of ["how-to-reduce-cloud-costs", "reduce-kubernetes-cost"]) {
      expect(listed, slug).not.toContain(slug);
      expect((await respond(`https://zoorik.com/learn/${slug}`)).status, slug).toBe(301);
    }
  });
});

describe("the two Learn articles that moved to the address of their search", () => {
  const moves = [
    ["/learn/hpa-vs-vpa-vs-cluster-autoscaler", "/learn/kubernetes-autoscaling"],
    ["/learn/azure-disk-cost-optimization", "/learn/azure-disk-reservations"],
  ] as const;

  it("301s each old address to its new one in a single hop", async () => {
    await expectMoved(moves);
    const rules = (await nextConfig.redirects?.()) ?? [];
    for (const [from, to] of moves) {
      expect(
        rules.filter((rule) => rule.source === from),
        from,
      ).toEqual([{ source: from, destination: to, statusCode: 301 }]);
      expect(
        rules.filter((rule) => rule.destination === from),
        from,
      ).toEqual([]);
    }
  });

  it("serves each article at its new address only, from the file its slug names", () => {
    const listed = generateStaticParams().map(({ slug }) => slug);
    for (const [from, to] of moves) {
      expect(listed, from).not.toContain(from.slice("/learn/".length));
      expect(listed, to).toContain(to.slice("/learn/".length));
    }
  });
});

describe("every moved page", () => {
  it("is reached in one hop: no redirect lands on another redirect", async () => {
    /* The literal moves. A rule with a parameter is checked by its own describe below, and the host rules by the
       alias hosts' describe at the top. */
    const rules = ((await nextConfig.redirects?.()) ?? []).filter(
      (rule) => !rule.has && !/[:*(]/.test(rule.destination),
    );
    expect(rules.length).toBeGreaterThan(0);
    for (const rule of rules) {
      const landing = await respond(`https://zoorik.com${rule.destination}`);
      expect(landing.status, `${rule.source} → ${rule.destination}`).toBe(200);
    }
  });
});

/**
 * The comparison pages' slugs before 30 Dec 2026, when each opened on the product's old name, and the page each one is
 * now: read from the pages' data, so no test spells a competitor's name.
 */
const OLD_COMPARISON_SLUGS = [
  ...alternativesPages.map((page) => page.route),
  ...versusPages.map(versusRoute),
].map(
  (route) =>
    [
      route
        .split("/")
        .at(-1)!
        .replace(/^zoorik-/, "coral-"),
      route,
    ] as const,
);

describe("the comparison pages' old slugs", () => {
  it("are the four live comparison pages, each slug now opening on Zoorik", () => {
    expect(OLD_COMPARISON_SLUGS).toHaveLength(4);
    for (const [slug, to] of OLD_COMPARISON_SLUGS) {
      expect(slug, to).toMatch(/^coral-/);
      expect(to, to).toMatch(/^\/cloud-cost-optimization-library\/zoorik-/);
    }
  });

  it("301 straight to the page's new slug from every address the page ever had", async () => {
    for (const prefix of [
      "/cloud-cost-optimization-library",
      "/cloud-cost-optimization-tools",
      "/compare",
      "/learn/compare",
    ]) {
      await expectMoved(
        OLD_COMPARISON_SLUGS.map(([slug, to]) => [`${prefix}/${slug}`, to] as const),
      );
    }
    await expectMoved([["/learn/coral-alternatives", routes.compareCoralAlternatives]]);
  });
});

describe("the comparison pages' old addresses under /compare", () => {
  it("301s /compare to Cloud cost optimization tools, and each page under it to the same page under the hub", async () => {
    const hub = await respond("https://zoorik.com/compare");
    expect(hub.status).toBe(301);
    expect(getRedirectUrl(hub)).toBe("https://zoorik.com/cloud-cost-optimization-library");
    const pages = [...versusPages.map(versusRoute), ...alternativesPages.map((page) => page.route)];
    expect(pages).toHaveLength(4);
    for (const path of pages) {
      expect(path.startsWith("/cloud-cost-optimization-library/"), path).toBe(true);
      const old = await respond(
        `https://zoorik.com${path.replace("/cloud-cost-optimization-library/", "/compare/")}`,
      );
      expect(old.status, path).toBe(301);
      expect(getRedirectUrl(old), path).toBe(`https://zoorik.com${path}`);
      const page = await respond(`https://zoorik.com${path}`);
      expect(page.status, path).not.toBe(301);
    }
  });
});

describe("the comparison pages' older addresses under /learn", () => {
  it("301 each live versus page straight to its page under the hub", async () => {
    const moved = versusPages.map(
      (page) => [`/learn/compare/${page.slug}`, versusRoute(page)] as const,
    );
    expect(moved).toHaveLength(3);
    for (const [from, to] of moved) {
      const response = await respond(`https://zoorik.com${from}`);
      expect(response.status, from).toBe(301);
      expect(getRedirectUrl(response), from).toBe(`https://zoorik.com${to}`);
    }
  });

  it("sends any other old versus address under the hub too, where an unknown slug answers 404", async () => {
    const response = await respond("https://zoorik.com/learn/compare/no-such-page");
    expect(response.status).toBe(301);
    expect(getRedirectUrl(response)).toBe(
      "https://zoorik.com/cloud-cost-optimization-library/no-such-page",
    );
  });
});

describe("the retired autoscalers article", () => {
  it("301s /learn/coral-and-native-autoscalers straight to Kubernetes autoscaling, which is no redirect itself", async () => {
    const old = await respond("https://zoorik.com/learn/coral-and-native-autoscalers");
    expect(old.status).toBe(301);
    expect(getRedirectUrl(old)).toBe("https://zoorik.com/learn/kubernetes-autoscaling");
    const article = await respond("https://zoorik.com/learn/kubernetes-autoscaling");
    expect(article.status).not.toBe(301);
  });
});

describe("Cloud cost optimization tools' old address", () => {
  it("301s /cloud-cost-optimization-tools and each page under it to the same page under /cloud-cost-optimization-library", async () => {
    const hub = await respond("https://zoorik.com/cloud-cost-optimization-tools");
    expect(hub.status).toBe(301);
    expect(getRedirectUrl(hub)).toBe("https://zoorik.com/cloud-cost-optimization-library");
    for (const path of [
      ...alternativesPages.map((page) => page.route),
      ...versusPages.map(versusRoute),
    ]) {
      const old = await respond(
        `https://zoorik.com${path.replace("/cloud-cost-optimization-library/", "/cloud-cost-optimization-tools/")}`,
      );
      expect(old.status, path).toBe(301);
      expect(getRedirectUrl(old), path).toBe(`https://zoorik.com${path}`);
    }
    const library = await respond("https://zoorik.com/cloud-cost-optimization-library");
    expect(library.status).not.toBe(301);
  });
});
