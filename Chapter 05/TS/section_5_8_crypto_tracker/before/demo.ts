import { pathToFileURL } from "node:url";
import PortfolioManager from "./portfolioManager.js";
import AttemptedTest from "./attemptedTest.js";

/**
 * The Execution Layer.
 */
class Demo {
  static async run() {
    console.log("--- STARTING SCENARIO: CRYPTO TRACKER (BEFORE) ---");

    const manager = new PortfolioManager();

    try {
      process.stdout.write("Calculating live value of 2 BTC... ");
      manager.addBitcoin(2.0);
      const value = await manager.calculateTotalValue();
      console.log(`Portfolio Value: $${value}`);
    } catch (error) {
      console.log(
        `\nFailed. Do you have internet? ${error instanceof Error ? error.message : String(error)}`
      );
    }

    console.log("\n----------------------------------------");

    await AttemptedTest.run();

    console.log("\n========================================");
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  Demo.run();
}

export { Demo };
