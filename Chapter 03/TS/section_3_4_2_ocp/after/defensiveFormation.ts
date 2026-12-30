import type { Play } from "./midfielder.js";
/**
 * A Concrete Strategy.
 */
class DefensiveFormation implements Play {
  execute() {
    console.log("  [Action] Getting into defensive position…");
  }
}

export default DefensiveFormation;
