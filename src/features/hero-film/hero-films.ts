/**
 * The data grid film behind /amoeba's hero, and its posters, by size and format
 * (Adobe Stock 1976857782, Infi Studio, Enhanced licence). The files are already
 * `faststart`, with no sound track, and the film loops by itself through a 2 s
 * crossfade.
 *
 * ─── WHERE THEY ARE: media.zoorik.com, NOT public/ ─────────────────────────
 * Every file sits in the Cloudflare R2 bucket `zoorik-media`, served on
 * https://media.zoorik.com under `/hero-films/`; a new cut gets a new file
 * name, as each is cached for a month. Not in `public/`, for two reasons: the
 * site's Workers static assets refuse any file over 25 MiB, and some of these
 * are over it; and the footage is third-party, under licence, so it must not
 * sit as files in this public, Apache-licensed repository.
 *
 * ─── THE FULL SET ──────────────────────────────────────────────────────────
 * Three sizes (1080, 1440, 2160) and three formats: AV1 and HEVC at every
 * size, H.264 up to 1440 (`heroFilmLargest`), so 8 films; and a poster at each
 * size, which is what a reader who asked for less motion sees in the film's
 * place. H.264 takes no suffix: `hero-datagrid-1440.mp4`.
 */
export type HeroFilmSize = 1080 | 1440 | 2160;
export type HeroFilmFormat = "av1" | "hevc" | "h264";

/** The bucket's origin, which the page also preconnects to. */
export const heroFilmOrigin = "https://media.zoorik.com";

/** The largest size each format is made in: the H.264 film stops at 1440. */
export const heroFilmLargest: Readonly<Record<HeroFilmFormat, HeroFilmSize>> = {
  av1: 2160,
  hevc: 2160,
  h264: 1440,
};

/** What every file starts with. */
export const heroFilmBase = `${heroFilmOrigin}/hero-films/hero-datagrid-`;

/** The film's file at one size, in one format. */
export function heroFilm(size: HeroFilmSize, format: HeroFilmFormat): string {
  return `${heroFilmBase}${size}${format === "h264" ? "" : `-${format}`}.mp4`;
}

/** The film's poster at one size. */
export function heroFilmPoster(size: HeroFilmSize): string {
  return `${heroFilmBase}poster-${size}.jpg`;
}

/** The film's sky: the video's own ground while it loads. */
export const heroFilmGround = "#000817";
