import { mono as plexMono, outline, sans as inter } from "./tools";

/* One cluster by day, drawn as a function of one number, T. Everything that moves, moves because T moves, so nothing can be out of step.
   0-1 Monitoring, 1-2 Workload optimization, 2-3 Node optimization; 3-7 is Security (shield.js).
   At every whole number the picture is finished and stands still. Each part is told by the same light: it leaves the logo, runs down the lines and passes through the cards, and a thing changes when the light passes it.
   Two colours only: blue is what runs, orange is the light and what needs attention. */
export const Cluster = (() => {
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)),
    seg = (t, a, b) => clamp((t - a) / (b - a)),
    mix = (a, b, k) => a + (b - a) * k,
    soft = (k) => k * k * (3 - 2 * k),
    glide = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2),
    land = (k) => 1 - Math.pow(1 - k, 3);
  const rgb = (c) =>
      c[0] === "#"
        ? [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16))
        : c
            .match(/[\d.]+/g)
            .slice(0, 3)
            .map(Number),
    fade = (c, a) => `rgba(${rgb(c).join()},${a})`,
    blend = (a, b, k) => {
      const x = rgb(a),
        y = rgb(b);
      return `rgb(${x.map((v, i) => Math.round(mix(v, y[i], k))).join()})`;
    };
  const DAY = { line: "#7DB5F0", hot: "#EE4B20", pale: "#FFC9B4", say: "#4A4F68", name: "#5E6480" };
  const SHADE = ["#0660BA", "#0375DA", "#2A8FEA", "#5EA8F1", "#8FC2F8"],
    ROWS = 7;

  /* thirty-five apps on five nodes. Those of the last two move, all by the same way, into the free half of the first two; the third keeps room */
  const NAMES = [
    "web email blog search auth cart api",
    "orders users photos login queue tax redis",
    "store refund ingest media rates export nginx",
    "prices trips stock chat audit geo proxy",
    "batch crm forms pdf news logs kafka",
  ].map((l) => l.split(" "));
  let seed = 23;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const APPS = NAMES.flatMap((list, node) =>
    list.map((name, row) => ({
      name,
      node,
      row,
      ask: 0.66 + 0.34 * rnd(),
      use: 0.17 + 0.21 * rnd(),
      spare: [rnd(), rnd()],
      home: node > 2 ? [node - 3, 1, row] : [node, 0, row],
    })),
  );

  /* ── the parts of the picture ── */
  const box = (g, x, y, w, h, r) => {
    g.beginPath();
    if (g.roundRect) g.roundRect(x, y, Math.max(w, 0), h, Math.max(0, Math.min(r, w / 2, h / 2)));
    else g.rect(x, y, Math.max(w, 0), h);
  };
  const plate = (g, x, y, w, h, r, c) => {
    box(g, x, y, w, h, r);
    g.fillStyle = c;
    g.fill();
  };
  const dot = (g, x, y, r, c) => {
    g.beginPath();
    g.arc(x, y, r, 0, 7);
    g.fillStyle = c;
    g.fill();
  };
  const font = (g, size, mono) => {
    g.font = `${mono ? 400 : 500} ${size}px ${mono ? plexMono : inter}`;
    if ("letterSpacing" in g) g.letterSpacing = mono ? "-.02em" : "-.006em";
  };
  const wide = (g, s, size) => {
    font(g, size, false);
    return g.measureText(s).width;
  };
  const word = (g, s, x, y, size, c, a = 1, mono = true, to = "left") => {
    if (a < 0.01) return;
    font(g, size, mono);
    g.globalAlpha = a;
    g.fillStyle = c;
    g.textAlign = to;
    g.fillText(s, x, y);
    g.globalAlpha = 1;
  };
  const tick = (g, x, y, s, c, k = 1) => {
    if (k <= 0) return;
    const P = [
        [-0.46, 0.02],
        [-0.12, 0.36],
        [0.5, -0.36],
      ].map(([a, b]) => [x + a * s, y + b * s]),
      q = clamp(k / 0.34),
      r = clamp((k - 0.34) / 0.66);
    g.strokeStyle = c;
    g.lineWidth = 1.7;
    g.lineCap = g.lineJoin = "round";
    g.beginPath();
    g.moveTo(...P[0]);
    g.lineTo(mix(P[0][0], P[1][0], q), mix(P[0][1], P[1][1], q));
    if (r) g.lineTo(mix(P[1][0], P[2][0], r), mix(P[1][1], P[2][1], r));
    g.stroke();
    g.lineCap = "butt";
  };
  /* a card like the first screen's, with its soft blue shadow. Drawn once, then only placed */
  const kept = new Map(),
    PAD = 80;
  const card = (g, x, y, w, h, a = 1) => {
    const key = [Math.round(w), Math.round(h), g.dpr].join();
    if (!kept.has(key)) {
      if (kept.size > 40) kept.clear();
      const c = document.createElement("canvas"),
        q = c.getContext("2d"),
        d = g.dpr;
      c.width = (w + PAD * 2) * d;
      c.height = (h + PAD * 2) * d;
      q.scale(d, d);
      q.translate(PAD, PAD);
      const i = Math.min(34, w * 0.2);
      q.save();
      q.shadowColor = "rgba(3,84,160,.42)";
      q.shadowBlur = 50 * d;
      q.shadowOffsetX = 4000 * d;
      q.shadowOffsetY = 26 * d;
      q.fillRect(i - 4000, h - 134, w - 2 * i, 100);
      q.restore();
      plate(q, -1, -1, w + 2, h + 2, 5, "rgba(3,84,160,.05)");
      plate(q, 0, 0, w, h, 4, "#fff");
      kept.set(key, c);
    }
    g.globalAlpha = a;
    g.drawImage(kept.get(key), x - PAD, y - PAD, w + PAD * 2, h + PAD * 2);
    g.globalAlpha = 1;
  };
  /* the logo, 2 r high: the same four shapes the page's own logo has, each with its light */
  const MARK = [
    [
      "M150 51.39C156.95 72.73 157.7 94.7 148.36 114.82C133.56 146.7 109.55 164.22 82 184C73.92 175.75 66.07 167.17 58.84 157.7L58.67 156.69C62 154.5 65.34 152.31 68.63 150.07C72.45 147.47 76.22 144.8 79.92 142.03C103.33 124.51 129.23 99.56 134.88 69.64C135.43 66.72 135.78 63.75 135.93 60.77C136.01 59.04 136 57.31 136 55.58L136 49.34L136 34Z",
      [128, 186, 142],
      [
        [0.05, "#F0764C"],
        [0.3, "#E0602F"],
        [0.48, "#C24E24"],
        [0.64, "#7E3015"],
        [0.8, "#33160C"],
        [0.93, "#0A0F11"],
      ],
    ],
    [
      "M58.12 155.86L63.96 152C96.64 130.43 135 97.44 135 57.76L135 34L137 34L137 49.34L137 55.58C137 57.33 137.01 59.07 136.93 60.82C136.78 63.84 136.42 66.86 135.86 69.83C130.16 100.03 104.16 125.14 80.52 142.83C76.81 145.6 73.03 148.29 69.2 150.9C65.9 153.14 62.55 155.33 59.22 157.53Z",
      [70, 26, 104, 176],
      [
        [0, "#FE8965"],
        [0.3, "#F5A27E"],
        [0.45, "#D3ADAA"],
        [0.58, "#B0C1E4"],
        [0.74, "#7DB5F0"],
        [1, "#5D99F8"],
      ],
    ],
    [
      "M148.36 114.82C158.23 93.57 164 65.94 164 27C164 12.09 151.91 0 137 0L27 0C12.09 0 0 12.09 0 27C0 124.34 36.08 151.03 82 184C79.8 180.93 77.64 177.84 75.56 174.7C71.5 168.57 67.71 162.28 64.26 155.8C60.87 149.44 57.81 142.9 55.1 136.22C46.98 116.14 42.04 94.83 39.7 73.32C38.93 66.22 38.43 59.09 38.19 51.96C38.1 49.45 38.04 46.93 38.02 44.42C38.01 43.57 38 42.71 38 41.86C38 41.25 37.99 40.65 38.03 40.04C38.19 37.74 38.92 35.5 40.15 33.55C41.96 30.66 44.83 28.5 48.1 27.55C49.09 27.26 50.11 27.09 51.14 27.03C51.91 26.98 52.69 27 53.47 27L56.95 27L68.2 27L79.58 27C81.67 27 83.77 26.97 85.87 27.02C87.98 27.07 90.09 27.21 92.18 27.44C97.78 28.05 103.31 29.31 108.64 31.16C115.87 33.68 122.73 37.3 128.85 41.92C144.77 53.93 155.32 72.48 154.14 92.77C153.92 96.57 153.3 100.33 152.29 104C152 105.08 151.66 106.15 151.31 107.22C150.77 108.87 150.2 110.5 149.55 112.1C149.17 113.02 148.76 113.92 148.36 114.82Z",
      [34, -20, 205],
      [
        [0.05, "#5D99F8"],
        [0.27, "#3F7FE6"],
        [0.42, "#2A6FD6"],
        [0.55, "#1D55A8"],
        [0.68, "#123768"],
        [0.82, "#0B1B30"],
        [0.94, "#0A0F11"],
      ],
    ],
    [
      "M82 184C60.5 152.08 39 109.64 39 41C39 33.82 44.82 28 52 28L84.13 28C127.33 28 164.03 66.42 151.3 107.22C151.68 106.16 152.05 105.1 152.37 104.02C153.31 100.87 153.97 97.65 154.32 94.39C156.6 73.3 145.98 53.69 129.44 41.13C123.1 36.32 115.96 32.59 108.43 30.03C103.2 28.25 97.78 27.05 92.29 26.45C90.17 26.21 88.03 26.07 85.89 26.02C83.75 25.97 81.59 26 79.44 26L67.53 26L56.69 26L53.34 26C52.55 26 51.76 25.98 50.97 26.03C49.88 26.11 48.79 26.3 47.73 26.62C44.13 27.68 41.01 30.12 39.1 33.34C37.89 35.39 37.17 37.71 37.03 40.08C36.99 40.67 37 41.27 37 41.86C37 42.72 37.01 43.57 37.02 44.43C37.05 47.23 37.11 50.03 37.22 52.82C37.51 60.72 38.11 68.6 39.05 76.45C40.91 91.96 44.15 107.31 48.96 122.19C50.65 127.42 52.52 132.6 54.64 137.68C57.2 143.83 60.1 149.84 63.3 155.68C67.01 162.44 71.12 168.98 75.56 175.28C77.64 178.24 79.8 181.13 82 184Z",
      [70, 26, 104, 176],
      [
        [0, "#FE8965"],
        [0.3, "#F5A27E"],
        [0.45, "#D3ADAA"],
        [0.58, "#B0C1E4"],
        [0.74, "#7DB5F0"],
        [1, "#5D99F8"],
      ],
    ],
  ].map(([d, at, stops]) => [outline(d), at, stops]);
  const logo = (g, x, y, r) => {
    const s = r / 92;
    g.save();
    g.translate(x - 82 * s, y - r);
    g.scale(s, s);
    for (const [shape, at, stops] of MARK) {
      const c =
        at.length === 3
          ? g.createRadialGradient(at[0], at[1], 0, ...at)
          : g.createLinearGradient(...at);
      stops.forEach((p) => c.addColorStop(...p));
      g.fillStyle = c;
      g.fill(shape);
    }
    g.restore();
  };
  /* the lines from the logo to the cards, and the light that runs along them: it reaches every card at the same moment */
  const tree = (g, m, to, k, L, lit) => {
    const x = m.W / 2,
      y0 = m.root + m.r + 5,
      y1 = m.bend,
      y2 = m.top,
      live = to.filter((t) => t.a > 0.02),
      xs = live.map((t) => mix(x, t.x, t.a));
    g.strokeStyle = L.line;
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(x, y0);
    g.lineTo(x, y1);
    g.moveTo(Math.min(...xs, x) - 1, y1);
    g.lineTo(Math.max(...xs, x) + 1, y1);
    g.stroke();
    for (const t of live) {
      g.globalAlpha = t.a;
      g.beginPath();
      g.moveTo(t.x, y1);
      g.lineTo(t.x, y2);
      g.stroke();
    }
    g.globalAlpha = 1;
    if (k <= 0 || k >= 1) return;
    live.forEach((t) => {
      if (lit && !lit.includes(t.i)) return;
      const P = [
          [x, y0],
          [x, y1],
          [t.x, y1],
          [t.x, y2],
        ],
        D = [y1 - y0, Math.abs(t.x - x), y2 - y1],
        all = D[0] + D[1] + D[2],
        long = Math.max(70, all * 0.3),
        head = k * (all + long),
        N = 24;
      const at = (d) => {
        d = clamp(d, 0, all);
        let i = 0;
        while (i < 2 && d > D[i]) d -= D[i++];
        const q = D[i] ? clamp(d / D[i]) : 0;
        return [mix(P[i][0], P[i + 1][0], q), mix(P[i][1], P[i + 1][1], q)];
      };
      for (let i = 0; i < N; i++) {
        const a = head - long + (long * i) / N,
          b = a + long / N + 0.7;
        if (b < 0 || a > all) continue;
        const c = i / N;
        g.strokeStyle = c < 0.55 ? fade(L.pale, c * 1.5) : blend(L.pale, L.hot, (c - 0.55) / 0.45);
        g.beginPath();
        g.moveTo(...at(a));
        g.lineTo(...at(b));
        g.stroke();
      }
    });
  };
  /* the same light inside a card */
  const pass = (g, x, m, k, L) => {
    if (k <= 0 || k >= 1) return;
    const y = m.top + k * m.h,
      v = Math.min(1, k * 10, (1 - k) * 10),
      tail = Math.min(64, y - m.top),
      up = g.createLinearGradient(0, y - 64, 0, y),
      over = g.createLinearGradient(x, 0, x + m.w, 0);
    up.addColorStop(0, fade(L.pale, 0));
    up.addColorStop(1, fade(L.pale, 0.26 * v));
    [
      [0, 0],
      [0.16, v],
      [0.84, v],
      [1, 0],
    ].forEach(([p, q]) => over.addColorStop(p, fade(L.hot, q)));
    g.fillStyle = up;
    g.fillRect(x, y - tail, m.w, tail);
    g.fillStyle = over;
    g.fillRect(x, y - 0.75, m.w, 1.5);
  };
  /* what the colours mean, on the logo's line at the right; on a phone at the foot. A line of it: colour, word, how visible, how much of its room it takes */
  const legend = (g, m, L, list, inset) => {
    const size = m.big ? 14 : 13,
      y = m.big ? m.root + 5 : m.H - 17,
      long = list.map((l) => wide(g, l[1], size)),
      room = list.map((l, i) => (long[i] + 26 + (m.big ? 20 : 16)) * l[3]);
    let x = m.big
      ? m.W - m.x - (m.W < 700 ? 0 : inset)
      : m.W / 2 + (room.reduce((a, b) => a + b, 0) - 16) / 2;
    for (let i = list.length - 1; i >= 0; i--) {
      const [c, s, a] = list[i];
      if (m.big && m.W < 700 && !i) x = m.x + long[0] + 26;
      if (a >= 0.01) {
        word(g, s, x, y, size, L.say, a, false, "right");
        g.globalAlpha = a;
        plate(g, x - long[i] - 22, y - size * 0.34 - 4, 14, 8, 2, c);
        g.globalAlpha = 1;
      }
      x -= room[i];
    }
  };

  const plan = (W, H, n) => {
    const big = W >= 520,
      x = big ? W * 0.0536 : 16,
      gap = n === 5 ? (big ? W * 0.0156 : 6) : big ? W * 0.02 : 8,
      w = (W - 2 * x - (n - 1) * gap) / n,
      root = big ? Math.max(50, H * 0.098) : 32,
      r = big ? 21 : 14,
      top = big ? Math.max(118, H * 0.232) : 74,
      h = H - top - (big ? x : 42),
      pad = Math.max(n === 5 ? 6 : 8, w * (n === 5 ? 0.108 : 0.08)),
      head = big ? 20 : 23,
      pitch = (h - 2 * head - (big ? 25 : 5)) / (ROWS - 1);
    return {
      W,
      H,
      big,
      x,
      gap,
      w,
      h,
      top,
      root,
      r,
      bend: top - (big ? 27 : 14),
      pad,
      in: w - 2 * pad,
      pitch,
      first: top + head + (big ? 5 : 0),
      bar: big ? 8 : 5,
    };
  };
  /* how far the light in a card is past a row: 0 before it, 1 when the row has answered */
  const after = (k, y, h, wide) => clamp((k * h - y + 8) / Math.min(wide, h - y + 8));

  function day(g, W, H, T) {
    const m = plan(W, H, 5),
      L = DAY,
      s = [seg(T, 0, 1), seg(T, 1, 2), seg(T, 2, 3)],
      [k1, k2] = s.map((v) => seg(v, 0.31, 0.94)),
      k3 = seg(s[2], 0.3, 0.64),
      now = T < 1 ? s[0] : T < 2 ? s[1] : s[2],
      names = m.w >= 88,
      fs = m.w > 125 ? 13 : 10.5,
      down = names ? 12 : 0;
    const away = soft(seg(s[2], 0.8, 0.93)),
      slide = glide(seg(s[2], 0.82, 1)) * (m.w + m.gap),
      X = (i) => m.x + i * (m.w + m.gap) + slide,
      to = [0, 1, 2, 3, 4].map((i) => ({ i, x: X(i) + m.w / 2, a: i < 3 ? 1 : 1 - away }));
    tree(g, m, to, T % 1 ? soft(seg(now, 0.02, 0.33)) : 0, L, T > 2 ? [3, 4] : null);
    logo(g, W / 2, m.root, m.r);
    to.forEach((t) => {
      if (t.a > 0.01) card(g, X(t.i), m.top, m.w, m.h, t.a);
    });
    to.forEach((t) => {
      if (T < 1) pass(g, X(t.i), m, k1, L);
      else if (T < 2) pass(g, X(t.i), m, k2, L);
      else if (t.i > 2) pass(g, X(t.i), m, k3, L);
    });
    const row = (a, x, y, p1, p2) => {
        const long = m.in * mix(a.ask, a.use, p2),
          by = y + down;
        if (names) word(g, a.name, x, y + 4, fs, L.name, mix(0.7, 1, p1));
        plate(g, x, by, long, m.bar, 2, blend("#E3F0FD", "#FFD0BD", p1));
        if (p1 > 0) plate(g, x, by, m.in * a.use * p1, m.bar, 2, SHADE[a.node]);
        if (p2 > 0 && p2 < 1)
          dot(g, x + long, by + m.bar / 2, 2.6, fade(L.hot, Math.sin(Math.PI * p2)));
      },
      going = [];
    for (const a of APPS) {
      const y = m.first + a.row * m.pitch,
        at = y - m.top,
        x = X(a.node) + m.pad,
        p1 = land(after(k1, at, m.h, 62)),
        p2 = glide(after(k2, at, m.h, 74));
      if (a.node > 2 && s[2] > 0) {
        const go = 0.3 + (0.34 * (at + 6)) / m.h,
          k = glide(seg(s[2], go, go + 0.22));
        going.push([a, x, X(a.home[0]) + m.pad + m.in / 2 + 4, y, k]);
      } else row(a, x, y, p1, p2);
    }
    /* on their way the apps are carried like small cards, each in its own row */
    for (const [a, x0, x1, y, k] of going) {
      const up = Math.sin(Math.PI * k),
        x = mix(x0, x1, k);
      if (up > 0.01) {
        const w = Math.max(m.in * a.use, names ? a.name.length * fs * 0.59 : 0) + 16;
        g.save();
        g.globalAlpha = clamp(up * 3);
        g.shadowColor = `rgba(3,84,160,${0.34 * up})`;
        g.shadowBlur = 20 * g.dpr;
        g.shadowOffsetY = 9 * up * g.dpr;
        plate(g, x - 8, y - 11 - 3 * up, w, down + m.bar + 20, 4, "#fff");
        g.restore();
      }
      row(a, x, y - 3 * up, 1, 1);
    }
    const see = soft(seg(s[0], 0.34, 0.56)),
      cut = soft(seg(s[1], 0.8, 1));
    if (m.W >= 700) word(g, "Nodes", m.x + slide, m.root + 5, 14, L.say, 1, false);
    legend(
      g,
      m,
      L,
      [
        ["#0375DA", "Used", see, 1],
        ["#FFC4AD", "Not used", see * (1 - cut), 1 - cut],
      ],
      slide,
    );
  }

  /* a canvas of W x H CSS px, empty and ready */
  const fit = (canvas, W, H, sharp = Math.min(window.devicePixelRatio || 1, W < 520 ? 3 : 2)) => {
    const w = Math.round(W * sharp),
      h = Math.round(H * sharp),
      g = canvas.getContext("2d");
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    g.dpr = sharp;
    g.setTransform(sharp, 0, 0, sharp, 0, 0);
    g.clearRect(0, 0, W, H);
    g.textBaseline = "alphabetic";
    return g;
  };
  return {
    put: (canvas, W, H, T, sharp) => day(fit(canvas, W, H, sharp), W, H, T),
    kit: { clamp, seg, mix, soft, glide, land, fade, blend, dot, word, wide, tick, logo, fit, DAY },
  };
})();
