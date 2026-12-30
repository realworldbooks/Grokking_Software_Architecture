import { pathToFileURL } from "node:url";
import Order from "./order.js";
import OrderService from "./orderService.js";
import FileLogger from "./fileLogger.js";

/**
 * The Execution Layer.
 * ARCHITECTURE NOTE:
 * This class acts as the "Chief Explainer," demonstrating the
 * power of Dependency Injection and the Downward Dependency Rule.
 */
class Demo {
  /**
   * THE STATIC ENTRY POINT:
   * This satisfies the lab orchestrator's requirement for a
   * consistent 'run' interface across all project types.
   */
  static run() {
    console.log("--- STARTING SCENARIO: INJECTED LOGGER (AFTER) ---");

    // Step 1: Setup - Instantiate the concrete infrastructure.
    // We are allowed to know about FileLogger here because this
    // is the Composition Root.
    const logger = new FileLogger();

    // Step 2: Injection - Pass the logger into the service.
    // The OrderService is now 'blind' to the specific logging
    // destination (File, Console, or Database).
    const service = new OrderService(logger);

    // Step 3: Execution - Process the domain request.
    console.log("Executing Order Save...");
    service.saveOrder(new Order());

    console.log("\n--- SCENARIO COMPLETE ---");
  }
}

/**
 * BOOTSTRAP LOGIC:
 * Allows the file to be run directly via 'node dist/section_4_5_cross_cutting_concerns/after/demo.js' while remaining
 * compatible with the Chapter orchestrator.
 */
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  Demo.run();
}

export { Demo };
