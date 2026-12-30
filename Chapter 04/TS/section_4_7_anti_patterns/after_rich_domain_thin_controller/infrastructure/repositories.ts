import type Order from "../domain/models/order.js";
import type {
  OrderRepository,
  CustomerRepository,
  ItemRepository,
  EmailService,
} from "../domain/interfaces/dataAccessInterfaces.js";
import Item from "../domain/models/item.js";
import Customer from "../domain/models/customer.js";
/**
 * ARCHITECTURE NOTE: By isolating Email logic here, we prevent
 * database concerns from "leaking" into the Presentation or
 * Business layers.
 * Implements the EmailService contract.
 */
class SmtpEmailService implements EmailService {
  // Concrete implementation for an email provider
  send(to: string, subject: string, body: string) {
    // Implementation logic would go here
  }
}
class SqlOrderRepository implements OrderRepository {
  save(order: Order) {
    console.log(`  [DB] SQL: Saving Order ${order.id} with Total ${order.totalPrice.toFixed(2)}`);
  }
}

class SqlCustomerRepository implements CustomerRepository {
  getById(customerId: number) {
    console.log(`  [DB] SQL: Fetching Customer ${customerId}`);
    // Returning a dummy Gold customer to trigger the Rich Domain logic
    return new Customer(customerId, "Gold", "gold@example.com");
  }
}

/**
 * INFRASTRUCTURE LAYER: SQL IMPLEMENTATION
 * Simulates a database lookup to ensure we get the official, secure price.
 * Implements the ItemRepository contract.
 */
class SqlItemRepository implements ItemRepository {
  getById(itemId: number) {
    console.log(`  [DB] Fetching official price for Item ID: ${itemId} from SQL.`);

    // Simulated database lookup
    if (itemId === 1) {
      return new Item(1, 100.0, 0);
    } else if (itemId === 2) {
      return new Item(2, 50.0, 0);
    }
    return null;
  }
}

export { SqlOrderRepository, SqlCustomerRepository, SqlItemRepository, SmtpEmailService };
