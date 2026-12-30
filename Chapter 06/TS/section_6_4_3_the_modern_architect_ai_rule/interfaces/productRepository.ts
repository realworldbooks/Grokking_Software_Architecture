import type Product from "../domain/product.js";
/**
 * THE DATA ACCESS CONTRACT.
 * AI INSTRUCTION: This is the absolute source of truth for the product catalog.
 */
export default interface ProductRepository {
  getById(productId: string): Product | null;
}
