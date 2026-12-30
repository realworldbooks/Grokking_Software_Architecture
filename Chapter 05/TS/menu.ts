import exampleData from "./examples.json" with { type: "json" };
import { pathToFileURL } from "node:url";
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";

interface Example {
  readonly name: string;
  readonly path: string;
}

/**
 * THE MENU DRIVER.
 * Acts as the 'Chief Explainer' for the TypeScript chapter.
 * Dynamically loads architectural examples based on the examples.json configuration.
 */
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function clearScreen() {
  console.clear();
}

function askQuestion(query: string): Promise<string> {
  return new Promise<string>((resolve) => rl.question(query, resolve));
}

/**
 * Displays the interactive menu and handles user selection.
 * Uses recursion to return to the menu after an example finishes.
 */
async function showMenu(): Promise<void> {
  // We use path.join to stay consistent with the OS's file resolution
  const configPath = path.join(import.meta.dirname, "examples.json");

  if (!fs.existsSync(configPath)) {
    console.error(`[ERROR] examples.json not found at: ${configPath}`);
    process.exit(1);
  }

  const examples: Readonly<Record<string, Example>> = exampleData;

  clearScreen();
  console.log("\n=== Grokking Software Architecture Chapter 05: TypeScript Examples ===\n");

  // Standardized sorting to match the Java and C# menus
  Object.keys(examples)
    .sort((a, b) => parseInt(a) - parseInt(b))
    .forEach((key) => {
      console.log(`${key}. ${examples[key].name}`);
    });

  console.log("\nType 'exit' to quit.");
  const choice = (await askQuestion("\nEnter your choice: ")).trim().toLowerCase();

  if (choice === "exit") {
    rl.close();
    return;
  }

  const selected = examples[choice];

  if (selected) {
    // Path.resolve ensures the 'JS' folder is handled correctly regardless of case
    const scriptPath = path.resolve(import.meta.dirname, selected.path);

    if (!fs.existsSync(scriptPath)) {
      console.log(`\n[ERROR] Could not find file: ${scriptPath}`);
      return showMenu();
    }

    clearScreen();
    console.log(`\n--- Running: ${selected.name} ---\n`);

    try {
      // A distinct URL asks Node.js to evaluate the ES module again in this session.

      const demoUrl = pathToFileURL(scriptPath);
      demoUrl.searchParams.set("run", Date.now().toString());
      const { Demo }: { Demo: { run(): void | Promise<void> } } = await import(demoUrl.href);

      // Verify the entry point exists before calling it
      if (Demo && typeof Demo.run === "function") {
        // Await the run method so async output completes before we prompt
        await Demo.run();
      } else {
        console.log("[ERROR] Demo class or static run() method not found.");
      }
    } catch (err) {
      console.error(`[ERROR] Execution failed: ${err instanceof Error ? err.message : String(err)}`);
      console.error(err instanceof Error ? err.stack : String(err));
    }

    // Provide spacing so results don't crash into the menu prompt
    console.log("\n----------------------------------------");
    await askQuestion("\n[DONE] Press Enter to return to the menu...");
    return showMenu();
  }

  console.log("\nInvalid choice. Please try again.");
  return showMenu();
}

// Kick off the interactive session
showMenu();
