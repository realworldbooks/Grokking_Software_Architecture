export interface Play {
  execute(): void;
}

/**
 * OCP SOLUTION: Closed for Modification.
 * ARCHITECTURE NOTE: This class is now perfectly "Closed for modification."
 * Notice that the previous if/else chain is completely GONE.
 * The Midfielder no longer cares WHAT the specific play is or how it functions.
 * It only cares that the play object adheres to the "contract" by providing
 * an execute() method. We can now add infinite new plays to the system
 * without ever opening or editing this file again.
 */
class Midfielder {
  /**
   * Executes any play dynamically.
   * @param play - An object that must implement an execute() method.
   */
  executePlay(play: Play) {
    // ARCHITECTURE NOTE: In TypeScript, structural typing checks the Play contract at compile time.
    // The explicit check also guards calls from untyped code.
    if (typeof play.execute !== "function") {
      throw new Error("Play must implement an execute() method!");
    }

    // The Midfielder delegates the work to the Strategy object.
    play.execute();
  }
}

export default Midfielder;
