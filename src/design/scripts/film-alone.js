import { startFilm } from "./film";
import { $ } from "./tools";

/** The film on a page without chapters. */
export function start() {
  startFilm($(".bar"));
}
