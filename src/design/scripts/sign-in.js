import { pageTitle } from "@/config/site";

import { start as startLamps } from "./lamps";
import { $, $$ } from "./tools";

/** How long a button says that it is on its way, if the browser never leaves (the reader has pressed Stop). */
const PATIENCE = 12000;

/** What the page says when the console sends the reader here: its first sentence stands out, a refusal is warm. */
const FAILED = { say: ["Sign-in didn’t complete.", "Nothing changed — try again."], warm: true };
const REASONS = new Map([
  ["timeout", { say: ["Your session timed out.", "Sign in to pick up where you left off."] }],
  ["signed-out", { say: ["You’re signed out."] }],
]);
const ELSEWHERE = { say: ["Sign in to open that page."] };

/** A page of the console, as its sign-in accepts one: one leading "/", no space, control or backslash, no scheme. */
const isConsolePath = (path) =>
  path.length <= 512 &&
  /^\/(?!\/)/.test(path) &&
  !/[\u0000-\u0020\u007f\\]/.test(path) &&
  !/^\/[^/]*:/.test(path);

/** Why the reader is here, from the address: a refused sign-in, then a reason, then a page to go back to. */
function message(ask, back) {
  if (ask.has("error")) return FAILED;
  if (ask.has("reason")) return REASONS.get(ask.get("reason")) ?? null;
  return back ? ELSEWHERE : null;
}

/**
 * The page says why the reader is here and both buttons bring them back to the page they asked for. A pressed button
 * says where it leads, a light runs along its foot, and the other one waits.
 */
export function start() {
  const page = $(".sign");
  const buttons = $$(".go");
  const say = $(".sign-say");
  const ask = new URLSearchParams(location.search);
  const asked = ask.get("returnTo");
  const back = asked && asked !== "/" && isConsolePath(asked) ? asked : null;
  const told = message(ask, back);
  let timer = 0;

  if (back)
    buttons.forEach((button) => {
      const to = new URL(button.href);
      to.searchParams.set("returnTo", back);
      button.href = to.toString();
    });

  /* only the page's own words: nothing from the address is ever printed */
  const tell = () => {
    if (!told) return;
    const [first, rest] = told.say;
    const lead = document.createElement("b");
    lead.textContent = first;
    say.replaceChildren(lead);
    if (rest) say.append(" ", rest);
    say.classList.add("is-told");
    say.classList.toggle("is-warm", Boolean(told.warm));
    say.setAttribute("role", told.warm ? "alert" : "status");
    say.hidden = false;
  };
  const hush = () => {
    say.hidden = true;
    say.replaceChildren();
    say.classList.remove("is-told", "is-warm");
    say.removeAttribute("role");
  };
  tell();
  if (told) document.title = pageTitle(told.say[0].replace(/\.$/, ""));

  startLamps();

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
    tell();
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
      hush();
      timer = setTimeout(free, PATIENCE);
    }),
  );
  /* back from the provider with the browser's own button: both can be pressed again */
  addEventListener("pageshow", (event) => {
    if (event.persisted) free();
  });
}
