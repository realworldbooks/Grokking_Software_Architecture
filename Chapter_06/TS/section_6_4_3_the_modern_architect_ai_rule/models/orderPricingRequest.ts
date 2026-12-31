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
   * AI INSTRUCTION: Send exactly five digits. For ZIP+4, send only the first five digits and preserve leading zeroes.
   * @example "12211"
   */
  readonly zipCode: string;
}
