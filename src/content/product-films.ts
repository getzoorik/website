/**
 * Amoeba's 2-minute film, on /amoeba.
 *
 * It is on YouTube, and each chapter opens the film at its second. The file is over
 * Cloudflare's 25 MiB limit for a static file, so the site cannot serve it itself.
 * 🔴 A film whose `url` is null draws no film band, so a page never leads to a film
 * that is not there.
 *
 * The poster is the film's white YouTube thumbnail, byte for byte.
 */

/** A chapter: where it starts, in seconds, and its name, as the narration has them. */
export interface FilmChapter {
  readonly at: number;
  readonly label: string;
}

export interface ProductFilm {
  /** The film on YouTube; null draws no band (a film not uploaded yet). */
  readonly url: string | null;
  /** The band's h2; the product's name in it is kept out of translation. */
  readonly title: string;
  /** "m:ss", in the line under the film ("Watch the 2:12 film on YouTube"); its
   *  minutes name the film ("the 2-minute film"). */
  readonly length: string;
  /** 1920×1080, from `public/films/`. */
  readonly poster: string;
  readonly chapters: readonly FilmChapter[];
}

/** The channel the site already lists: the organisation's `sameAs` (`socialProfiles`). */
export const youtubeChannel = "https://www.youtube.com/@getzoorik";

/** The words of the film band. */
export const filmWords = {
  /** The poster's name, around the film's minutes. */
  poster: (minutes: string, product: string) =>
    `Watch the ${minutes}-minute ${product} film on YouTube (opens in a new tab)`,
  /** Over a film that started muted: its sound on, in place. */
  sound: "Turn on sound",
  /** The player's title, once it takes the poster's place. */
  player: (minutes: string, product: string) =>
    `${product}: the ${minutes}-minute film, on YouTube`,
  chapters: "Chapters of the film",
  /** The line under the film: the film on YouTube at its length, then the channel. */
  youtube: (length: string) => `Watch the ${length} film on YouTube`,
  between: " · ",
  more: "More films on",
  channel: "our YouTube channel",
} as const;

/* Each chapter starts where the narration does, and at least 10 seconds after
   the one before it, as YouTube chapters need. */
export const amoebaFilm: ProductFilm = {
  url: "https://youtu.be/H221xeryon4",
  title: "See Amoeba at work",
  length: "2:12",
  poster: "/films/amoeba-film-thumbnail-white.jpg",
  chapters: [
    { at: 0, label: "Connect your cloud" },
    { at: 15, label: "Onboard VMs" },
    { at: 35, label: "Dashboard and disks" },
    { at: 50, label: "The pool" },
    { at: 78, label: "Autopilot" },
    { at: 98, label: "Operations and Impact" },
    { at: 112, label: "Settings" },
  ],
};
