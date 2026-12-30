import type Order from "../models/order.js";
import type Item from "../models/item.js";
import type Customer from "../models/customer.js";
/**
 * ARCHITECTURE NOTE: In a traditional Layered Architecture, the
 * Infrastructure Layer defines the contracts for accessing data.
 * The Business Logic layer above will be forced to depend on
 * this layer to use these interfaces.
 *
 * TypeScript interfaces describe these contracts without adding runtime dependencies.
 */
interface OrderRepository {
  save(order: Order): void;
}

interface CustomerRepository {
  getById(customerId: number): Customer | null;
}

interface EmailService {
  send(to: string, subject: string, body: string): void;
}

interface ItemRepository {
  /**
   * ARCHITECTURE NOTE: This is the "Security Hook" the Service uses
   * to verify prices. Fetching the item from the database ensures
   * we use the official price, not one sent in a request DTO. Defines the contract for data access.
   * The Application Layer depends on this interface, not a concrete DB.
   * @param itemId - The item identifier from the request.
   * @returns The matching item or null when the catalog has no such ID.
   */
  getById(itemId: number): Item | null;
}

export type { OrderRepository, CustomerRepository, EmailService, ItemRepository };
