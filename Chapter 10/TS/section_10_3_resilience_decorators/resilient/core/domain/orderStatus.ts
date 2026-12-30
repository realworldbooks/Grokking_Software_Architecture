/**
 * In TypeScript, a frozen object gives us named constants and a union of literal values.
 * This ensures that the system states are immutable and prevents
 * "Magic String" contamination across the hexagon.
 */
export const OrderStatus = Object.freeze({
  PENDING_PAYMENT: "PENDING_PAYMENT",
  PAID: "PAID",
  FAILED: "FAILED",
});
