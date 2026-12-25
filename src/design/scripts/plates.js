/* The shield of the badges as a shape to build with: its outline, clockwise from the tip, and plates cut out of the rings round it.
   d is the outline as the badges have it, sides makes its straight sides longer by so many of its units (a card can be higher than the shield, never of another form).
   Everything is measured from the middle, my; a ring is the same outline, larger or smaller. */
export const Plates = (d, sides = 0) => {
  const TAU = 2 * Math.PI,
    clamp = (v, a, b) => Math.min(b, Math.max(a, v)),
    mix = (a, b, k) => a + (b - a) * k,
    n = d.match(/-?[\d.]+/g).map(Number),
    my = -3.4,
    V = [],
    A = [0];
  const half = [
    [n[0], n[1] - sides / 2],
    [n[2], n[3] - sides / 2],
    [n[4], n[5] + sides / 2],
  ];
  for (let i = 1; i <= 36; i++) {
    const t = i / 36,
      s = 1 - t;
    half.push([
      s * s * n[4] + 2 * s * t * n[6] + t * t * n[8],
      s * s * n[5] + 2 * s * t * n[7] + t * t * n[9] + sides / 2,
    ]);
  }
  V.push(
    ...half
      .concat(
        half
          .slice(1, -1)
          .reverse()
          .map(([x, y]) => [-x, y]),
      )
      .map(([x, y]) => [x, y - my]),
  );
  V.forEach((p, i) => {
    const q = V[(i + 1) % V.length];
    A.push(A[i] + Math.hypot(q[0] - p[0], q[1] - p[1]));
  });
  const long = A[V.length];
  /* the outline's real corners (tip, shoulders, foot), as against the many points of its curve */
  const sharp = V.map((p, i) => {
    const o = V[(i + V.length - 1) % V.length],
      q = V[(i + 1) % V.length];
    return (
      Math.abs(
        Math.atan2(
          (p[0] - o[0]) * (q[1] - p[1]) - (p[1] - o[1]) * (q[0] - p[0]),
          (p[0] - o[0]) * (q[0] - p[0]) + (p[1] - o[1]) * (q[1] - p[1]),
        ),
      ) > 0.2
    );
  });
  /* a point of the outline, u along it, and the way out of the shield there */
  const on = (u) => {
    u = ((u % long) + long) % long;
    let i = 0;
    while (A[i + 1] < u) i++;
    const p = V[i],
      q = V[(i + 1) % V.length],
      l = A[i + 1] - A[i],
      k = (u - A[i]) / l;
    return {
      x: mix(p[0], q[0], k),
      y: mix(p[1], q[1], k),
      nx: (q[1] - p[1]) / l,
      ny: (p[0] - q[0]) / l,
    };
  };
  /* how far the outline is from the middle in the direction a, clockwise from the tip */
  const far = (a) => {
    const dx = Math.sin(a),
      dy = -Math.cos(a);
    for (let i = 0; i < V.length; i++) {
      const p = V[i],
        q = V[(i + 1) % V.length],
        ex = q[0] - p[0],
        ey = q[1] - p[1],
        det = dx * ey - dy * ex;
      if (Math.abs(det) < 1e-9) continue;
      const t = (p[0] * ey - p[1] * ex) / det,
        s = (p[0] * dy - p[1] * dx) / det;
      if (t > 0 && s >= -1e-6 && s <= 1 + 1e-6) return t;
    }
    return 40;
  };
  const way = (u) => {
    const p = on(u);
    return (Math.atan2(p.x, -p.y) + TAU) % TAU;
  };
  /* one plate: between two joints u0 and u1 along the outline and two shares a and b of its size, K px to a unit. Every joint is gap wide, every corner a little round */
  const cut = (K, { a, b, u0, u1 }, gap, round) => {
    const e = gap / 2 / K,
      side = (s, u, to) => {
        const p = on(u + to * 0.01),
          c = Math.max(0.35, (p.nx * p.x + p.ny * p.y) / Math.hypot(p.x, p.y));
        return u + (to * e) / (s * c);
      };
    /* a point of the curve close to a joint is left out, so that the corner can be round; a real corner is always kept, or the plates would lie over each other there */
    const near = Math.min(7 / K, 3),
      real = 0.4,
      edge = (s) => {
        const v0 = side(s, u0, 1),
          v1 = side(s, u1, -1),
          o = [v0],
          base = Math.floor(v0 / long) * long;
        for (let i = 0; i < V.length * 2; i++) {
          const v = A[i % V.length] + Math.floor(i / V.length) * long + base;
          const d = (sharp[i % V.length] ? real : near) / s;
          if (v > v0 + d && v < v1 - d) o.push(v);
        }
        o.push(v1);
        return o.map((v) => {
          const p = on(v);
          return [s * p.x * K, s * p.y * K];
        });
      },
      P = edge(b - e / 38).concat(edge(a + e / 38).reverse()),
      m = P.length,
      c = new Path2D();
    for (let i = 0; i < m; i++) {
      const o = P[(i + m - 1) % m],
        p = P[i],
        q = P[(i + 1) % m],
        ax = o[0] - p[0],
        ay = o[1] - p[1],
        bx = q[0] - p[0],
        by = q[1] - p[1],
        la = Math.hypot(ax, ay),
        lb = Math.hypot(bx, by),
        cos = clamp((ax * bx + ay * by) / (la * lb), -1, 1),
        go = i ? "lineTo" : "moveTo";
      if (cos < -0.96) {
        c[go](p[0], p[1]);
        continue;
      }
      const t = Math.min(round / Math.tan(Math.acos(cos) / 2), la * 0.45, lb * 0.45);
      c[go](p[0] + (ax / la) * t, p[1] + (ay / la) * t);
      c.quadraticCurveTo(p[0], p[1], p[0] + (bx / lb) * t, p[1] + (by / lb) * t);
    }
    c.closePath();
    return c;
  };
  return { V, A, long, my, on, far, way, cut };
};
