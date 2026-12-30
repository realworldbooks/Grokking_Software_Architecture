import type AlertPort from "../../core/ports/alertPort.js";
import { TwilioClient } from "../externalLibs/fakeLibs.js";

/**
 * THE ADAPTER (Production).
 * Bridges the domain's AlertPort to the external Twilio SMS SDK.
 * This class acts as the 'Clarity Engineer' between inside and outside.
 */
class TwilioAdapter implements AlertPort {
  readonly client: TwilioClient;
  readonly targetPhoneNumber: string;

  /**
   * Initializes the adapter with infrastructure-specific configuration.
   * @param apiKey - The secret key used for authenticating with Twilio.
   * @param targetPhoneNumber - The destination number for the SMS alert.
   */
  constructor(apiKey: string, targetPhoneNumber: string) {
    // Initializing the client once at the boundary for resource efficiency.
    this.client = new TwilioClient(apiKey);
    this.targetPhoneNumber = targetPhoneNumber;
  }

  /**
   * Implements the Port by mapping a domain message to an SDK call.
   * @param message - The alert text to be sent.
   */
  sendAlert(message: string) {
    this.client.sendSms(this.targetPhoneNumber, message);
    console.log(`(PROD ADAPTER) SMS sent via Twilio: ${message}`);
  }
}

export default TwilioAdapter;
