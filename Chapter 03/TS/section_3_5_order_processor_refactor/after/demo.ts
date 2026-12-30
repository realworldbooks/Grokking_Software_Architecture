import Order from "./order.js";
import {
  OrderValidator,
  PaymentService,
  InventoryManager,
  NotificationService,
} from "./orderServiceComponent.js";
import OrderService from "./orderService.js";

class Demo {
  static run() {
    console.log("=== Chapter 3: Order Processor (AFTER) ===");
    console.log("A coordinator class delegates to focused services...\n");

    /**
     * ARCHITECTURE NOTE: This is where the system is "wired" together.
     * Because we use Dependency Injection, we can easily swap these concrete
     * services for Mocks or Stubs during automated testing.
     */
    const order = new Order(["Book", "Pen"], 25.5, "customer@example.com");

    const service = new OrderService(
      new OrderValidator(),
      new PaymentService(),
      new InventoryManager(),
      new NotificationService()
    );

    const result = service.processOrder(order);

    console.log(`\nRESULT: ${result}`);
    console.log("==========================================\n");
  }
}

export { Demo };
