import type { OrderRequest } from "./orderRequest.js";
import type {
  OrderRepository,
  CustomerRepository,
  ItemRepository,
  EmailService,
} from "../domain/interfaces/dataAccessInterfaces.js";
import Order from "../domain/models/order.js";
import OrderResponse from "./orderResponse.js";
export interface OrderServiceContract {
  createOrder(request: OrderRequest): OrderResponse;
}

/**
 * THE SERVICE LAYER (Orchestrator)
 * ARCHITECTURE NOTE: This class replaces the massive "God Method"
 * from the Fat Controller. It doesn't write to the DB, nor does
 * it calculate math. It simply coordinates the flow of data
 * between the Data Access layer and the Rich Domain Models.
 */
class OrderService implements OrderServiceContract {
  private readonly _orderRepo: OrderRepository;
  private readonly _customerRepo: CustomerRepository;
  private readonly _itemRepo: ItemRepository;
  private readonly _emailService: EmailService;

  /**
   * Dependencies on the Data Access layer below it
   * @param orderRepo - Persists the completed order.
   * @param customerRepo - Looks up customers by ID.
   * @param itemRepo - Retrieves authoritative item prices.
   * @param emailService - Delivers the order confirmation.
   */
  constructor(
    orderRepo: OrderRepository,
    customerRepo: CustomerRepository,
    itemRepo: ItemRepository,
    emailService: EmailService
  ) {
    this._orderRepo = orderRepo;
    this._customerRepo = customerRepo;
    this._itemRepo = itemRepo;
    this._emailService = emailService;
  }

  /**
   * @param request - The order details supplied by the caller.
   * @returns The Order ID
   */
  createOrder(request: OrderRequest) {
    // 1. Fetch data from lower layer
    const customer = this._customerRepo.getById(request.customerId);
    if (!customer) throw new Error("Customer not found.");

    // 2. Instantiate the Rich Domain Model
    // ARCHITECTURE NOTE: By injecting the full Customer entity, the Order
    // gains the context needed to calculate its own TotalPrice.
    const order = new Order(customer);

    // 3. Delegate business logic to the Rich Model
    for (const itemReq of request.items) {
      // SECURITY NOTE: We look up the item from the repository
      // to get the true price, rather than trusting the price
      // provided in the HTTP request DTO.
      const actualItem = this._itemRepo.getById(itemReq.itemId);
      if (!actualItem) throw new Error(`Item ${itemReq.itemId} not found.`);

      // Map the quantity from the request to the domain object
      actualItem.quantity = itemReq.quantity;

      // The service doesn't care about discount rules;
      // the Order model handles that internally.
      order.addItem(actualItem);
    }

    // 4. Send the updated model back down to Data Access
    this._orderRepo.save(order);
    this._emailService.send(order.customerEmail, "Confirmed!", "Success.");

    // 5. Return the calculated results via a Response DTO
    // This matches the C# logic of returning the "Rich" logic results
    return new OrderResponse(order.id, order.totalPrice, order.customerEmail);
  }
}
export default OrderService;
