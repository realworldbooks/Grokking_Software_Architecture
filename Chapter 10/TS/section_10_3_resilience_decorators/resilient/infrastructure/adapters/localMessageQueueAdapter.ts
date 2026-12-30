import type { Observable } from "rxjs";
import storage from "node-persist";
import { from, switchMap, tap, map, shareReplay } from "rxjs";
import type { MessageQueue, PendingPayment } from "../../core/ports/messageQueue.js";

/**
 * PHYSICAL INFRASTRUCTURE ADAPTER (Zero-Server Local Queue):
 * This adapter uses 'node-persist' to create a disk-backed queue via SQLite/File-System.
 * It provides durability for the laboratory environment without requiring external
 * brokers like RabbitMQ or cloud services like AWS SQS.
 * PRODUCTION TRANSLATION (How this works on a real server):
 * 1. THE CONNECTION: In production, 'storage.init' would be replaced by
 * opening a socket (TCP/AMQP) to a message server like RabbitMQ.
 * 2. SERIALIZATION: The 'payload' object is serialized into JSON or
 * Protobuf before being sent over the wire to the broker.
 * 3. ACKNOWLEDGMENT: The 'setItem' equivalent in a real broker would involve
 * waiting for an 'Ack' (Acknowledgment) from the server to confirm
 * persistence on the remote disk.
 * 4. TEMPORAL DECOUPLING: Once enqueued, a separate Worker process on a
 * different node would pull this message. The main application is no
 * longer "held hostage" by the payment vendor's response time.
 */
export class LocalMessageQueueAdapter implements MessageQueue {
  readonly storagePath: string;

  private readonly _init$: Observable<unknown>;
  /**
   * @param storagePath - The directory where queue data is stored.
   */
  constructor(storagePath = "./.node-persist/payment_backlog") {
    this.storagePath = storagePath;
    // Ensure initialization happens once and is shared across calls
    this._init$ = from(storage.init({ dir: this.storagePath })).pipe(shareReplay(1));
  }

  /**
   * Implements the method declared by the port.
   * @param payload - The order, amount, payment state, and idempotency key to persist.
   * @returns A stream that completes after the queue has stored the payment.
   */
  enqueue(payload: PendingPayment) {
    return this._init$.pipe(
      switchMap(() => from(storage.setItem(payload.orderId, payload))),
      tap(() => {
        console.log(`      [Local Queue] DATA PERSISTED: Order ${payload.orderId} secured on disk.`);
        console.log(`      [Local Queue] Local Path: ${this.storagePath}`);
      }),
      map(() => void 0) // Ensure we return Observable<void>
    );
  }
}
