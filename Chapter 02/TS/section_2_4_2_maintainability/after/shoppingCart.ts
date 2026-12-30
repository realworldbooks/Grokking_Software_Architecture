import CartItem from "./cartItem.js";

/**
 * Manages shopping cart operations.
 * ARCHITECTURAL NOTE: This "After" class is now highly focused.
 * Because the CartItem model was extracted to its own file, this file
 * only contains the pure business logic and is much easier to read.
 */
class ShoppingCart {
  // IMPROVEMENT 1: Use Named Constants
  // These are static and private to this class.
  static readonly #DISCOUNT_RATE = 0.1;
  static readonly #TAX_RATE = 0.08;

  /**
   * Single responsibility: calculating the subtotal.
   * @param items - The items used to calculate the subtotal.
   * @returns The sum of the item prices before discounts and tax.
   */
  #calculateSubtotal(items: CartItem[]) {
    return items.reduce((sum, item) => sum + item.price, 0);
  }

  /**
   * Single responsibility: applying discounts.
   * @param amount - The amount before this calculation.
   * @returns The amount after applying the discount.
   */
  #applyDiscount(amount: number) {
    return amount * (1 - ShoppingCart.#DISCOUNT_RATE);
  }

  /**
   * Single responsibility: applying tax rules.
   * @param amount - The amount before this calculation.
   * @returns The discounted amount including tax.
   */
  #addTax(amount: number) {
    return amount * (1 + ShoppingCart.#TAX_RATE);
  }

  /**
   * Processes the order for a list of cart items.
   * @param cartItems - The items in the current shopping cart.
   * @returns The order confirmation with the final total.
   */
  processOrder(cartItems: CartItem[]) {
    // IMPROVEMENT 2: Method Decomposition
    // This method now reads like a high-level summary of the business process.
    const subtotal = this.#calculateSubtotal(cartItems);
    const totalAfterDiscount = this.#applyDiscount(subtotal);
    const finalTotal = this.#addTax(totalAfterDiscount);

    return `Order processed! Your final total is $${finalTotal.toFixed(2)}`;
  }
}

export default ShoppingCart;
