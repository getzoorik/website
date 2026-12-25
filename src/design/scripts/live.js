import { Cluster } from "./cluster";
import { Shield } from "./shield";
import { $, $$, faces, still } from "./tools";

export function start() {
  /* the home page's two pictures: they play once, when they come into view, and stand finished everywhere else */
  const lives = $$("[data-live]");
  if (lives.length) {
    Shield.shape($("#shield").getAttribute("d"));
    lives.forEach((box) => {
      const c = $("canvas", box),
        sec = box.dataset.live === "security",
        a = +box.dataset.start,
        z = +box.dataset.end;
      let T = still.matches ? z : a,
        went = still.matches;
      const put = () => {
        const w = box.clientWidth,
          h = box.clientHeight;
        if (w) (sec ? Shield : Cluster).put(c, w, h, T);
      };
      put();
      addEventListener("resize", put);
      if (document.fonts) faces().then(put, () => {});
      const go = () => {
        if (went) return;
        went = true;
        let last = 0,
          wait = 350;
        const tick = (t) => {
          const d = last ? Math.min(50, t - last) : 0;
          last = t;
          if (wait > 0) wait -= d;
          else T = Math.min(z, T + d / 1900);
          put();
          if (T < z && !still.matches) requestAnimationFrame(tick);
          else {
            T = z;
            put();
          }
        };
        requestAnimationFrame(tick);
      };
      if ("IntersectionObserver" in window)
        new IntersectionObserver(
          (es, eye) => {
            if (es[0].intersectionRatio >= 0.55) {
              eye.disconnect();
              go();
            }
          },
          { threshold: [0.55] },
        ).observe(box);
      else {
        T = z;
        put();
      }
      addEventListener("beforeprint", () => {
        T = z;
        went = true;
        put();
      });
    });
  }
}
