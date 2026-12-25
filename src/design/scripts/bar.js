import { $, $$, root } from "./tools";

/** The bar, its menus and the drawer. `dark`: what else goes out when the window changes its kind. */
export function startBar(dark = () => {}) {
  /* ── the bar and its menus: a mouse opens them by resting on them, a press or a key opens them for good ── */
  const bar = $(".bar"),
    menu = $(".bar-menu"),
    drawer = $("#drawer"),
    offTop = () => bar.classList.toggle("is-off", scrollY > 8);
  addEventListener("scroll", offTop, { passive: true });
  offTop();
  const nav = $(".nav");
  let open = null,
    by = "",
    soon = 0;
  const hide = () => {
    clearTimeout(soon);
    if (!open) return;
    nav.classList.remove("is-turning");
    open.classList.remove("is-open");
    $("button", open).setAttribute("aria-expanded", "false");
    open = null;
  };
  const show = (it, how) => {
    clearTimeout(soon);
    const turn = !!open && open !== it;
    if (open !== it) hide();
    nav.classList.toggle("is-turning", turn);
    open = it;
    by = how;
    it.classList.add("is-open");
    $("button", it).setAttribute("aria-expanded", "true");
  };
  $$(".nav-i").forEach((it) => {
    it.addEventListener("pointerenter", (e) => {
      if (e.pointerType !== "mouse" || open === it) return clearTimeout(soon);
      clearTimeout(soon);
      soon = setTimeout(() => show(it, "rest"), open ? 40 : 110);
    });
    it.addEventListener("pointerleave", (e) => {
      if (e.pointerType !== "mouse") return;
      clearTimeout(soon);
      if (by === "rest") soon = setTimeout(hide, 200);
    });
    $("button", it).addEventListener("click", () => {
      if (open === it && by === "press") hide();
      else show(it, "press");
    });
  });
  /* the menus' pictures are fetched when the mouse or the keyboard first reaches the bar; until one is there, its own dark blue stands in its place, and one that did not arrive is asked for again the next time */
  const pictures = () => {
    if (innerWidth >= 1024)
      $$(".sheet-say[data-pic]").forEach((s) => {
        const im = new Image(),
          src = s.dataset.pic;
        delete s.dataset.pic;
        im.className = "sheet-pic";
        im.alt = "";
        im.src = src;
        im.decode().then(
          () => s.prepend(im),
          () => {
            s.dataset.pic = src;
          },
        );
      });
  };
  ["pointerenter", "focusin"].forEach((k) => bar.addEventListener(k, pictures));
  document.addEventListener("focusin", (e) => {
    if (open && !open.contains(e.target)) hide();
  });
  document.addEventListener("pointerdown", (e) => {
    if (open && !open.contains(e.target)) hide();
  });
  const draw = (o) => {
    menu.setAttribute("aria-expanded", o);
    drawer.hidden = !o;
    root.style.overflow = o ? "hidden" : "";
    $$("main,.foot").forEach((e) => {
      e.inert = o;
    });
  }; /* what the menu covers cannot be reached */
  menu.addEventListener("click", () => draw(drawer.hidden));
  matchMedia("(min-width:1024px)").addEventListener("change", (e) => {
    if (e.matches) draw(false);
    else hide();
    dark();
  });
  addEventListener("pagehide", () => {
    hide();
    draw(false);
  }); /* coming back, the reader finds the page, not the menu */
  addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (open) {
      const b = $("button", open);
      hide();
      b.focus();
    } else if (!drawer.hidden) {
      draw(false);
      menu.focus();
    }
  });

  return bar;
}
