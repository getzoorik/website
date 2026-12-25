import { PlatformMark } from "@/components/brand/platform-mark";
import { platformLabel, type Platform } from "@/content/products";

/**
 * A chip row: a muted label, then 28px capsules, each a platform's mark and name:
 * /amoeba's and the per-cloud pages' "Runs on" rows.
 *
 * A list labelled by its label, so it is heard as "Runs on, list, 4 items"
 * rather than one run-together string.
 *
 * 🔴 `role="list"` STAYS EXPLICIT. Safari drops a list's semantics once
 * `list-style:none` takes its markers away; the role puts them back.
 *
 * 🔴 `id` IS THE CALLER'S, AND UNIQUE ON ITS PAGE. It also suffixes the Azure
 * mark's gradient ids, which must be unique in the document too.
 */

interface ChipsProps {
  /** The label's id, unique on the page; the list is labelled by it. */
  readonly id: string;
  readonly label: string;
  readonly items: readonly Platform[];
}

export function Chips({ id, label, items }: ChipsProps): React.JSX.Element {
  return (
    <div className="chips">
      <span className="chips-l" id={id}>
        {label}
      </span>
      <ul className="chips-g" role="list" aria-labelledby={id}>
        {items.map((platform) => (
          <li className="chip" key={platform}>
            <PlatformMark platform={platform} idSuffix={`${id}-${platform}`} />
            {platformLabel[platform]}
          </li>
        ))}
      </ul>
    </div>
  );
}
