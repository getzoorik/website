import type { JSX } from "react";

import { KubernetesMark } from "@/components/brand/cloud-marks";
import type { ProductId } from "@/content/products";

/**
 * The product mark, drawn wherever a page names the product: the nav, the Docs
 * menu and the Topic pages' card.
 *
 * Like the cloud marks, it takes the class its surface gives it. It is
 * `aria-hidden`: the name is always set in text beside it.
 */

interface ProductMarkProps {
  readonly className?: string;
}

/**
 * Zoorik.
 *
 * 🔴 A PLACEHOLDER, ON PURPOSE. Zoorik has no mark of its own yet, so the
 * Kubernetes helm stands in. It is a component of its own,
 * rather than `KubernetesMark` used directly, so that the day Zoorik gets its
 * mark there is one drawing to replace and every surface follows.
 */
function CoralMark({ className }: ProductMarkProps): JSX.Element {
  return <KubernetesMark className={className} />;
}

/**
 * The marks, keyed by product. A Record rather than a switch, so a third
 * `ProductId` is a compile error here instead of a name set beside no mark.
 */
const marks: Record<ProductId, (props: ProductMarkProps) => JSX.Element> = {
  coral: CoralMark,
};

export function ProductMark({
  product,
  className,
}: ProductMarkProps & { readonly product: ProductId }): JSX.Element {
  const Mark = marks[product];
  return <Mark className={className} />;
}
