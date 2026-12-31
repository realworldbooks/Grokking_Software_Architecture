export interface OrderRepository {
  save(order: Order): void;
}
import type Order from "./order.js";
/**
 * BUSINESS LOGIC LAYER.
 * ARCHITECTURE NOTE: No 'OrderRepository' file is needed.
 * TypeScript uses structural typing. As long as the 'repo' object has a
 * .save() method, the code will execute successfully.
 */
class OrderService {
  readonly repo: OrderRepository;

  constructor(repo: OrderRepository) {
    this.repo = repo;
  }

  saveOrder(order: Order) {
    // Calls DOWNWARDS. The service doesn't care
    // if this is SQL, NoSQL, or a Mock.
    this.repo.save(order);
  }
}

export default OrderService;
