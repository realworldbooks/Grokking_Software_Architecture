import type { Observable } from "rxjs";
/**
 * THE CORE PORT (The Primary Airlock):
 * TypeScript interfaces let the core define a compile-time
 * "Contract Template." Any adapter must implement a 'charge' method.
 * ARCHITECTURAL CRITIQUE:
 * By defining this Port in the Core, we invert the dependency.
 * Infrastructure now depends on the Core's requirements. This is
 * the heart of a "Clarity Engineer's" boundary management.
 */
export interface PaymentGateway {
  /**
   * @param amount - The amount to charge.
   * @param orderId - The order being processed.
   * @param idempotencyKey - The key shared by attempts to charge the same order.
   * @returns A stream that emits whether the gateway accepted the charge.
   */
  charge(amount: number, orderId: string, idempotencyKey: string): Observable<boolean>;
}
