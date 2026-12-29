/**
 * The product, as the pages of the first design name it: its id, which keys its route and its structured data, and
 * its name, which a page translator must leave alone.
 */

export type ProductId = "coral";

export interface Product {
  readonly id: ProductId;
  readonly name: string;
}

export const products: Readonly<Record<ProductId, Product>> = {
  coral: { id: "coral", name: "Zoorik" },
};
