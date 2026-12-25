import { amoebaGuide } from "@/content/amoeba-guide";
import { GuidePage } from "@/features/doc-rows/guide-rows";

/**
 * `/amoeba-guide`, the Amoeba product guide on the web, drawn from
 * `src/content/amoeba-guide.ts` in the FAQ's layout (`GuidePage`).
 */
export function AmoebaGuide(): React.JSX.Element {
  return <GuidePage guide={amoebaGuide} product="amoeba" />;
}
