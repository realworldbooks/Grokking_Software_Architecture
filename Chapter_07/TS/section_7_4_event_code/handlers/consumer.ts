import type { Observable } from "rxjs";
import type { OrderPlaced } from "../shared/orderPlaced.js";
/**
 * THE HANDLER CONTRACT: The abstraction for all background workers.
 * In a reactive architecture, consumers do not return simple Promises.
 * Instead, they must return an RxJS Observable. This allows the system to
 * chain complex retry logic, debouncing, or error handling later on.
 */
export interface Consumer {
  /**
   * @param event - The domain event to be processed.
   * @returns An Observable that emits the processed event when the work finishes.
   */
  handle(event: OrderPlaced): Observable<OrderPlaced>;
}
