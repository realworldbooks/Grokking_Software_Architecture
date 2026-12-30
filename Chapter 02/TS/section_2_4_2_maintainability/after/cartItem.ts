/**
 * ARCHITECTURAL NOTE: Clean File Separation
 * By moving our data structures into their own dedicated files,
 * we make the codebase vastly easier to navigate. If another developer
 * needs to see the shape of a CartItem, they don't have to hunt through
 * business logic to find it.
 */
class CartItem {
  readonly name: string;
  readonly price: number;

  /**
   * @param name - The name to display.
   * @param price - The unit price before discounts and taxes.
   */
  constructor(name: string, price: number) {
    this.name = name;
    this.price = price;
  }
}

export default CartItem;
