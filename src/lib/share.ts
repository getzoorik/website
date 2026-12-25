/** A share of a scale as a CSS length ("40.00%"), for the bars of a chart. */
export function share(value: number, of: number): string {
  return `${((value / of) * 100).toFixed(2)}%`;
}
