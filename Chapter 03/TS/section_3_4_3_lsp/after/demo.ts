import Coach from "./coach.js";
import Midfielder from "./midfielder.js";
import Forward from "./forward.js";

class Demo {
  static run() {
    console.log("=== Chapter 3: LSP (AFTER) ===");
    console.log("Subclasses perfectly fulfill the parent contract!\n");

    const coach = new Coach();
    const midfielder = new Midfielder();
    const forward = new Forward();

    coach.directFieldPlay(midfielder);
    console.log();
    coach.directFieldPlay(forward);

    console.log("\n===============================\n");
  }
}

export { Demo };
