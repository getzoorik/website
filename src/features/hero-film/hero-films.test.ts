import { describe, expect, it } from "vitest";

import {
  heroFilm,
  heroFilmGround,
  heroFilmLargest,
  heroFilmOrigin,
  heroFilmPoster,
  type HeroFilmFormat,
  type HeroFilmSize,
} from "@/features/hero-film/hero-films";

/** The hero's film as hosted: the R2 bucket's folder on media.zoorik.com. */
const FOLDER = "https://media.zoorik.com/hero-films/";

const SIZES: readonly HeroFilmSize[] = [1080, 1440, 2160];
const FORMATS: readonly HeroFilmFormat[] = ["av1", "hevc", "h264"];

/** What the bucket holds under /hero-films/ for the film. */
const inBucket = [
  "hero-datagrid-2160-av1.mp4",
  "hero-datagrid-2160-hevc.mp4",
  "hero-datagrid-1440-av1.mp4",
  "hero-datagrid-1440-hevc.mp4",
  "hero-datagrid-1440.mp4",
  "hero-datagrid-1080-av1.mp4",
  "hero-datagrid-1080-hevc.mp4",
  "hero-datagrid-1080.mp4",
  "hero-datagrid-poster-2160.jpg",
  "hero-datagrid-poster-1440.jpg",
  "hero-datagrid-poster-1080.jpg",
].map((name) => FOLDER + name);

/** Every file the code names: each format at each size it is made in, and each poster. */
const named = [
  ...FORMATS.flatMap((format) =>
    SIZES.filter((size) => size <= heroFilmLargest[format]).map((size) => heroFilm(size, format)),
  ),
  ...SIZES.map((size) => heroFilmPoster(size)),
];

describe("the hero's film", () => {
  it("is served from media.zoorik.com", () => {
    expect(heroFilmOrigin).toBe("https://media.zoorik.com");
  });

  it("is the full set: AV1 and HEVC at every size, H.264 at 1440 and 1080, and three posters", () => {
    expect(heroFilmLargest).toEqual({ av1: 2160, hevc: 2160, h264: 1440 });
    expect(named.sort()).toEqual(inBucket.sort());
  });

  it("stands on its own sky", () => {
    expect(heroFilmGround).toBe("#000817");
  });
});
