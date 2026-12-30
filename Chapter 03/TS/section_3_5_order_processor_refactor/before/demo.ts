import Order from "./order.js";
import OrderProcessor from "./orderProcessor.js";

class Demo {
  static run() {
    console.log("=== Chapter 3: Order Processor (BEFORE) ===");
    console.log("One massive class handles everything...\n");

    const order = new Order(["Book", "Pen"], 25.5, "customer@example.com");
    const processor = new OrderProcessor();
    const result = processor.process(order);

    console.log(`\nRESULT: ${result}`);
    console.log("===========================================\n");
  }
}

export { Demo };
