import { pathToFileURL } from "node:url";
import PortfolioManager from "./core/domain/portfolioManager.js";
import CoinGeckoAdapter from "./infrastructure/adapters/coinGeckoAdapter.js";
import PortfolioTests from "./tests/portfolioTests.js";

/**
 * The Execution Layer.
 */
class Demo {
  static async run() {
    console.log("--- STARTING SCENARIO: CRYPTO TRACKER (AFTER) ---");

    const realAdapter = new CoinGeckoAdapter();
    const manager = new PortfolioManager(realAdapter);

    try {
      const value = await manager.calculateTotalValue(2.0);
      console.log(`Live Portfolio Value: $${value}`);
    } catch (error) {
      console.log(
        `Live API failed, but architecture is safe: ${error instanceof Error ? error.message : String(error)}`
      );
    }

    console.log("\n----------------------------------------\n");

    await PortfolioTests.run();

    console.log("\n========================================");
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  Demo.run();
}

export { Demo };
