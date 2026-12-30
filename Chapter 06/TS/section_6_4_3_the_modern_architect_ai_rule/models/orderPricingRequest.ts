import type CartItem from "./cartItems.js";
/**
 * The payload required to price a user's cart.
 */
export default interface OrderPricingRequest {
  /**
   * The list of items in the user's shopping cart.
   * Extract these from the user's conversation history.
   * @example [ { "productId": "WIDGET-99", "quantity": 2 }, { "productId": "DIGITAL-EBOOK-01", "quantity": 1 } ]
   */
  readonly items: readonly CartItem[];

  /**
   * The destination zip code.
   * AI INSTRUCTION: Must be exactly 5 digits. If the user provided a 9-digit zip, strip the last 4.
   * @example "12211"
   */
  readonly zipCode: string;
}
