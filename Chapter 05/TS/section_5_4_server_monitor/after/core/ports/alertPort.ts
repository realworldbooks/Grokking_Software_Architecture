/**
 * PRIMARY PORT (Driven).
 * Defines the contract that all infrastructure adapters must follow.
 * This ensures the Core remains agnostic of specific 3rd-party implementations.
 */
interface AlertPort {
  /**
   * Sends an alert message to an external destination.
   * @param message - The content of the alert.
   * TypeScript reports a missing method when an adapter implements this port.
   */
  sendAlert(message: string): void;
}

export type { AlertPort as default };
