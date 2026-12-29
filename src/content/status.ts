import { contactEmail } from "@/config/site";

/**
 * `/status`: every string it prints: the overall line, then the product's console and features with their state.
 *
 * A static page: every word is fixed at build and nothing here is measured, so it prints no uptime, response time or
 * incident count. Whoever changes a state moves `statusUpdated` in the same PR; never the build's date.
 */
export const statusUpdated = "Updated 30 December 2026";

export const statusPage = {
  meta: {
    title: "Status",
    description:
      "Zoorik status: whether Zoorik is working, with the console and every feature listed.",
  },
  hero: {
    title: "Zoorik status",
    deck: "Whether Zoorik is working, feature by feature.",
  },
  overall: "All systems operational",
  state: "Operational",
  products: [
    {
      id: "coral",
      name: "Zoorik",
      kind: "Kubernetes optimization",
      rows: [
        "Console",
        "Cost monitoring",
        "Recommendations",
        "Workload optimization",
        "Node optimization",
        "Rebalancing",
        "Live migration",
      ],
    },
  ],
  help: `Something not working? Email ${contactEmail}.`,
} as const;
