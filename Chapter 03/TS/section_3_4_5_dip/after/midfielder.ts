import type { Player } from "./coach.js";
/**
 * A Low-Level Detail.
 * ARCHITECTURE NOTE: The Midfielder is now a "plug-and-play" component.
 * It no longer has a unique interface that the Coach must specifically
 * account for.
 */
class Midfielder implements Player {
  performAction() {
    console.log("  [Action] Midfielder is controlling the game.");
  }
}

export default Midfielder;
