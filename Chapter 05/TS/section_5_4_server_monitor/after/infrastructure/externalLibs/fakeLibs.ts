/**
 * Dummies to allow execution without installing real npm packages.
 * This represents the "Chaotic Outside World".
 */
class TwilioClient {
  readonly key: string;

  constructor(key: string) {
    this.key = key;
  }
  sendSms(to: string, msg: string) {
    // Simulation of a network call
  }
}

class FakeKafkaProducer {
  produce(topic: string, value: string, ..._metadata: string[]) {
    console.log(`[Kafka] Pushed to ${topic}: ${value}`);
  }
}

export { TwilioClient, FakeKafkaProducer };
