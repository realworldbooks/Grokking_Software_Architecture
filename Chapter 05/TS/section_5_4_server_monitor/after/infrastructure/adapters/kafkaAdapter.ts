import type { FakeKafkaProducer } from "../externalLibs/fakeLibs.js";
import type AlertPort from "../../core/ports/alertPort.js";

/**
 * ADAPTER 3: The "Scale" Adapter (Async Messaging).
 * Implements the AlertPort by pushing structured JSON to a Kafka topic.
 */
class KafkaAdapter implements AlertPort {
  readonly kafkaProducer: FakeKafkaProducer;

  /**
   * Connects the adapter to a messaging producer.
   * @param kafkaProducer - The 3rd party messaging client.
   */
  constructor(kafkaProducer: FakeKafkaProducer) {
    this.kafkaProducer = kafkaProducer;
  }

  /**
   * Transforms the domain message into a JSON payload for the broker.
   * @param message - The alert content.
   */
  sendAlert(message: string) {
    const payload = JSON.stringify({
      Error: message,
      Timestamp: new Date().toISOString(),
    });

    // Using a static key ensures partition affinity for chronological order.
    this.kafkaProducer.produce("Server-01", "server-alerts-topic", payload);
  }
}

export default KafkaAdapter;
