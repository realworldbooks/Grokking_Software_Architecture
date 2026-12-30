import type ProductRepository from "../interfaces/productRepository.js";
import Product from "../domain/product.js";

class ProductRepositoryImpl implements ProductRepository {
  private readonly _productDatabase: Record<string, Product>;

  constructor() {
    this._productDatabase = {
      "WIDGET-99": new Product("WIDGET-99", "Standard Widget", false, 5.0, 19.99),
      "WIDGET-HEAVY": new Product("WIDGET-HEAVY", "Anvil", false, 50.0, 99.99),
      "DIGITAL-EBOOK-01": new Product("DIGITAL-EBOOK-01", "Architecture PDF", true, 0, 29.99),
    };
  }

  getById(productId: string) {
    return this._productDatabase[productId] || null;
  }
}

export default ProductRepositoryImpl;
