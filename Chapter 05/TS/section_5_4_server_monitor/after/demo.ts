import { pathToFileURL } from "node:url";
import ServerMonitor from "./core/domain/serverMonitor.js";
import TwilioAdapter from "./infrastructure/adapters/twilioAdapter.js";
import ServerMonitorTests from "./tests/serverMonitorTest.js";

/**
 * The Execution Layer.
 * This is where the Boundary Keeper defines the environment.
 * It acts as the 'Chief Explainer' for the Hexagonal architecture.
 */
class Demo {
  static run() {
    console.log("--- STARTING SERVER MONITOR (HEXAGONAL TYPESCRIPT) ---");

    // 1. Configuration (Injected from the environment)
    const envApiKey = "SECRET_TWILIO_KEY_12345";
    const envPhoneNumber = "555-999-8888";

    // 2. Adapter Selection (The "Outside")
    const twilioAdapter = new TwilioAdapter(envApiKey, envPhoneNumber);

    // 3. Dependency Injection into the Core (The "Inside")
    const monitor = new ServerMonitor(twilioAdapter);

    // 4. Execution
    process.stdout.write("Check 80 degrees: ");
    monitor.checkTemperature(80); // Nominal case

    process.stdout.write("Check 105 degrees: ");
    monitor.checkTemperature(105); // Failure case triggers the adapter

    console.log("\n----------------------------------------\n");

    // 5. Automated Verification
    ServerMonitorTests.run();

    console.log("\n========================================");
  }
}

// If this file is run directly via node dist/section_5_4_server_monitor/after/demo.js
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  Demo.run();
}

export { Demo };
