/**
 * A concrete, hand-coded stub implementation of PaymentPort.
 * Simulates a successful payment with zero network overhead.
 */
import type { PaymentPort } from "./paymentPort.js";

export class HappyPathPaymentPort implements PaymentPort {
  /**
   * Always succeeds so the example can exercise checkout and its telemetry
   * without involving payment rules or a network client.
   * @param amount - Required by the port contract and deliberately unused by this stub.
   */
  process(amount: number) {
    return true;
  }
}
