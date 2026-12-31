import Midfielder from "./midfielder.js";
import DribblePastOpponent from "./dribblePastOpponent.js";
import DefensiveFormation from "./defensiveFormation.js";
import PassToStriker from "./passToStriker.js";

class Demo {
  static run() {
    console.log("=== Chapter 3: OCP (AFTER) ===");
    console.log("Midfielder accepts any class with an execute() method!\n");

    const midfielder = new Midfielder();

    midfielder.executePlay(new DribblePastOpponent());
    midfielder.executePlay(new DefensiveFormation());
    midfielder.executePlay(new PassToStriker()); // Success!

    console.log("\n===============================\n");
  }
}

export { Demo };
