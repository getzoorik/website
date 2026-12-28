import { $, $$ } from "./tools";

/** The film and its chapters. */
export function startFilm(bar) {
  /* ── the film waits for a press; it stops when it is left ── */
  {
    const box = $(".screen"),
      film = $("video", box),
      marks = $$(".chapters button"),
      from = marks.map((b) => +b.dataset.at);
    let want = -1;
    const say = (s) => {
        box.dataset.film = s;
      },
      light = (n) =>
        marks.forEach((b, i) => {
          b.classList.toggle("is-on", i === n);
          if (i === n) b.setAttribute("aria-current", "true");
          else b.removeAttribute("aria-current");
        });
    const at = () => {
        const t = film.currentTime;
        let n = -1;
        from.forEach((a, i) => {
          if (t >= a - 0.05) n = i;
        });
        light(n);
      },
      play = () => {
        film.controls = true;
        if (film.readyState < 3 && box.dataset.film === "waiting") say("loading");
        film.play().catch(() => {
          if (box.dataset.film === "loading") {
            film.controls = false;
            say("waiting");
          }
        });
      };
    const seek = (t) => {
      if (film.readyState) film.currentTime = t;
      else want = t;
    };
    /* neither file came: the same film on YouTube, at the chapter that was asked for */
    const failed = () => {
      film.controls = false;
      const link = $(".screen-else a", box);
      link.href = link.href.split("?")[0] + (want > 0 ? `?t=${Math.floor(want)}` : "");
      say("failed");
    };
    $$("source", film).at(-1).addEventListener("error", failed);
    film.addEventListener("error", failed);
    film.controls = false;
    film.addEventListener("loadedmetadata", () => {
      if (want >= 0) film.currentTime = want;
      want = -1;
    });
    film.addEventListener("playing", () => {
      say("playing");
      at();
    });
    film.addEventListener("pause", () => {
      const now = box.dataset.film;
      if (film.ended || now === "failed") return;
      /* left before it began: the cover and the play button are back */
      if (now === "loading") film.controls = false;
      say(now === "loading" ? "waiting" : "paused");
    });
    film.addEventListener("timeupdate", () => {
      if (!film.paused) at();
    });
    film.addEventListener("ended", () => {
      film.controls = false;
      film.currentTime = 0;
      say("waiting");
      light(-1);
    });
    $(".screen-play", box).addEventListener("click", () => {
      play();
      film.focus({ preventScroll: true });
    });
    marks.forEach((b, i) =>
      b.addEventListener("click", () => {
        seek(from[i]);
        light(i);
        if (box.dataset.film === "failed") failed();
        else play();
        if (box.getBoundingClientRect().top < bar.offsetHeight)
          box.scrollIntoView({ block: "start" });
      }),
    );
    new IntersectionObserver((es) => {
      if (
        !es[0].isIntersecting &&
        !document.fullscreenElement &&
        !film.webkitDisplayingFullscreen &&
        document.pictureInPictureElement !== film
      )
        film.pause();
    }).observe(box);
  }
}
