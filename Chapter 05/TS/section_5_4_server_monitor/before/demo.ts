import { pathToFileURL } from "node:url";
import ServerMonitor from "./serverMonitor.js";
import AttemptedTest from "./attemptedTest.js";

/**
 * The Execution Layer.
 * This class acts as the "Chief Explainer," coordinating the
 * demonstration of the tightly coupled system.
 */
class Demo {
  static run() {
    console.log("--- STARTING SCENARIO: TIGHT COUPLING (BEFORE) ---");

    // Step 1: Show the Happy Path / Real World usage
    // This demonstrates how the core logic is shackled to the infrastructure.
    const monitor = new ServerMonitor();

    process.stdout.write("Check 80 degrees: ");
    monitor.checkTemperature(80);

    process.stdout.write("Check 96 degrees: ");
    monitor.checkTemperature(96);

    console.log("\n----------------------------------------");

    // Step 2: Demonstrate the testing failure
    AttemptedTest.run();

    console.log("\n--- SCENARIO COMPLETE ---");
  }
}

// If this file is run directly via node dist/section_5_4_server_monitor/before/demo.js
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  Demo.run();
}

export { Demo };
