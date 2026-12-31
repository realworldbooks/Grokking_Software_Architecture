/**
 * THE DOMAIN MODEL (Entity).
 * Represents the internal business reality (e.g., a Database Table).
 */
class Product {
  readonly id: string;
  readonly name: string;
  readonly isDigital: boolean;
  readonly weightInLbs: number;
  readonly price: number;

  constructor(id: string, name: string, isDigital: boolean, weightInLbs: number, price: number) {
    this.id = id;
    this.name = name;
    this.isDigital = isDigital;
    this.weightInLbs = weightInLbs;
    this.price = price;
  }
}

export default Product;
