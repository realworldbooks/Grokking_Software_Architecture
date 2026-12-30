import type AlertPort from "../core/ports/alertPort.js";

/**
 * Fake port for isolated testing.
 * Extracted into its own file so it can be reused across multiple test suites.
 */
class FakeAlertPort implements AlertPort {
  readonly sentMessages: string[];

  constructor() {
    this.sentMessages = [];
  }

  sendAlert(message: string) {
    this.sentMessages.push(message);
  }
}

export default FakeAlertPort;
