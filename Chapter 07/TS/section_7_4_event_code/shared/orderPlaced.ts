import { Event } from "./event.js";
import crypto from "node:crypto";

/**
 * THE PLAIN EVENT OBJECT: An immutable fact representing a completed action.
 * In Event-Driven Architecture, events are named in the past tense because
 * they represent things that have already happened.
 */
export class OrderPlaced extends Event {
  readonly userId: string;
  readonly totalAmount: number;

  readonly orderId: string;
  /**
   * Constructs the specific data payload for when an order is placed.
   * @param correlationId - The thread tying this back to the user's web request.
   * @param userId - The user who placed the order.
   * @param totalAmount - The total cost.
   */
  constructor(correlationId: string, userId: string, totalAmount: number) {
    super(correlationId);
    this.orderId = crypto.randomUUID();
    this.userId = userId;
    this.totalAmount = totalAmount;

    // We pair TypeScript readonly fields with Object.freeze for runtime immutability
    // found in C# records. An event is a historical fact; it must never be altered
    // by downstream consumers.
    Object.freeze(this);
  }
}
