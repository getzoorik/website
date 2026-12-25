/**
 * The programs Zoorik is a member of, for the structured data's `memberOf`: each program's own page, and the company
 * that runs it with its Wikidata entry.
 */
interface Membership {
  readonly name: string;
  readonly url: string;
  readonly host: {
    readonly name: string;
    readonly url: string;
    readonly wikidata: string;
  };
}

export const memberships: readonly Membership[] = [
  {
    name: "NVIDIA Inception Program",
    url: "https://www.nvidia.com/en-us/startups/",
    host: {
      name: "NVIDIA",
      url: "https://www.nvidia.com/",
      wikidata: "https://www.wikidata.org/wiki/Q182477",
    },
  },
  {
    name: "Microsoft for Startups",
    url: "https://www.microsoft.com/en-us/startups/",
    host: {
      name: "Microsoft",
      url: "https://www.microsoft.com/",
      wikidata: "https://www.wikidata.org/wiki/Q2283",
    },
  },
];
