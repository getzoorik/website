import { calendarUrl, contactEmail } from "@/config/site";

/**
 * Copy for the row that closes the page: the free assessment on the left, the
 * calendar on the right, in the same words on every page that draws it.
 *
 * Two cards of the same weight, each a heading, one paragraph and one button,
 * then the dark card's fine line. No periods on the two headings, as the mocks
 * draw them; the paragraphs are sentences and keep theirs.
 *
 * 🔴 THERE IS NO FORM, AND NOTHING HERE POSTS ANYWHERE. A reader who wants to
 * talk picks a time on the calendar or writes to one address; a reader who wants
 * a number runs the assessment. The site no longer calls `/api/lead`.
 */
export const assessContent = {
  assessment: {
    title: "Find your own number",
    body: "One command in your terminal. One PDF report with your estimated saving at list price.",
    /** Same tab, to `/assessment`. */
    cta: { label: "Estimate your saving" },
  },
  contact: {
    title: "Talk to the builders",
    /** Split around the name, so a page that belongs to the product names it:
     *  "…who build Coral." there, "…who build Zoorik." on every other page. The
     *  name renders with `translate="no"`. */
    body: {
      before: "Thirty minutes with the people who build ",
      after: ".",
    },
    /** The calendar. Off-site, so it opens in a new tab, says so, and ends on
     *  the external arrow. The same "Book a demo" the bar carries. */
    cta: { label: "Book a demo", href: calendarUrl },
    /** One sentence with a link inside it, split around the link. */
    fine: { before: "Or write to ", email: contactEmail },
  },
} as const;
