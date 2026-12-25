import { startBar } from "./bar";
import { Cluster } from "./cluster";
import { startFilm } from "./film";
import { Shield } from "./shield";
import { $, $$, faces, still } from "./tools";

/* The page stands still until the reader moves. In Reduce cost and in Security the scroll moves one picture of a cluster (cluster.js), and it finishes by itself what the lit words say.
   Everything is written in its finished state, so the page is whole without this script, on paper and with reduced motion. */
export function start() {
  const bar = startBar(() => dark());
  startFilm(bar);

  /* ── time that can be held: a show counts only the frames it is seen in ── */
  const CUT = {};
  let held = false;
  function Run(win) {
    const run = { win, cut: false };
    run.go = (ms, draw) =>
      new Promise((done, no) => {
        let t = 0,
          last = 0;
        const tick = (now) => {
          if (run.cut) return no(CUT);
          if (last && !held) t += Math.min(64, now - last);
          last = now;
          const k = Math.min(1, t / ms);
          if (draw) draw(k);
          if (k < 1) requestAnimationFrame(tick);
          else done();
        };
        requestAnimationFrame(tick);
      });
    run.wait = (ms) => run.go(ms);
    return run;
  }

  /* ── the terminal shows the command for the reader's own system, known from the browser (the commands are the live site's) ── */
  const SYSTEMS = {
      mac: ["curl -fsSL https://get.zoorik.com/macos | sh", "\\"],
      linux: ["curl -fsSL https://get.zoorik.com/linux | sh", "\\"],
      windows: ["irm https://get.zoorik.com/windows.ps1 | iex", "`"],
    },
    system = /Win/.test(navigator.platform)
      ? "windows"
      : /Linux/.test(navigator.platform) && !/Android/.test(navigator.userAgent)
        ? "linux"
        : "mac";
  const write = (w) => {
    const [install, turn] = SYSTEMS[system];
    w.dataset.os = system;
    $(".tm-cmd span", w).textContent = install;
    $(".tm-two span", w).textContent = "zoorikctl cluster connect " + turn;
  };

  /* ── what plays by itself: the terminal beside the three steps ── */
  const SHOWS = {
    /* install, connect: the second and the third step beside it */
    terminal: {
      start: (w) => {
        $$(".tm-cmd span", w).forEach((s) => {
          const t = s.textContent;
          s.textContent = "";
          const a = document.createElement("i"),
            b = document.createElement("i");
          b.textContent = t;
          s.append(a, b);
          s.full = t;
        });
        $(".tm-two", w).style.opacity = 0;
        $$("li", w).forEach((l) => {
          l.style.opacity = 0;
        });
        lit(1);
      },
      play: async (w, r) => {
        const type = async (s, ms) => {
          const [a, b] = s.children;
          s.classList.add("is-typing");
          await r.go(ms, (k) => {
            const n = Math.round(k * s.full.length);
            a.textContent = s.full.slice(0, n);
            b.textContent = s.full.slice(n);
          });
          s.classList.remove("is-typing");
        };
        const [one, ...two] = $$(".tm-cmd span", w);
        await r.wait(400);
        await type(one, 1300);
        await r.wait(650);
        $(".tm-two", w).style.opacity = 1;
        lit(2);
        await r.wait(250);
        for (const s of two) await type(s, s.full.length * 24);
        await r.wait(450);
        for (const l of $$("li", w)) {
          l.style.opacity = 1;
          await r.wait(l.nextElementSibling ? 520 : 100);
        }
      },
    },
  };
  const lit = (n) => $$(".steps li").forEach((l, i) => l.classList.toggle("is-on", i === n));

  /* ── who plays: of what is in view, the one that has waited longest; never two at once ── */
  const stages = $$(".stage[data-show]").map((el, i) => ({
    el,
    win: $(".win", el),
    show: SHOWS[el.dataset.show],
    last: 0,
    part: 0,
    i,
  }));
  let now = null,
    next = 0,
    due = 0,
    paper = false;
  stages.forEach((s) => {
    if (s.el.dataset.show === "terminal") write(s.win);
    s.done = s.win.innerHTML;
  });
  const free = () => !held && !paper && !still.matches,
    seen = (s) => s.part,
    ready = (s) => seen(s) >= 0.6;
  const rest = () => {
      clearTimeout(next);
      next = 0;
    },
    ask = (ms) => {
      const t = performance.now() + ms;
      if (next && due <= t) return;
      clearTimeout(next);
      due = t;
      next = setTimeout(choose, t - performance.now());
    };
  const finish = (s) => {
      s.win.innerHTML = s.done;
      s.begun = false;
      s.el.classList.remove("is-turning");
      if (s.el.dataset.show === "terminal") lit(-1);
    },
    begin = (s) => {
      s.el.classList.add("is-new");
      s.win.innerHTML = s.done;
      s.show.start(s.win);
      void s.win.offsetWidth;
      s.el.classList.remove("is-new");
      s.begun = true;
    };
  const stop = () => {
    if (!now) return;
    now.run.cut = true;
    finish(now);
    now = null;
  };
  async function play(s) {
    now = s;
    const run = (s.run = Run(s.win));
    s.last = performance.now();
    try {
      if (!s.begun) {
        s.el.classList.add("is-turning");
        await run.wait(320);
        begin(s);
        void s.win.offsetWidth;
        s.el.classList.remove("is-turning");
      }
      await s.show.play(s.win, run);
      s.begun = false;
    } catch (e) {
      if (e !== CUT) throw e;
      return;
    }
    if (now === s) {
      now = null;
      ask(stages.some((o) => o !== s && ready(o) && !o.last) ? 900 : 6000);
    }
  }
  function choose() {
    next = 0;
    if (!free() || document.hidden || now) return;
    const s = stages.filter(ready).sort((a, b) => a.last - b.last || a.i - b.i)[0];
    if (s) play(s);
  }
  if ("IntersectionObserver" in window) {
    const eye = new IntersectionObserver(
      (es) => {
        es.forEach((e) => {
          const s = stages.find((o) => o.el === e.target);
          s.part =
            e.intersectionRect.height /
            Math.min(e.boundingClientRect.height || 1, innerHeight - bar.offsetHeight);
          if (e.isIntersecting || still.matches) return;
          s.last = 0;
          if (now === s) stop();
          if (!s.begun && free()) begin(s);
        }); /* out of sight, it goes back to its beginning */
        if (now && seen(now) < 0.3) stop();
        if (!now && stages.some((s) => ready(s) && (!s.last || !next))) ask(120);
      },
      { threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1] },
    );
    stages.forEach((s) => eye.observe(s.el));
  }
  /* the first screen's colour drifts only while it is seen */
  let sky = true;
  const drift = () =>
    $(".air")
      .getAnimations({ subtree: true })
      .forEach((a) => {
        if (sky && !held) a.play();
        else a.pause();
      });
  if ("IntersectionObserver" in window)
    new IntersectionObserver((es) => {
      sky = es[0].isIntersecting;
      drift();
    }).observe($(".hero"));
  /* one small button in the corner of each ground holds them all: the one that plays stands still, every other is shown finished */
  const HOLD =
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.500 4.500h4v15h-4zM13.500 4.500h4v15h-4z"/></svg>',
    PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4v16l13-8z"/></svg>';
  const change = (a, s) =>
    a.transitionProperty &&
    a.effect.target.parentElement ===
      s.win; /* one drawing making room for another is never held half way */
  const hold = (h) => {
    held = h;
    if (h) {
      rest();
      dark();
      if (now && now.el.classList.contains("is-turning")) stop();
      stages.forEach((s) => {
        if (s !== now) finish(s);
      });
    }
    stages.forEach(({ knob: b }) => {
      b.innerHTML = h ? PLAY : HOLD;
      b.setAttribute("aria-label", h ? "Play the animations" : "Pause the animations");
    });
    drift();
    stages.forEach((s) =>
      s.win.getAnimations({ subtree: true }).forEach((a) => {
        if (change(a, s)) return;
        if (h) a.pause();
        else if (a.playState === "paused") a.play();
      }),
    );
    if (!h) {
      if (!now)
        stages.forEach((s) => {
          if (seen(s) >= 0.6) s.last = 0;
        });
      choose();
    }
  };
  stages.forEach((s) => {
    const b = (s.knob = document.createElement("button"));
    b.type = "button";
    b.className = "hold";
    b.addEventListener("click", () => hold(!held));
    s.el.append(b);
  });
  hold(false);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) choose();
  });
  /* in a window of another size, what waits at its beginning is laid out again, what plays begins again, and what is held is shown finished */
  let sized = 0;
  addEventListener("resize", () => {
    clearTimeout(sized);
    sized = setTimeout(() => {
      if (!free()) {
        if (held) stop();
        return;
      }
      stages.forEach((s) => {
        if (s.begun && s !== now) begin(s);
      });
      if (now) {
        now.last = 0;
        stop();
        ask(200);
      }
    }, 180);
  });
  still.addEventListener("change", () => {
    if (still.matches) {
      rest();
      dark();
      stop();
      stages.forEach(finish);
    } else ask(600);
  });

  /* ── one cluster, two scenes. How far the reader is gives one number, T; the picture is drawn from it, and the words light up at the moment the light reaches the cards.
        The reader's scroll is never taken over. When it stops, the picture finishes what the lit words say ── */
  const seal = $("#shield").getAttribute("d"),
    paint = (canvas, W, H, T, dark, sharp, ways) =>
      (dark ? Shield : Cluster).put(canvas, W, H, T, sharp, ways);
  Shield.shape(seal);
  const scenes = $$(".tale,.ward").map((box) => ({
      box,
      pin: $(".ward-in", box),
      frame: $(".scene", box),
      canvas: $(".scene canvas", box),
      says: $$(".say", box),
      from: +box.dataset.from,
      T: null,
      on: 0,
      near: true,
      drawn: "",
    })),
    mid = (e) => {
      const r = e.getBoundingClientRect();
      return r.top + r.height / 2;
    };
  let last = 0,
    beat = 0,
    moving = false,
    way = 1,
    high = scrollY,
    settle = 0,
    rolled = 0;
  const tell = (s, dt) => {
    const f = s.frame.getBoundingClientRect(),
      n = s.says.length;
    if (!f.height) return false;
    let to, end;
    if (s.pin) {
      const x =
          (parseFloat(getComputedStyle(s.pin).top) - s.box.getBoundingClientRect().top) /
            ((s.box.offsetHeight - s.pin.offsetHeight) / 3.8) +
          0.45,
        k = Math.floor(x);
      to = Math.max(0, Math.min(n, k + Math.min(1, (x - k) / 0.94)));
      end = x < 0.04 ? 0 : Math.min(n, k + 1);
    } else {
      /* the words are read in the middle of the place where the picture comes to stand; where it stands above them, in the middle of what is left under it */
      const top = parseFloat(getComputedStyle(s.frame).top) || 0,
        line = f.width > innerWidth * 0.9 ? (top + f.height + innerHeight) / 2 : top + f.height / 2,
        far = s.says.map((e) => mid(e) - line),
        a = Math.max(0, Math.min(n - 2, far.filter((v) => v <= 0).length - 1)),
        p = a - far[a] / (far[a + 1] - far[a]);
      const q = p + 1,
        k = Math.floor(q);
      to = Math.max(0, Math.min(n, k + Math.max(0, Math.min(1, (q - k - 0.3) / 0.66))));
      end = p < -0.5 ? 0 : Math.min(n, Math.max(0, Math.round(p)) + 1);
    }
    /* the shield and its four texts stand still together: there the way scrolled counts, four steps, the first begins a little before they stand */
    if (s.T === null || still.matches) s.T = end;
    else if (moving) {
      const g = way > 0 ? Math.max(to, s.T) : Math.min(to, s.T);
      if (Math.abs(g - s.T) > 1.3) s.T = g - Math.sign(g - s.T);
      s.T += (g - s.T) * (1 - Math.exp(-dt / 85));
    } else if ((end - s.T) * way < 0 && performance.now() - rolled < 650)
      return true; /* a short pause of the hand is not a stop: against its direction the picture goes only after a longer rest */
    else {
      let d = end - s.T;
      if (Math.abs(d) > 1.3) {
        d = Math.sign(d);
        s.T = end - d;
      }
      s.T =
        Math.abs(d) < 0.002
          ? end
          : s.T +
            Math.sign(d) *
              Math.min(Math.abs(d), (dt / 1000) * Math.min(1.1, 0.2 + 3.4 * Math.abs(d)));
    }
    const on = Math.max(
        0,
        Math.min(n - 1, s.pin ? Math.ceil(s.T - 0.02) - 1 : Math.floor(s.T - 0.3 + 1e-6)),
      ),
      key = [s.T.toFixed(4), f.width, f.height].join();
    if (on !== s.on) {
      s.on = on;
      s.says.forEach((e, i) => e.classList.toggle("is-on", i === on));
    }
    if (key !== s.drawn) {
      s.drawn = key;
      paint(
        s.canvas,
        s.frame.clientWidth,
        s.frame.clientHeight,
        s.from + s.T,
        s.from > 0,
        undefined,
        s.ways,
      );
    }
    return s.T !== end;
  };
  const step = (t) => {
      const dt = Math.min(50, last ? t - last : 16);
      last = t;
      let busy = moving;
      for (const s of scenes) if ((s.near || !s.drawn) && tell(s, dt)) busy = true;
      beat = busy ? requestAnimationFrame(step) : 0;
      if (!busy) last = 0;
    },
    wake = () => {
      if (!beat) beat = requestAnimationFrame(step);
    };
  /* where every text has its own picture, and on paper: the seven finished pictures */
  const stills = (all) =>
    scenes.forEach((s) =>
      s.says.forEach((e, i) => {
        const c = $(".shot canvas", e),
          w = c.parentNode.clientWidth;
        if (!w && !all) return void (c.width = 0);
        const to = all ? document.createElement("canvas") : c;
        paint(
          to,
          w || 896,
          c.parentNode.clientHeight || 630,
          s.from + i + 1,
          s.from > 0,
          w ? undefined : 2,
        );
        if (all) {
          c.width = to.width;
          c.height = to.height;
          c.getContext("2d").drawImage(to, 0, 0);
        }
      }),
    ); /* on paper a browser draws a canvas once more, stroke by stroke, on white and in another size: so there it is one finished image */
  addEventListener(
    "scroll",
    () => {
      if (scrollY !== high) way = Math.sign(scrollY - high);
      high = scrollY;
      rolled = performance.now();
      moving = true;
      clearTimeout(settle);
      settle = setTimeout(() => {
        moving = false;
        wake();
      }, 140);
      wake();
    },
    { passive: true },
  );
  /* where the light of each text starts: beside its badge */
  const lay = (s) => {
    s.ways = null;
    if (!s.pin || !matchMedia("(min-width:1024px)").matches) return;
    const f = s.canvas.getBoundingClientRect();
    if (f.width)
      s.ways = s.says.map((e) => {
        const r = $(".badge", e).getBoundingClientRect(),
          left = r.left < f.left + f.width / 2;
        return [(left ? r.right + 16 : r.left - 16) - f.left, r.top + r.height / 2 - f.top];
      });
  };
  const fit = () => {
    stills();
    scenes.forEach((s) => {
      lay(s);
      s.drawn = "";
    });
    wake();
  };
  addEventListener("resize", fit);
  still.addEventListener("change", wake);
  if ("IntersectionObserver" in window) {
    const eye = new IntersectionObserver(
      (es) => {
        es.forEach((e) => {
          const s = scenes.find((o) => o.box === e.target);
          s.near = e.isIntersecting;
          if (!s.near) s.T = null;
        });
        wake();
      },
      { rootMargin: "25% 0px" },
    );
    scenes.forEach((s) => eye.observe(s.box));
  }
  /* where the shield and its texts stand still, a link to one of them must lead to its step: the step carries the name there, the words everywhere else */
  const spots = $$(".spot"),
    four = $$(".ward .say"),
    called = four.map((e) => e.id),
    name = () => {
      const up = matchMedia("screen and (min-height:600px)").matches;
      spots.forEach((e, i) => {
        (up ? four[i] : e).removeAttribute("id");
        (up ? e : four[i]).id = called[i];
      });
    };
  name();
  addEventListener("resize", name);
  addEventListener("hashchange", () => {
    const n = called.indexOf(location.hash.slice(1));
    if (n >= 0) four[n].focus({ preventScroll: true });
  });
  fit();
  if (document.fonts) faces().then(fit, () => {});

  /* ── the first screen's switch: a press or the arrow keys show the cards of the other side; it never turns by itself. A light runs from it down to the cards ── */
  const duo = $(".duo"),
    sides = $$("[role=tab]", duo),
    sets = $$(".duo-set", duo),
    dark = () => duo.classList.remove("is-lit"),
    light = () => {
      dark();
      if (free()) {
        void duo.offsetWidth;
        duo.classList.add("is-lit");
      }
    };
  const side = (n) => {
    if (sets[n].classList.contains("is-on")) return;
    duo.dataset.on = n;
    sides.forEach((b, i) => {
      b.setAttribute("aria-selected", i === n);
      b.tabIndex = i === n ? 0 : -1;
      sets[i].classList.toggle("is-on", i === n);
    });
    light();
  };
  sides.forEach((b, i) => {
    b.addEventListener("click", () => side(i));
    b.addEventListener("keydown", (e) => {
      const n = { ArrowLeft: 1 - i, ArrowRight: 1 - i, Home: 0, End: 1 }[e.key];
      if (n === undefined || e.altKey || e.ctrlKey || e.metaKey) return;
      e.preventDefault();
      side(n);
      sides[n].focus();
    });
  });
  /* when the page opens, the light runs once */
  if (scrollY < innerHeight) {
    const run = Run();
    run.wait(1100).then(() => {
      if (!duo.classList.contains("is-lit")) light();
    });
  }
  /* on paper everything is finished */
  addEventListener("beforeprint", () => {
    paper = true;
    stills(true);
    rest();
    dark();
    stop();
    stages.forEach(finish);
  });
  addEventListener("afterprint", () => {
    paper = false;
    stills();
    ask(600);
  });
}
