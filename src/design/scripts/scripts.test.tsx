import { renderToStaticMarkup } from "react-dom/server";
import type { ReactElement } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import EventsPage from "@/app/(design)/(pages)/events/page";
import LoginPage from "@/app/(design)/login/page";
import { Code, Film, Questions } from "@/design/kit";
import { signInWith } from "@/design/links";

import { start as startEvents } from "./events";
import { startFilm } from "./film";
import { start as startPage } from "./page";
import { start as startSignIn } from "./sign-in";

/** The page as it is sent, before any script has run. */
const show = (page: ReactElement): void => {
  document.body.innerHTML = `<header class="bar"><nav class="nav"></nav><button class="bar-menu"></button><div id="drawer"></div></header>${renderToStaticMarkup(page)}`;
};
const $ = (selector: string) => document.querySelector<HTMLElement>(selector)!;
const $$ = (selector: string) => [...document.querySelectorAll<HTMLElement>(selector)];

beforeEach(() => {
  vi.useFakeTimers();
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      observe(): void {}
    },
  );
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  document.body.innerHTML = "";
});

describe("the events page", () => {
  const markup = renderToStaticMarkup(<EventsPage />);
  const page = markup.slice(markup.indexOf("<main"), markup.indexOf("</main>") + 7);
  const on = (day: string) => {
    vi.setSystemTime(new Date(`${day}T12:00:00`));
    document.body.innerHTML = page;
    startEvents();
  };
  const rows = () => $$(".lines [data-until]");

  it("gives every event the last day its date names", () => {
    document.body.innerHTML = page;
    const months = "January February March April May June July August September October November";
    for (const row of rows()) {
      const [, day, month] = /(?:(\d+) )?([A-Z][a-z]+)$/.exec(
        row.querySelector(".line-left")!.textContent!.replace(/^\d+–(?=\d)/, ""),
      )!;
      const until = new Date(`${row.dataset.until}T00:00:00Z`);
      expect(months.split(" ")[until.getUTCMonth()], row.textContent!).toBe(month);
      if (day) expect(until.getUTCDate(), row.textContent!).toBe(Number(day));
    }
  });

  it("changes nothing while the next event is still to come", () => {
    on("2027-01-22");
    expect($(".events-next h2").textContent).toBe("Next: KCD Panama");
    expect(rows()).toHaveLength(39);
  });

  it("takes out what is over and brings the next event to the top", () => {
    on("2027-02-12");
    expect($(".events-day").textContent).toBe("15 February 2027");
    expect($(".events-next h2").textContent).toBe("Next: Microsoft Frontier Tour Bengaluru");
    expect($(".events-next a").getAttribute("href")).toContain("aitour.microsoft.com");
    expect($("#january")).toBeNull();
    expect(rows().every((row) => row.dataset.until! >= "2027-02-12")).toBe(true);
    expect(document.body.textContent).not.toContain("KCD Panama");
    /* it stands at the top, not in the list as well */
    expect(rows().map((row) => row.textContent)).not.toContain("Microsoft Frontier Tour Bengaluru");
  });

  it("shows no next event when there is none", () => {
    on("2028-01-01");
    expect($(".events-next")).toBeNull();
    expect(rows()).toHaveLength(0);
  });
});

describe("a copy button", () => {
  const press = async () => {
    $(".copy").click();
    await vi.advanceTimersByTimeAsync(0);
  };
  const said = () => [$(".copy span").textContent, $("[aria-live]").textContent];
  const clipboard = (writeText: () => Promise<void>) =>
    Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true });

  it("copies the command without its $, says so aloud, and goes back to its own word", async () => {
    const write = vi.fn((text: string) => Promise.resolve(void text));
    clipboard(write as never);
    show(<Code text={"$ npx zoorik assess"} output="Report: x.pdf" />);
    startPage();
    await press();
    expect(write).toHaveBeenCalledWith("npx zoorik assess");
    expect(said()).toEqual(["Copied", "Copied"]);
    await vi.advanceTimersByTimeAsync(600);
    await press();
    await vi.advanceTimersByTimeAsync(1700);
    expect(said()).toEqual(["Copy", ""]);
  });

  it("marks the command and names the keys when the browser refuses", async () => {
    clipboard(() => Promise.reject(new Error("no")));
    show(<Code text={"$ npx zoorik assess"} />);
    startPage();
    await press();
    expect(said()[0]).toMatch(/^Press (⌘C|Ctrl\+C)$/);
    expect(getSelection()!.toString()).toContain("npx zoorik assess");
  });
});

describe("questions on paper", () => {
  it("are printed with their answers, and closed again", () => {
    show(
      <Questions
        openFirst
        items={["a", "b", "c"].map((id) => ({ id, question: id, answer: `Answer ${id}` }))}
      />,
    );
    startPage();
    const open = () => $$(".qa details").map((d) => (d as HTMLDetailsElement).open);
    expect(open()).toEqual([true, false, false]);
    window.dispatchEvent(new Event("beforeprint"));
    expect(open()).toEqual([true, true, true]);
    window.dispatchEvent(new Event("afterprint"));
    expect(open()).toEqual([true, false, false]);
  });
});

describe("the film", () => {
  beforeEach(() => {
    vi.spyOn(HTMLMediaElement.prototype, "play").mockReturnValue(new Promise(() => {}));
    vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
    show(<Film />);
    startFilm($(".bar"));
  });
  const state = () => $(".screen").dataset.film;

  it("gives the same film on YouTube when neither file comes, and keeps that when it is left", () => {
    $(".screen-play").click();
    expect(state()).toBe("loading");
    $$("source").at(-1)!.dispatchEvent(new Event("error"));
    expect(state()).toBe("failed");
    expect($(".screen-else a").getAttribute("href")).toMatch(/^https:\/\/youtu\.be\/[\w-]+$/);
    $("video").dispatchEvent(new Event("pause"));
    expect(state()).toBe("failed");
  });

  it("shows its cover and play button again when it is left before it began", () => {
    $(".screen-play").click();
    $("video").dispatchEvent(new Event("pause"));
    expect(state()).toBe("waiting");
  });
});

describe("the sign-in page", () => {
  const markup = renderToStaticMarkup(<LoginPage />);
  const sent = [signInWith.microsoft, signInWith.google];
  /* jsdom cannot leave the page */
  const stay = (event: Event) => event.preventDefault();
  beforeEach(() => {
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
    document.addEventListener("click", stay);
  });
  afterEach(() => {
    document.removeEventListener("click", stay);
    history.replaceState(null, "", "/");
  });
  const on = (query: string) => {
    history.replaceState(null, "", `/login${query}`);
    document.body.innerHTML = markup;
    document.title = "Sign in | Zoorik";
    startSignIn();
  };
  const say = () => $(".sign-say");
  const told = () => ({
    lead: say().querySelector("b")?.textContent,
    words: say().textContent,
    role: say().getAttribute("role"),
    warm: say().classList.contains("is-warm"),
    shown: !say().hidden && say().classList.contains("is-told"),
  });
  const hrefs = () => $$(".go").map((button) => button.getAttribute("href"));
  const quiet = () => {
    expect(say().hidden).toBe(true);
    expect(say().textContent).toBe("");
    expect(say().getAttribute("role")).toBeNull();
    expect(say().className).toBe("sign-say");
  };

  it.each([
    [
      "?reason=timeout&returnTo=%2Fclusters%2Fc-1%2Fnodes",
      "Your session timed out.",
      "Your session timed out. Sign in to pick up where you left off.",
      "status",
    ],
    ["?reason=signed-out", "You’re signed out.", "You’re signed out.", "status"],
    [
      "?returnTo=%2Fclusters%2Fabc%2Fworkloads%3Fns%3Dkube-system",
      "Sign in to open that page.",
      "Sign in to open that page.",
      "status",
    ],
    [
      "?error=unauthenticated",
      "Sign-in didn’t complete.",
      "Sign-in didn’t complete. Nothing changed — try again.",
      "alert",
    ],
  ])("says why the reader is here for %s", (query, lead, words, role) => {
    on(query);
    expect(told()).toEqual({ lead, words, role, warm: role === "alert", shown: true });
    expect(document.title).toBe(`${lead.slice(0, -1)} | Zoorik`);
  });

  it.each(["?error=anything", "?error=%3Cb%3Ex%3C%2Fb%3E", "?error=&reason=timeout"])(
    "says only that sign-in did not complete for %s",
    (query) => {
      on(query);
      expect(told().words).toBe("Sign-in didn’t complete. Nothing changed — try again.");
      expect(say().querySelectorAll("*")).toHaveLength(1);
    },
  );

  it.each(["", "?reason=later&returnTo=%2Fclusters%2Fabc", "?returnTo=%2F", "?face=failed"])(
    "says nothing for %s",
    (query) => {
      on(query);
      quiet();
      expect(document.title).toBe("Sign in | Zoorik");
    },
  );

  it("prints nothing from the address", () => {
    for (const query of [
      "?error=anything",
      "?reason=nap%20time",
      "?returnTo=%2Fclusters%2Fabc%2Fworkloads%3Fns%3Dkube-system",
    ]) {
      on(query);
      for (const value of ["anything", "nap time", "workloads", "kube-system"])
        expect(document.body.textContent).not.toContain(value);
    }
  });

  it("brings the reader back to the page they asked for", () => {
    on("?reason=timeout&returnTo=%2Fclusters%2Fabc%2Fworkloads%3Fns%3Dkube-system");
    expect(hrefs()).toEqual(
      sent.map((href) => `${href}&returnTo=%2Fclusters%2Fabc%2Fworkloads%3Fns%3Dkube-system`),
    );
    const longest = `/${"a".repeat(511)}`;
    on(`?returnTo=${encodeURIComponent(longest)}`);
    expect(hrefs()).toEqual(sent.map((href) => `${href}&returnTo=%2F${"a".repeat(511)}`));
  });

  it.each([
    { name: "another site", target: "https://evil.example" },
    { name: "a host without a scheme", target: "//evil.example" },
    { name: "a backslash", target: "/\\evil.example" },
    { name: "a colon in its first part", target: "/evil.example:8080@x" },
    { name: "a space", target: "/a b" },
    { name: "a tab", target: "/a\tb" },
    { name: "513 characters", target: `/${"a".repeat(512)}` },
  ])("never carries a page with $name", ({ target }) => {
    on(`?returnTo=${encodeURIComponent(target)}`);
    expect(hrefs()).toEqual(sent);
    quiet();
  });

  it("hides the message when a button is pressed, and shows it again when the reader comes back", () => {
    on("?reason=timeout");
    $$(".go")[0].click();
    quiet();
    window.dispatchEvent(new PageTransitionEvent("pageshow", { persisted: true }));
    expect(told()).toMatchObject({ lead: "Your session timed out.", shown: true });
    expect($$(".go").map((button) => button.hasAttribute("aria-busy"))).toEqual([false, false]);
  });
});
