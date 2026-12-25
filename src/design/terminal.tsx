import type { JSX } from "react";

/** The two commands of the start, in a terminal. The home page types them (`scripts/home.js`); here they are finished. */
export function Terminal(): JSX.Element {
  return (
    <div
      className="win tm"
      role="img"
      aria-label="A terminal. zoorikctl is installed, then it connects the cluster: the token is verified, the cluster is identified, seven nodes are found, the agent runs, and the cluster is ready in the Zoorik console."
    >
      <p className="tm-cmd">
        <span>curl -fsSL https://get.zoorik.com/macos | sh</span>
      </p>
      <p className="tm-cmd tm-two">
        <span>{"zoorikctl cluster connect \\"}</span>
        <span>{'--connect-token="zoorik_v1_…"'}</span>
      </p>
      <ul>
        <li>Connect token verified</li>
        <li>Cluster identified: Azure, centralindia</li>
        <li>7 node(s) found</li>
        <li>Agent is running</li>
        <li>Cluster is ready in the Zoorik console</li>
      </ul>
    </div>
  );
}
