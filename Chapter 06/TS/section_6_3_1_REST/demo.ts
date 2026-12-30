import { pathToFileURL } from "node:url";
import FakeRestHandler from "./fakeRestHandler.js";

/**
 * The Execution Layer.
 * Demonstrates the REST over-fetching problem in TypeScript.
 */
class Demo {
  static async run() {
    console.log("--- REST OVER-FETCHING DEMO ---");
    console.log("Goal: We only want the price of the chips.");

    // 1. WIRE IT UP
    const client = new FakeRestHandler();

    // 2. MAKE THE CALL
    const url = "https://api.snackcorp.com/products/123";
    console.log(`\nCalling: GET ${url}\n`);

    const result = await client.get(url);

    // 3. THE VISUAL EVIDENCE
    console.log("Result:");
    console.log(result);
    console.log("\nProblem: We got 5 extra fields we didn't ask for (Over-fetching)!");
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  Demo.run();
}

export { Demo };
