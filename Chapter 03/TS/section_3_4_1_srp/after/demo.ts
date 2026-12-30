import Player from "./player.js";
import TacticsEngine from "./tacticsEngine.js";
import PlayerRepository from "./playerRepository.js";

class Demo {
  static run() {
    console.log("=== Chapter 3: SRP (AFTER) ===");
    console.log("Responsibilities are cleanly delegated to specific classes!\n");

    const player = new Player("Alex");
    const tactics = new TacticsEngine();
    const repository = new PlayerRepository();

    player.dribbleBall();
    tactics.determineBestPosition(player);
    repository.saveStats(player);

    console.log("\n===============================\n");
  }
}

export { Demo };
