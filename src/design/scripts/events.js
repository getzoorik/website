import { $, $$ } from "./tools";

/** The events page is built once and read for months: what is over leaves it, and the next event comes to the top. */
export function start() {
  const now = new Date();
  const today = [now.getFullYear(), now.getMonth() + 1, now.getDate()]
    .map((n) => String(n).padStart(2, "0"))
    .join("-");
  const over = (event) => event.dataset.until < today;
  const tidy = () =>
    $$("[data-group]").forEach((month) => {
      if (!$("[data-until]", month)) month.remove();
    });

  $$(".lines [data-until]")
    .filter(over)
    .forEach((row) => row.remove());
  tidy();

  const next = $(".events-next");
  if (!over(next)) return;
  const row = $(".lines [data-until]");
  if (!row) {
    next.closest(".thing").remove();
    return;
  }
  const [title, text] = $(".line-say", row).children;
  $(".events-day", next).textContent =
    `${$(".line-left", row).textContent} ${row.dataset.until.slice(0, 4)}`;
  $("h2", next).textContent = `Next: ${title.textContent}`;
  $("h2 + p", next).textContent = text.textContent;
  $("a.more", next).href = $("a", row).href;
  row.remove();
  tidy();
}
