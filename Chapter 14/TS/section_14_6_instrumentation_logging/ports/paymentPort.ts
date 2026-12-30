/**
 * Outbound port definition for third-party billing interactions.
 * Decouples core processing execution from concrete network clients.
 *
 * Book listing: com.ecommerce.order.ports.PaymentPort — Listing 14.1
 */

/**
 * PaymentPort defines the boundary contract.
 * In TypeScript, this is expressed as a structural interface:
 * any object with a `process(amount)` method satisfies the port.
 */
export interface PaymentPort {
  /**
   * Process a payment for the given amount.
   * @param amount - The payment amount.
   * @returns True if payment succeeded.
   */
  process(amount: number): boolean;
}
