import Coach from "./coach.js";
import Goalie from "./goalie.js";

class Demo {
  static run() {
    console.log("=== Chapter 3: LSP (BEFORE) ===");
    console.log("Passing a Goalie as a generic Player breaks the contract!\n");

    const coach = new Coach();
    const goalie = new Goalie();

    coach.directFieldPlay(goalie);

    console.log("\n===============================\n");
  }
}

export { Demo };
