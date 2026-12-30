/**
 * A concrete, hand-coded stub implementation of PaymentPort.
 * Simulates a successful payment with zero network overhead.
 */
import type { PaymentPort } from "./paymentPort.js";

export class HappyPathPaymentPort implements PaymentPort {
  /** @param amount - The amount accepted by the happy-path stub. */
  process(amount: number) {
    return true;
  }
}
