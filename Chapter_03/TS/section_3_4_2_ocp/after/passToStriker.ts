import type { Play } from "./midfielder.js";
/**
 * OCP SOLUTION: Open for Extension.
 * ARCHITECTURE NOTE: This class proves that our system is "Open for extension."
 * We added this brand new feature (a new play) simply by creating a new file.
 * We didn't have to touch a single line of code in midfielder.ts to make
 * this new behavior available!
 */
class PassToStriker implements Play {
  execute() {
    console.log("  [Action] Passing the ball to the striker!");
  }
}

export default PassToStriker;
