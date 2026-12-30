import type {
  OrderValidator,
  PaymentService,
  InventoryManager,
  NotificationService,
} from "./orderServiceComponent.js";
import type Order from "./order.js";
/**
 * THE SOLUTION: The Coordinator / Facade.
 * ARCHITECTURE NOTE: This class no longer contains "how-to" logic; it only
 * contains "when-to" logic.
 * By using Constructor Injection, we've achieved full Dependency Inversion (DIP).
 * This class doesn't care HOW an order is validated or HOW a payment is
 * processed; it simply coordinates the flow between its injected dependencies.
 */
class OrderService {
  readonly validator: OrderValidator;
  readonly paymentService: PaymentService;
  readonly inventoryManager: InventoryManager;
  readonly notificationService: NotificationService;

  /**
   * Dependencies are injected from the outside.
   */
  constructor(
    validator: OrderValidator,
    paymentService: PaymentService,
    inventoryManager: InventoryManager,
    notificationService: NotificationService
  ) {
    this.validator = validator;
    this.paymentService = paymentService;
    this.inventoryManager = inventoryManager;
    this.notificationService = notificationService;
  }

  /**
   * Orchestrates the high-level business process.
   */
  processOrder(order: Order) {
    // Step 1: Delegate validation
    this.validator.validate(order);

    // Step 2: Orchestrate the successful path
    if (this.paymentService.processPayment(order)) {
      this.inventoryManager.updateInventory(order);
      this.notificationService.sendConfirmationEmail(order);
      return "Order processed successfully.";
    } else {
      return "Payment failed.";
    }
  }
}

export default OrderService;
