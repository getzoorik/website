import { start as startLamps } from "./lamps";
import { $, $$ } from "./tools";

/** How long a button says that it is on its way, if the browser never leaves (the reader has pressed Stop). */
const PATIENCE = 12000;

/** A pressed button says where it leads, a light runs along its foot, and the other one waits. */
export function start() {
  startLamps();

  const page = $(".sign");
  const buttons = $$(".go");
  let timer = 0;

  const label = (button, text) => {
    $("span", button).textContent = text;
  };
  const free = () => {
    clearTimeout(timer);
    page.classList.remove("is-going");
    buttons.forEach((button) => {
      button.removeAttribute("aria-busy");
      button.removeAttribute("aria-disabled");
      label(button, `Sign in with ${button.dataset.name}`);
    });
  };

  buttons.forEach((button) =>
    button.addEventListener("click", (event) => {
      /* opened in another tab: this page stays as it is */
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (page.classList.contains("is-going")) return event.preventDefault();
      page.classList.add("is-going");
      buttons.forEach((other) =>
        other.setAttribute(other === button ? "aria-busy" : "aria-disabled", "true"),
      );
      label(button, `Redirecting to ${button.dataset.name}…`);
      timer = setTimeout(free, PATIENCE);
    }),
  );
  /* back from the provider with the browser's own button: both can be pressed again */
  addEventListener("pageshow", (event) => {
    if (event.persisted) free();
  });
}
