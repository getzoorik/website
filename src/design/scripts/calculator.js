import { $, $$ } from "./tools";

export function start() {
  /* the calculator: list price x 730 hours x nodes, and what Kubernetes leaves for pods. The page is drawn finished for three Standard_D4s_v5 nodes in East US; this takes over the fields */
  {
    const TYPES = {
        azure: [
          ["Standard_D2s_v5", "general", 2, 8, 0.096, 0.115, 0.101],
          ["Standard_D4s_v5", "general", 4, 16, 0.192, 0.23, 0.202],
          ["Standard_D8s_v5", "general", 8, 32, 0.384, 0.46, 0.404],
          ["Standard_D16s_v5", "general", 16, 64, 0.768, 0.92, 0.808],
          ["Standard_D4as_v5", "general", 4, 16, 0.172, 0.208, 0.111],
          ["Standard_D8as_v5", "general", 8, 32, 0.344, 0.416, 0.222],
          ["Standard_F4s_v2", "compute", 4, 8, 0.169, 0.194, 0.17],
          ["Standard_F8s_v2", "compute", 8, 16, 0.338, 0.388, 0.34],
          ["Standard_F16s_v2", "compute", 16, 32, 0.677, 0.776, 0.68],
          ["Standard_E4s_v5", "memory", 4, 32, 0.252, 0.304, 0.26],
          ["Standard_E8s_v5", "memory", 8, 64, 0.504, 0.608, 0.52],
          ["Standard_E16s_v5", "memory", 16, 128, 1.008, 1.216, 1.04],
        ],
        aws: [
          ["m6i.large", "general", 2, 8, 0.096, 0.107, 0.101, 3, 10],
          ["m6i.xlarge", "general", 4, 16, 0.192, 0.214, 0.202, 4, 15],
          ["m6i.2xlarge", "general", 8, 32, 0.384, 0.428, 0.404, 4, 15],
          ["m6i.4xlarge", "general", 16, 64, 0.768, 0.856, 0.808, 8, 30],
          ["m7i.xlarge", "general", 4, 16, 0.2016, 0.2247, 0.2121, 4, 15],
          ["m7i.2xlarge", "general", 8, 32, 0.4032, 0.4494, 0.4242, 4, 15],
          ["c6i.xlarge", "compute", 4, 8, 0.17, 0.1824, 0.17, 4, 15],
          ["c6i.2xlarge", "compute", 8, 16, 0.34, 0.3648, 0.34, 4, 15],
          ["c6i.4xlarge", "compute", 16, 32, 0.68, 0.7296, 0.68, 8, 30],
          ["r6i.large", "memory", 2, 16, 0.126, 0.141, 0.13, 3, 10],
          ["r6i.xlarge", "memory", 4, 32, 0.252, 0.282, 0.26, 4, 15],
          ["r6i.2xlarge", "memory", 8, 64, 0.504, 0.564, 0.52, 4, 15],
        ],
      },
      REGIONS = {
        azure: ["East US", "West Europe", "Central India"],
        aws: ["US East (N. Virginia)", "EU (Ireland)", "Asia Pacific (Mumbai)"],
      },
      KINDS = {
        general: "General purpose",
        compute: "Compute optimized",
        memory: "Memory optimized",
      },
      KEEPS = { 2: 100, 4: 140, 8: 180, 16: 260 },
      FIRST = { azure: "Standard_D4s_v5", aws: "m6i.xlarge" };
    const at = (n) => document.getElementById("calculator-" + n),
      region = at("region"),
      type = at("type"),
      nodes = at("nodes"),
      pods = at("pods"),
      say = at("say"),
      picks = $$(".calculator-pick button"),
      out = (n, t) => {
        $(`[data-out="${n}"]`).textContent = t;
      },
      bar = (n, u) => {
        const b = $(`[data-bar="${n}"]`);
        b.style.setProperty("--u", u);
        b.hidden = false;
      };
    const usd = (n) =>
        "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
      unit = (n) =>
        "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 4 }),
      num = (n) => n.toLocaleString("en-US", { maximumFractionDigits: 2 }),
      whole = (e) => (e.value.trim() === "" ? NaN : Number(e.value));
    let cloud = "azure",
      own = pods.value;
    const eksCpu = (v) =>
      [
        [0, 1000, 600],
        [1000, 2000, 100],
        [2000, 4000, 50],
        [4000, v * 1000, 25],
      ].reduce(
        (s, [a, b, p]) =>
          s + (v * 1000 > a ? Math.trunc(((Math.min(v * 1000, b) - a) * p) / 10000) : 0),
        0,
      );
    const draw = () => {
      const t = TYPES[cloud].find((r) => r[0] === type.value),
        [, , v, gib] = t,
        price = t[4 + Number(region.value)],
        n = whole(nodes),
        aws = cloud === "aws",
        room = aws ? t[7] * (t[8] - 1) + 2 : 0;
      if (aws) pods.value = Math.min(room, 110);
      const p = whole(pods),
        badNodes = !Number.isSafeInteger(n) || n < 1,
        badPods = !aws && (!Number.isInteger(p) || p < 10 || p > 250),
        few = !aws && !badNodes && !badPods && p * n < 30;
      const wrong = badNodes
        ? "Enter a whole number of nodes, 1 or more."
        : badPods
          ? "AKS allows 10 to 250 pods a node."
          : few
            ? "AKS needs room for at least 30 pods in a node pool. Add nodes, or allow more pods."
            : "";
      nodes.setAttribute("aria-invalid", badNodes);
      pods.setAttribute("aria-invalid", badPods || few);
      say.textContent = wrong;
      say.hidden = !wrong;
      $(".calculator-sum").hidden = $(".calculator-rest").hidden = !!wrong;
      if (wrong) return;
      const cpuKept = (aws ? eksCpu(v) : KEEPS[v]) / 1000,
        memKept = aws
          ? (11 * room + 355) / 1024
          : (Math.min(20 * p + 50, 0.25 * gib * 1000) + 100) / 1000;
      out("sum", usd(price * 730 * n));
      out(
        "for",
        `a month for ${num(n)} ${n === 1 ? "node" : "nodes"}, at list prices of 30 October 2026`,
      );
      out("one", `${usd(price * 730)} a month, ${unit(price)} an hour`);
      out("keeps", `${num(cpuKept)} vCPU and ${num(memKept)} GiB on each node`);
      out("cpu", `${num((v - cpuKept) * n)} of ${num(v * n)} vCPUs`);
      bar("cpu", (v - cpuKept) / v);
      if (aws) {
        out("memory", "Not published by AWS");
        $('[data-bar="memory"]').hidden = true;
      } else {
        out("memory", `${num((gib - memKept) * n)} of ${num(gib * n)} GiB`);
        bar("memory", (gib - memKept) / gib);
      }
    };
    const pick = (to) => {
      if (to === cloud) return;
      if (cloud === "azure") own = pods.value;
      cloud = to;
      picks.forEach((b) => {
        const on = b.dataset.cloud === to;
        b.setAttribute("aria-checked", on);
        b.tabIndex = on ? 0 : -1;
      });
      region.replaceChildren(...REGIONS[to].map((r, i) => new Option(r, i)));
      type.replaceChildren(
        ...Object.keys(KINDS).map((k) => {
          const g = document.createElement("optgroup");
          g.label = KINDS[k];
          TYPES[to]
            .filter((r) => r[1] === k)
            .forEach((r) =>
              g.append(
                new Option(`${r[0].replace("Standard_", "")} · ${r[2]} vCPUs · ${r[3]} GiB`, r[0]),
              ),
            );
          return g;
        }),
      );
      type.value = FIRST[to];
      pods.readOnly = to === "aws";
      if (to === "azure") pods.value = own;
      draw();
    };
    picks.forEach((b, i) => {
      b.addEventListener("click", () => pick(b.dataset.cloud));
      b.addEventListener("keydown", (e) => {
        if (!/^Arrow/.test(e.key)) return;
        e.preventDefault();
        const o = picks[1 - i];
        pick(o.dataset.cloud);
        o.focus();
      });
    });
    [region, type].forEach((e) => e.addEventListener("change", draw));
    [nodes, pods].forEach((e) => e.addEventListener("input", draw));
    $(".calculator-in").addEventListener("submit", (e) => e.preventDefault());
    draw();
  }
}
