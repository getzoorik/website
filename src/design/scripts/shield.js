import { Cluster } from "./cluster";
import { Plates } from "./plates";

/* Your cluster as one large shield, drawn as a function of the same number, T (3 to 7). It is the shield of the badges, with thirty-five plates, one for each app, and Zoorik in the middle.
   Every part begins at its words: a light leaves their badge, runs along the line into the shield and does its work there.
   3-4 Vulnerability scanning: it goes round like a radar; checked plates turn blue, one with a flaw stays empty with an orange edge, the one used in attacks is solid orange and comes to the top. 4-5 Vulnerability patching: the empty plates are filled.
   5-6 Security hardening: it finds open locks, Fix now is pressed, and they close; for one of them the fix is only shown. 6-7 Threat protection: it goes out from the middle like a sensor's wave and finds an app under attack; a clean copy leaves the logo, is ready, pushes it out of the shield and takes its place.
   One look has one meaning: grey is not checked, blue is fine, a white tick or a closed lock was put right, an orange edge is open, solid orange is urgent, dashed is out.
   A plate changes exactly along the light: before it the old plate, behind it the new one. Nothing fades from one colour into another. */
export const Shield = (() => {
  const { clamp, seg, mix, soft, glide, land, fade, blend, dot, word, wide, tick, logo, fit } =
      Cluster.kit,
    TAU = 2 * Math.PI,
    HOT = "#FE6D41",
    SAY = "#D3D9D9";

  let seal, V, LONG, on, far; /* the shape (plates.js) */

  /* ── the plates: three rings, clockwise from the tip. The apps are those of the pictures by day ── */
  const RINGS = [
    [
      0.765,
      1,
      "cart search queue email api blog auth geo tax logs redis orders web media kafka nginx",
    ],
    [0.53, 0.765, "store users photos crm proxy audit stock export batch pdf chat ingest"],
    [0.305, 0.53, "login rates trips forms prices refund news"],
  ].map(([a, b, l]) => ({ a, b, names: l.split(" ") }));
  const FLAW = new Set(["email", "redis", "queue", "media", "geo", "crm", "pdf"]),
    USED = "queue",
    RISK = new Set(["api", "orders", "tax", "web", "photos", "forms", "chat", "stock"]),
    SHOWN = "orders",
    HIT = "blog",
    ROUND = 3;
  const shape = (d) => {
    seal = Plates(d);
    ({ V, long: LONG, on, far } = seal);
    RINGS.forEach((R) => {
      R.cut = R.names.map((_, i) => ((i - 0.5) * LONG) / R.names.length);
    });
  };
  const kept = new Map(),
    form = (K, p, gap, keep) => {
      if (!keep) return seal.cut(K, p, gap, Math.min(ROUND, K));
      const key = [K.toFixed(3), p.a, p.u0.toFixed(3), gap].join();
      if (!kept.has(key)) {
        if (kept.size > 400) kept.clear();
        kept.set(key, seal.cut(K, p, gap, Math.min(ROUND, K)));
      }
      return kept.get(key);
    };

  /* ── what stands on a plate ── */
  const lock = (g, x, y, k, c) => {
    const up = (1 - k) * 3.6;
    g.save();
    g.translate(x, y);
    g.strokeStyle = c;
    g.lineWidth = 1.7;
    g.lineCap = "butt";
    g.beginPath();
    g.moveTo(-3.6, 0.5);
    g.lineTo(-3.6, -3 - up);
    g.arc(0, -3 - up, 3.6, Math.PI, 0);
    g.lineTo(3.6, k > 0.97 ? 0.5 : -1.6 - up);
    g.stroke();
    g.beginPath();
    if (g.roundRect) g.roundRect(-6, 0, 12, 9, 2);
    else g.rect(-6, 0, 12, 9);
    g.fillStyle = c;
    g.fill();
    g.restore();
  };
  /* what the looks mean: one on each side of the shield's foot, or in the two corners under it where it is narrow */
  const legend = (g, W, H, K, foot, list) => {
    const size = W < 520 ? 13 : 14,
      y = Math.min(H - 12, foot + 20),
      off = 17.5 * K;
    for (const [right, kind, s, a, k] of list) {
      if (a < 0.01) continue;
      const long = wide(g, s, size),
        narrow = W < 520,
        x = narrow ? (right ? W - 16 - long : 42) : right ? W / 2 + off + 26 : W / 2 - off - long,
        cx = x - 17,
        cy = y - size * 0.35;
      if (kind === "press") {
        const w = long + 26,
          h = 27,
          q = 1 - 0.05 * k,
          bx = cx - 8 + w / 2 - (narrow ? 14 : 0);
        g.save();
        g.globalAlpha = a;
        g.translate(bx, cy);
        g.scale(q, q);
        g.beginPath();
        if (g.roundRect) g.roundRect(-w / 2, -h / 2, w, h, 4);
        else g.rect(-w / 2, -h / 2, w, h);
        g.fillStyle = blend("#D93D12", "#A82A08", k);
        g.fill();
        g.restore();
        word(g, s, bx, y, size, "#fff", a, false, "center");
        continue;
      }
      word(g, s, x, y, size, SAY, a, false);
      g.globalAlpha = a;
      if (kind === "tick") tick(g, cx, cy, 12, "#fff");
      else if (kind === "open" || kind === "shut")
        lock(g, cx, cy - 3, kind === "open" ? 0 : 1, kind === "open" ? HOT : "#fff");
      else {
        g.beginPath();
        if (g.roundRect) g.roundRect(cx - 8, cy - 5.5, 16, 11, 2.5);
        else g.rect(cx - 8, cy - 5.5, 16, 11);
        if (kind === "full") {
          g.fillStyle = HOT;
          g.fill();
        } else {
          g.strokeStyle = HOT;
          g.lineWidth = 1.5;
          if (kind === "cut") g.setLineDash([3, 2.6]);
          g.stroke();
          g.setLineDash([]);
        }
      }
      g.globalAlpha = 1;
    }
  };

  const REST = ["#2C3736", "#1B2322"],
    BLUE = [
      ["#0C76D9", "#0660BA"],
      ["#1580E2", "#0A6BCB"],
      ["#218BEB", "#1076D8"],
    ],
    WEAK = ["#15110F", "#0F0C0B"],
    FULL = ["#FF7C52", "#F35A27"],
    INK = "#200B04",
    SOFT = "#FF9B7A",
    CARD = 1.065,
    TOLD = [0.76, 0.92, 0.68],
    SHEEN = ["rgba(255,255,255,.30)", "rgba(255,255,255,.05)"],
    EDGE = [HOT, HOT];

  /* ways: where the light of each part starts, a point beside the badge of its words; without them it starts in the middle */
  function draw(g, W, H, T, ways) {
    const narrow = W < 520,
      part = clamp(Math.ceil(T) - 4, 0, 3),
      t = seg(T, part + 3, part + 4),
      at = (n, a, b) => (part > n ? 1 : part < n ? 0 : seg(t, a, b)),
      K = Math.min(
        (H * (narrow ? 0.86 : 0.925)) / 97.82,
        ways ? (W * 0.2692 - 14) / 49.6 : W / 100,
      ),
      names = K >= 5.2,
      fs = clamp(K * 1.86, 10, 13),
      gap = K > 5 ? 4.5 : Math.min(3.2, K),
      X = W / 2,
      Y = (narrow ? H * 0.455 : H * 0.4865) - 3.62 * K;
    g.save();
    g.translate(X, Y);
    const a0 = [-30 * K, -45 * K],
      a1 = [30 * K, 45 * K],
      mixed = new Map(),
      ramp = (c) => {
        const key = c.join();
        if (!mixed.has(key)) {
          const l = g.createLinearGradient(...a0, ...a1);
          c.forEach((v, i) => l.addColorStop(i / (c.length - 1), v));
          mixed.set(key, l);
        }
        return mixed.get(key);
      },
      outline = (k, back) => {
        (back ? [...V].reverse() : V).forEach(([x, y], i) =>
          g[i ? "lineTo" : "moveTo"](x * k * K, y * k * K),
        );
        g.closePath();
      };

    /* ── the lines from the words to the shield: into its side, or from above down onto its roof ── */
    const rim = (side, y) => {
      for (let i = 0; i < V.length; i++) {
        const p = V[i],
          q = V[(i + 1) % V.length],
          lo = Math.min(p[1], q[1]) * CARD * K,
          hi = Math.max(p[1], q[1]) * CARD * K;
        if ((p[0] + q[0]) * side > 0 && y >= lo && y <= hi && hi > lo)
          return mix(p[0], q[0], (y / CARD / K - p[1]) / (q[1] - p[1])) * CARD * K;
      }
      return side * 30 * K;
    };
    const lines = (ways || []).map(([x, y]) => {
      x -= X;
      y -= Y;
      const side = Math.sign(x),
        roof = y < -27.5 * CARD * K,
        bx = roof ? side * 25 * CARD * K : rim(side, y),
        by = roof ? (V[0][1] + (25 * (V[1][1] - V[0][1])) / V[1][0]) * CARD * K : y;
      return roof
        ? [
            [x, y],
            [bx, y],
            [bx, by],
          ]
        : [
            [x, y],
            [bx, y],
          ];
    });
    const idle = "#3B4847",
      lit = "#1F86E6",
      mine = lines[part],
      from = mine ? mine[mine.length - 1] : [0, -1],
      north = mine ? (Math.atan2(from[0], -from[1]) + TAU) % TAU : 0,
      along = (P, d) => {
        for (let i = 0; i < P.length - 1; i++) {
          const l = Math.hypot(P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1]);
          if (d <= l || i === P.length - 2) {
            const k = clamp(d / l);
            return [mix(P[i][0], P[i + 1][0], k), mix(P[i][1], P[i + 1][1], k)];
          }
          d -= l;
        }
      },
      long = (P) =>
        P.reduce((n, p, i) => (i ? n + Math.hypot(p[0] - P[i - 1][0], p[1] - P[i - 1][1]) : 0), 0);
    g.lineJoin = "round";
    lines
      .map((P, i) => [P, i === part && t > 0])
      .sort((a, b) => a[1] - b[1])
      .forEach(([P, on]) => {
        g.strokeStyle = on ? lit : idle;
        g.lineWidth = 1.5;
        g.beginPath();
        P.forEach((p, n) => g[n ? "lineTo" : "moveTo"](...p));
        g.stroke();
        dot(g, ...P[0], 3, on ? lit : idle);
      });
    if (mine && t > 0 && t < 0.26) {
      const all = long(mine),
        tail = Math.min(150, all * 0.7),
        head = seg(t, 0.01, 0.16) * all,
        out = 1 - seg(t, 0.16, 0.26);
      for (let i = 0; i < 22; i++) {
        const a = head - tail * (1 - i / 22),
          b = a + tail / 22 + 0.8;
        if (b < 0) continue;
        g.strokeStyle = fade(HOT, Math.pow((i + 1) / 22, 1.5) * out);
        g.lineWidth = 2;
        g.beginPath();
        g.moveTo(...along(mine, Math.max(0, a)));
        g.lineTo(...along(mine, Math.min(all, b)));
        g.stroke();
      }
      if (head < all) dot(g, ...along(mine, head), 3.6, HOT);
    }

    /* ── the light in the shield: a hand that goes once round from where the line came in; in the last part a line in the shape of the shield that goes out from the middle ── */
    const hand = part < 3 ? seg(t, 0.3, TOLD[part]) * TAU : 0,
      on1 = part < 3 && t > 0 ? 1 - seg(t, TOLD[part], TOLD[part] + 0.07) : 0,
      wave =
        part < 3
          ? 0
          : t < 0.3
            ? mix(0.1, 0.765, seg(t, 0.2, 0.3))
            : mix(0.765, CARD, seg(t, 0.3, 0.4)),
      on2 = part === 3 && t > 0.2 ? 1 - seg(t, 0.4, 0.48) : 0;
    const turn = 2 * glide(at(0, 0.78, 1)),
      way = (u) => {
        const p = on(u);
        return (Math.atan2(p.x, -p.y) - north + 2 * TAU) % TAU;
      };
    const all = RINGS.flatMap((R, r) =>
      R.names.map((name, i) => {
        const n = R.names.length,
          j = r ? i : i - turn,
          f = Math.floor(j),
          cut = (k) => R.cut[((k % n) + n) % n] + (Math.floor(k / n) + 1) * LONG,
          u0 = mix(cut(f), cut(f + 1), j - f),
          u1 = mix(cut(f + 1), cut(f + 2), j - f),
          c = on((u0 + u1) / 2),
          m = (R.a + R.b) / 2,
          w1 = way(u1),
          w0 = way(u0) - (way(u0) > w1 ? TAU : 0);
        return {
          name,
          r,
          a: R.a,
          b: R.b,
          u0,
          u1,
          x: c.x * m * K,
          y: c.y * m * K,
          w0,
          w1,
          n: [c.nx, c.ny],
          flaw: FLAW.has(name),
          used: name === USED,
          risk: RISK.has(name),
          shown: name === SHOWN,
        };
      }),
    );
    const hit = all.find((p) => p.name === HIT),
      keep = turn === 0 || turn === 2,
      plate = (p, c, edge, w = 1, own = keep) => {
        const f = form(K, p, gap, own);
        g.fillStyle = ramp(c);
        g.fill(f);
        if (edge) {
          g.strokeStyle = ramp(edge);
          g.lineWidth = w;
          g.stroke(f);
        }
        return f;
      };
    const born = land(at(3, 0.46, 0.56)),
      ready = at(3, 0.55, 0.63),
      come = glide(at(3, 0.63, 0.82)),
      inner = mix(mix(0.05, 0.335, born), 0.765, come),
      outer = mix(mix(0.13, 0.55, born), 1, come),
      push = soft(seg(outer, 0.765, 1)),
      gone = at(3, 0.84, 0.96);

    /* what a plate is: its colours, its edge, its name, the sign over the name */
    const grey = () => ({
        c: REST,
        edge: ["rgba(255,255,255,.16)", "rgba(255,255,255,.03)"],
        ink: "#AEB8B6",
      }),
      well = (p, sign, k = 1) => ({ c: BLUE[p.r], edge: SHEEN, ink: "#fff", sign, k }),
      bare = (sign) => ({ c: WEAK, edge: EDGE, ink: SOFT, sign, k: 0 }),
      weak = (p) => (!p.flaw ? well(p) : p.used ? { c: FULL, ink: INK } : bare()),
      fixed = (p) => (p.shown ? bare("lock") : well(p, "lock"));
    const before = [
        grey,
        weak,
        (p) => well(p, p.flaw && "tick"),
        (p) => (p.risk ? fixed(p) : well(p)),
      ][part],
      behind = [
        weak,
        (p) => well(p, p.flaw && "tick", seg(hand, p.w1 - 0.1, p.w1 + 0.5)),
        (p) => (p.risk ? bare("lock") : well(p)),
        (p) => well(p),
      ][part];
    /* how far the light is past a plate, and the part of the plate that lies behind it. After Fix now the locks close one after the other, each plate filling from the middle outward */
    const done = (p) =>
        part === 3
          ? clamp((wave - p.a) / (p.b - p.a))
          : hand <= 0
            ? 0
            : p.w0 < 0
              ? clamp(hand / p.w1)
              : clamp((hand - p.w0) / (p.w1 - p.w0)),
      shut = (p) =>
        part === 2 && p.risk && !p.shown
          ? seg(t, 0.8 + (0.06 * p.w1) / TAU, 0.86 + (0.06 * p.w1) / TAU)
          : 0;
    const inside = (k, p, go) => {
      if (k >= 1) return go();
      g.save();
      g.beginPath();
      if (part === 3) outline(wave);
      else {
        const s0 = p.w0 < 0 ? -hand : p.w0 - 0.2,
          R = 90 * K;
        g.moveTo(0, 0);
        [s0, (s0 + hand) / 2, hand].forEach((w) =>
          g.lineTo(Math.sin(w + north) * R, -Math.cos(w + north) * R),
        );
        g.closePath();
      }
      g.clip();
      go();
      g.restore();
    };
    const each = (paint) => {
      for (const p of all) {
        if (p === hit && part === 3 && t > 0.3) continue;
        const k = done(p),
          z = shut(p);
        if (k < 1) paint(p, before(p));
        if (k > 0 && z < 1) inside(k, p, () => paint(p, behind(p)));
        if (z > 0) {
          g.save();
          if (z < 1) {
            g.beginPath();
            outline(mix(p.a, p.b, z));
            g.clip();
          }
          paint(p, well(p, "lock"));
          g.restore();
        }
      }
    };

    g.beginPath();
    outline(CARD);
    g.fillStyle = "#070B0B";
    g.fill();
    g.strokeStyle = ramp(["rgba(255,255,255,.42)", "rgba(255,255,255,.14)"]);
    g.lineWidth = 1.2;
    g.stroke();
    each((p, s) => plate(p, s.c, s.edge, s.edge === EDGE ? 1.5 : 1));
    /* the trail of the light lies on the plates and under the names */
    const plates = () => {
      const key = ["all", K.toFixed(3), gap, turn].join();
      if (!keep || !kept.has(key)) {
        const u = new Path2D();
        all.forEach((p) => u.addPath(form(K, p, gap, keep)));
        if (!keep) return u;
        kept.set(key, u);
      }
      return kept.get(key);
    };
    if (on1 > 0 || on2 > 0) {
      g.save();
      g.clip(plates());
    }
    if (on1 > 0 && hand > 0.01 && g.createConicGradient) {
      const span = Math.min(1, hand),
        e = span / TAU,
        w = g.createConicGradient(north + hand - span - Math.PI / 2, 0, 0);
      [
        [0, 0],
        [e * 0.55, 0.07],
        [e, 0.36],
        [Math.min(1, e + 0.0005), 0],
        [1, 0],
      ].forEach(([p, a]) => w.addColorStop(p, `rgba(191,220,249,${a * on1})`));
      g.fillStyle = w;
      g.beginPath();
      outline(1);
      outline(0.305, true);
      g.fill();
    }
    if (on2 > 0)
      for (let i = 0; i < 12; i++) {
        const k1 = wave - i * 0.022,
          k0 = k1 - 0.022;
        if (k0 < 0.305) break;
        g.fillStyle = `rgba(191,220,249,${0.34 * on2 * Math.pow(1 - i / 12, 1.6)})`;
        g.beginPath();
        outline(Math.min(k1, 1));
        outline(Math.min(k0, 1), true);
        g.fill();
      }
    if (on1 > 0 || on2 > 0) g.restore();
    /* the names never move; a sign stands over its name */
    const sign = (s, x, y) => {
      if (s.sign === "tick") tick(g, x, y, 12, "#fff", s.k);
      else if (s.sign === "lock") lock(g, x, y - 3.5, s.k, s.k ? "#fff" : HOT);
    };
    each((p, s) => {
      if (names)
        word(
          g,
          p.name,
          p.x,
          p.y + (p.r === 1 || Math.abs(p.n[1]) < 0.5 ? 5 : 6),
          fs,
          s.ink,
          1,
          true,
          "center",
        );
      sign(s, p.x, names ? p.y - 12 : p.y);
    });

    if (part === 3 && t > 0.3) {
      const by = push * (1.13 - hit.a) * 36.2 * K,
        f = form(K, hit, gap, true),
        k = done(hit);
      g.save();
      g.translate(hit.n[0] * by, hit.n[1] * by);
      if (k < 1) plate(hit, BLUE[0], SHEEN);
      g.save();
      if (k < 1) {
        g.beginPath();
        outline(wave);
        g.clip();
      }
      if (gone < 1) {
        g.save();
        if (gone > 0) {
          g.beginPath();
          outline(mix(1.02, 0.74, gone));
          g.clip();
        }
        plate(hit, FULL);
        g.restore();
      }
      g.restore();
      if (gone > 0) {
        g.setLineDash([5, 4.5]);
        g.strokeStyle = HOT;
        g.lineWidth = 1.5;
        g.stroke(f);
        g.setLineDash([]);
      }
      if (names)
        word(
          g,
          HIT,
          hit.x,
          hit.y + 5,
          fs,
          gone > 0.5 ? SOFT : k > 0.5 ? INK : "#fff",
          1,
          true,
          "center",
        );
      g.restore();
      if (born > 0) {
        const c = on((hit.u0 + hit.u1) / 2),
          m = (inner + outer) / 2,
          x = c.x * m * K,
          y = c.y * m * K,
          up = 1 - seg(come, 0.9, 1);
        g.save();
        g.globalAlpha = clamp(born * 5);
        g.shadowColor = `rgba(0,0,0,${0.8 * up})`;
        g.shadowBlur = 24 * g.dpr;
        g.shadowOffsetY = 8 * g.dpr * up;
        plate(
          { ...hit, a: inner, b: outer },
          BLUE[0],
          up > 0.01 ? [`rgba(255,255,255,${up})`, `rgba(255,255,255,${up})`] : SHEEN,
          mix(1, 2, up),
          come === 1,
        );
        g.restore();
        if (names) word(g, HIT, x, y + 5, fs, "#fff", seg(born, 0.7, 1), true, "center");
        tick(g, x, names ? y - 12 : y, 12, "#fff", ready);
      }
    }

    if (on1 > 0 && t > (mine ? 0.15 : 0.02)) {
      const a = north + hand,
        R = far(a) * K,
        dx = Math.sin(a),
        dy = -Math.cos(a),
        r0 = mine ? mix(R * CARD, R * 0.3, soft(seg(t, 0.15, 0.3))) : R * 0.3,
        r1 = mine ? R * CARD : mix(r0, R * CARD, soft(seg(t, 0.03, 0.3)));
      g.strokeStyle = fade(HOT, on1);
      g.lineWidth = 2;
      g.beginPath();
      g.moveTo(dx * r0, dy * r0);
      g.lineTo(dx * r1, dy * r1);
      g.stroke();
      dot(g, dx * r1, dy * r1, 3.6, fade(HOT, on1));
    }
    if (part === 3 && mine && t > 0.13 && t < 0.24) {
      const a = north,
        R = far(a) * K,
        k = seg(t, 0.13, 0.21),
        dx = Math.sin(a),
        dy = -Math.cos(a),
        r1 = mix(R * CARD, R * 0.3, k),
        r0 = Math.min(R * CARD, r1 + 70);
      g.strokeStyle = fade(HOT, 1 - seg(t, 0.2, 0.24));
      g.lineWidth = 2;
      g.beginPath();
      g.moveTo(dx * r0, dy * r0);
      g.lineTo(dx * r1, dy * r1);
      g.stroke();
    }
    if (on2 > 0) {
      g.strokeStyle = fade(HOT, on2);
      g.lineWidth = 2;
      g.beginPath();
      outline(wave);
      g.stroke();
    }
    g.beginPath();
    outline(0.305 - gap / 76 / K);
    g.fillStyle = "#fff";
    g.fill();
    logo(g, 0, 0, 5.6 * K);
    g.restore(); /* the logo on its white plate in the middle */

    /* the key of a part comes with its light and goes with it */
    const show = (a, b) => seg(t, a, a + 0.06) * (b === undefined ? 1 : 1 - seg(t, b, b + 0.05)),
      KEYS = [
        [
          [0, "gap", "Known flaw", show(0.32)],
          [1, "full", "Used in attacks", show(0.32)],
        ],
        [
          [0, "tick", "Patched", show(0.3)],
          [1, "gap", "Known flaw", show(0.01, 0.88)],
        ],
        [
          [0, "open", "Misconfigured", show(0.32, 0.84)],
          [1, "press", "Fix now", show(0.62, 0.84), seg(t, 0.74, 0.77) * (1 - seg(t, 0.79, 0.83))],
          [0, "shut", "Fixed", show(0.91)],
          [1, "open", "Fix shown", show(0.91)],
        ],
        [
          [0, "full", "Attack", show(0.32, 0.82)],
          [0, "cut", "Isolated", show(0.9)],
          [1, "tick", "Clean copy", show(0.55)],
        ],
      ];
    legend(g, W, H, K, Y + 52.54 * K, KEYS[part]);
  }
  return {
    put: (canvas, W, H, T, sharp, ways) => draw(fit(canvas, W, H, sharp), W, H, T, ways),
    shape,
  };
})();
