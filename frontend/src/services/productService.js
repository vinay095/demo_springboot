/**
 * productService.js
 *
 * All product-related data fetching is centralised here.
 *
 * CURRENT: returns mock data synchronously wrapped in resolved promises
 *          so the call sites are already async/await compatible.
 *
 * TO SWITCH TO SPRING BOOT:
 *   Replace the mock implementations with real fetch calls, e.g.:
 *
 *   export const getProducts = () =>
 *     fetch('/api/products').then(r => r.json());
 *
 *   export const getProductById = (id) =>
 *     fetch(`/api/products/${id}`).then(r => r.json());
 *
 *   No changes needed in any page or component.
 */

import mockProducts from "../data/mockProducts";

export const getProducts = async () => {
  return mockProducts;
};

export const getProductById = async (id) => {
  const product = mockProducts.find((p) => p.id === Number(id));
  if (!product) throw new Error(`Product with id ${id} not found`);
  return product;
};
