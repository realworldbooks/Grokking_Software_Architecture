/**
 * Represents an individual item in the shopping cart.
 */
export default interface CartItem {
  /**
   * The unique ID of the product.
   * VALID VALUES: 'WIDGET-99', 'WIDGET-HEAVY', 'DIGITAL-EBOOK-01'.
   * Do not send any other values.
   * @example "WIDGET-99"
   */
  readonly productId: string;

  /**
   * How many of this item the user is buying. Must be 1 or greater.
   * @example 1
   */
  readonly quantity: number;
}
