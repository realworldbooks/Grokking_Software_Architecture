import { OrderPlaced } from "../shared/orderPlaced.js";
// infrastructure/inMemoryBroker.ts

import { Subject, filter, lastValueFrom, mergeMap } from "rxjs";
import type { EventPublisher } from "../core/eventPublisher.js";
import { ShippingLabelPrinter } from "../handlers/shippingLabelPrinter.js";

/**
 * THE SHOCK ABSORBER: Simulates a real message broker using an RxJS Subject.
 */
export class InMemoryBroker implements EventPublisher {
  readonly subject: Subject<OrderPlaced>;
  readonly shippingService: ShippingLabelPrinter;


  constructor() {
    this.subject = new Subject<OrderPlaced>();
    this.shippingService = new ShippingLabelPrinter();

  }

  /**
   * Translates the generic 'publish' command into a reactive stream push.
   * @param event - The payload to broadcast.
   */
  publish(event: OrderPlaced) {
    this.subject.next(event);
  }

  /**
   * Wires up the background listeners to the central Subject.
   */
  async startListening(): Promise<void> {
    // The stream completes only after the publisher closes and the handlers finish.
    await lastValueFrom(this.subject.pipe(
      filter((event) => event instanceof OrderPlaced),
      mergeMap((event) => this.shippingService.handle(event))
    ), { defaultValue: undefined });
  }

  /** Stop publishing and allow in-flight handlers to finish. */
  completePublishing() {
    this.subject.complete();
  }
}
