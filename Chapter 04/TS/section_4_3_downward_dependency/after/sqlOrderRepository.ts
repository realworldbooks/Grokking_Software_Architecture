import type Order from "./order.js";
/**
 * DATA ACCESS LAYER.
 * ARCHITECTURE NOTE: In TypeScript, this class implicitly satisfies the
 * "Repository Contract" by implementing the save() method.
 */
class SqlOrderRepository {
  save(order: Order) {
    console.log("(After Refactor) Saving order to SQL...");
  }
}

export default SqlOrderRepository;
