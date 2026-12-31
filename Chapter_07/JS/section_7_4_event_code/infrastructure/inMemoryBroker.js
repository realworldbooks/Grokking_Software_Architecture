// infrastructure/inMemoryBroker.js

import { Subject, filter, lastValueFrom, mergeMap } from 'rxjs';
import { EventPublisher } from '../core/eventPublisher.js';
import { ShippingLabelPrinter } from '../handlers/shippingLabelPrinter.js';

/**
 * THE SHOCK ABSORBER: Simulates a real message broker using an RxJS Subject.
 */
export class InMemoryBroker extends EventPublisher {
    constructor() {
        super();
        this.subject = new Subject();
        this.shippingService = new ShippingLabelPrinter();

    }

    /**
     * Translates the generic 'publish' command into a reactive stream push.
     * @param event - The payload to broadcast.
     */
    publish(event) {
        this.subject.next(event);
    }

    /**
     * Wires up the background listeners to the central Subject.
     */
    async startListening() {
      // The stream completes only after the publisher closes and the handlers finish.
      await lastValueFrom(this.subject.pipe(
        filter((event) => event.constructor.name === "OrderPlaced"),
        mergeMap((event) => this.shippingService.handle(event))
      ), { defaultValue: undefined });
    }

    /** Stop publishing and allow in-flight handlers to finish. */
    completePublishing() {
      this.subject.complete();
    }
}
