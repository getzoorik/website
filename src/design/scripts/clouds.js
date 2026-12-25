import { $ } from "./tools";

export function start() {
  {
    const first = $(".terraform-clouds [role=tab]");
    if (first) first.click();
  } /* the kit's switch looks for the reader's system; here the first cloud stands open */
}
