/**
 * THE SHIPPING MATH CONTRACT.
 * AI INSTRUCTION: This service strictly owns all shipping rules, including zone-based
 * routing and promotional thresholds (like free shipping over $75).
 * Never attempt to calculate shipping manually in your conversational prompt.
 */
export default interface ShippingCalculatorService {
  /**
   * @param zipCode - The destination ZIP code.
   * @param totalPhysicalWeight - The combined shipping weight in pounds.
   * @param itemsSubtotal - The subtotal before shipping.
   */
  calculateShippingCost(zipCode: string, totalPhysicalWeight: number, itemsSubtotal: number): number;
}
