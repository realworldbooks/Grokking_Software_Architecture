import { pathToFileURL } from "node:url";
import SomeRepository from "./someRepository.js";

/**
 * The Execution Layer.
 * ARCHITECTURE NOTE:
 * This class acts as the "Chief Explainer," demonstrating the
 * violation of the Downward Dependency Rule.
 */
class Demo {
  /**
   * THE STATIC ENTRY POINT:
   * This satisfies the lab orchestrator's requirement for a
   * consistent 'run' interface across all project types.
   */
  static run() {
    console.log("--- STARTING SCENARIO: UPWARD DEPENDENCY (BEFORE) ---");

    // ARCHITECTURAL CRITIQUE:
    // In the 'Before' state, our entry point is tightly coupled to
    // the infrastructure. We are instantiating the concrete repository
    // directly, which makes this code rigid and hard to test.
    const beforeRepo = new SomeRepository();

    console.log("Executing Data Update...");
    beforeRepo.updateData(123, "New Data");

    console.log("\n--- SCENARIO COMPLETE ---");
  }
}

/**
 * BOOTSTRAP LOGIC:
 * Allows the file to be run directly via 'node dist/section_4_3_downward_dependency/before/demo.js' while remaining
 * compatible with the Chapter orchestrator.
 */
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  Demo.run();
}

export { Demo };
