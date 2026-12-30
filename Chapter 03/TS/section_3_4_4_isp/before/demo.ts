import Midfielder from "./midfielder.js";

class Demo {
  static run() {
    console.log("=== Chapter 3: ISP (BEFORE) ===");
    console.log("Midfielder is forced to implement Goalie methods!\n");

    const player = new Midfielder();
    player.practiceShooting();
    player.practiceTackling();

    try {
      player.practiceDivingSaves(); // This will crash!
    } catch (error) {
      console.log(`  [ERROR] ${error instanceof Error ? error.message : String(error)}`);
    }

    console.log("\n===============================\n");
  }
}

export { Demo };
