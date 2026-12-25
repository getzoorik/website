import { startBar } from "./bar";
import { $, $$, root } from "./tools";

/** What the pieces of a page need: copy buttons, switches, filters, the list beside a long text. */
export function start() {
  startBar();

  /* a command is copied without its $. Where the browser refuses, it is marked, and the reader's own keys copy it */
  $$(".copy").forEach((button) => {
    const box = button.closest(".code"),
      name = $("span", button),
      aloud = $("[aria-live]", box),
      first = name.textContent;
    let timer = 0;
    const tell = (words, ms) => {
      clearTimeout(timer);
      name.textContent = aloud.textContent = words;
      button.dataset.said = "";
      timer = setTimeout(() => {
        name.textContent = first;
        aloud.textContent = "";
        delete button.dataset.said;
      }, ms);
    };
    button.addEventListener("click", () => {
      const command = $("pre", box).cloneNode(true);
      $$("i", command).forEach((e) => e.remove());
      const copied = navigator.clipboard
        ? navigator.clipboard.writeText(command.textContent)
        : Promise.reject();
      copied.then(
        () => {
          tell("Copied", 1600);
          /* the one name the privacy policy says we count: that the command was copied, not what it was */
          if (location.pathname === "/assessment")
            window.clarity?.("event", "assessment_command_copied");
        },
        () => {
          getSelection().selectAllChildren($("pre", box));
          tell(/Mac|iP/.test(navigator.platform) ? "Press ⌘C" : "Press Ctrl+C", 6000);
        },
      );
    });
  });

  /* a switch between systems: the reader's own stands first; a press or the arrow keys change it */
  const own = /Win/.test(navigator.platform)
    ? "windows"
    : /Linux/.test(navigator.platform) && !/Android/.test(navigator.userAgent)
      ? "linux"
      : "mac";
  $$(".systems").forEach((box) => {
    const t = $$("[role=tab]", box),
      set = (os) => {
        t.forEach((b) => {
          const on = b.dataset.os === os;
          b.setAttribute("aria-selected", on);
          b.tabIndex = on ? 0 : -1;
        });
        $$("[role=tabpanel]", box).forEach((p) => {
          p.hidden = p.dataset.os !== os;
        });
      };
    set(own);
    t.forEach((b, i) => {
      b.addEventListener("click", () => set(b.dataset.os));
      b.addEventListener("keydown", (e) => {
        const n = { ArrowLeft: i - 1, ArrowRight: i + 1, Home: 0, End: t.length - 1 }[e.key];
        if (n === undefined || e.altKey || e.ctrlKey || e.metaKey) return;
        e.preventDefault();
        const to = t[(n + t.length) % t.length];
        set(to.dataset.os);
        to.focus();
      });
    });
  });

  /* a filter: what is not in the picked group is hidden, and a group without anything left goes with it */
  $$(".names[role=group]").forEach((box) => {
    const b = $$("button", box);
    b.forEach((e) =>
      e.addEventListener("click", () => {
        b.forEach((o) => o.setAttribute("aria-pressed", o === e));
        const want = e.dataset.pick;
        $$("[data-in]").forEach((x) => {
          x.hidden = !!want && !x.dataset.in.split(" ").includes(want);
        });
        $$("[data-group]").forEach((g) => {
          g.hidden = !$$("[data-in]", g).some((x) => !x.hidden);
        });
      }),
    );
  });

  /* the list beside a long text follows the reader; on a narrow screen it is closed */
  {
    const list = $(".toc details"),
      on = $$(".toc a"),
      to = on.map((a) => document.getElementById(a.hash.slice(1)));
    if (list) {
      const wide = matchMedia("(min-width:1024px)"),
        fit = () => {
          list.open = wide.matches;
        };
      fit();
      wide.addEventListener("change", fit);
      on.forEach((a) =>
        a.addEventListener("click", () => {
          if (!wide.matches) list.open = false;
        }),
      );
      let was = -1;
      const follow = () => {
        let n = 0;
        to.forEach((e, i) => {
          if (e && e.getBoundingClientRect().top < innerHeight * 0.34) n = i;
        });
        if (innerHeight + scrollY > root.scrollHeight - 4) n = to.length - 1;
        if (n === was) return;
        was = n;
        on.forEach((a, i) => {
          a.classList.toggle("is-on", i === n);
          if (i === n) a.setAttribute("aria-current", "true");
          else a.removeAttribute("aria-current");
        });
        if (wide.matches) {
          const r = on[n],
            d = list;
          if (r.offsetTop < d.scrollTop + 40 || r.offsetTop > d.scrollTop + d.clientHeight - 60)
            d.scrollTop = r.offsetTop - d.clientHeight / 2;
        }
      };
      addEventListener("scroll", follow, { passive: true });
      addEventListener("resize", follow);
      follow();
    }
  }

  /* on paper every answer is open */
  let closed = [];
  addEventListener("beforeprint", () => {
    closed = $$(".qa details:not([open])");
    closed.forEach((d) => {
      d.open = true;
    });
  });
  addEventListener("afterprint", () => {
    closed.forEach((d) => {
      d.open = false;
    });
  });

  /* a question that is linked opens */
  const opened = () => {
    let e = null;
    try {
      e = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    } catch {}
    if (e && e.tagName === "DETAILS") {
      e.open = true;
      e.scrollIntoView();
    }
  };
  opened();
  addEventListener("hashchange", opened);
}
