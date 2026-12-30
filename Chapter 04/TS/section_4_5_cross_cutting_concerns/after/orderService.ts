export interface Logger {
  log(message: string): void;
}
import type Order from "./order.js";
/**
 * 2. THE CLASS "ASKS" FOR THE DEPENDENCY.
 * ARCHITECTURE NOTE: TypeScript uses structural typing. As long as the
 * injected object has a .log() method, the service is happy.
 */
class OrderService {
  readonly logger: Logger;

  constructor(logger: Logger) {
    this.logger = logger;
  }

  saveOrder(order: Order) {
    // 3. Use the abstraction (protocol)
    this.logger.log("Saving order...");
    console.log("(AFTER_SERVICE) Order saved.");
  }
}
export default OrderService;
