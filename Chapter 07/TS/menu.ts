import exampleData from "./examples.json" with { type: "json" };
import readline from "node:readline";
import path from "node:path";
import fs from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";

interface Example {
  readonly name: string;
  readonly path: string;
}

// Setup __dirname for ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load architectural data separated from logic (flat schema: the whole file is the examples map)
const examples: Readonly<Record<string, Example>> = exampleData;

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

async function main() {
  while (true) {
    clearScreen();
    console.log("=== Grokking Software Architecture Chapter 07: Event-Driven Architecture ===\n");

    for (const [key, example] of Object.entries(examples)) {
      console.log(`${key}. ${example.name}`);
    }
    console.log("\nType 'exit' to quit.");

    const choice = (await askQuestion("\nEnter your choice: ")).trim().toLowerCase();

    if (choice === "exit") {
      console.log("Exiting menu...");
      rl.close();
      break;
    }

    if (examples[choice]) {
      const relativePath = examples[choice].path;
      const name = examples[choice].name;

      const scriptPath = path.join(__dirname, relativePath);

      clearScreen();

      if (!fs.existsSync(scriptPath)) {
        console.log(`[ERROR] Could not find file: ${scriptPath}`);
        await askQuestion("\nPress Enter to return to the menu...");
        continue;
      }

      console.log(`--- Running ${name} ---\n`);

      try {
        // In ES modules, dynamic imports are cached. We use a timestamp
        // query string to bust the cache so the file runs fresh every time.
        const cacheBusterPath = pathToFileURL(scriptPath).href + "?update=" + Date.now();

        const module: { Demo: { run(): void | Promise<void> } } = await import(cacheBusterPath);
        const Demo = module.Demo;

        if (Demo && typeof Demo.run === "function") {
          // Call the static run method
          await Demo.run();

          await askQuestion("\nPress Enter to return to the main menu...");
        } else {
          console.log("[ERROR] Demo class or exported run() method not found.");
          await askQuestion("\nPress Enter to return to the main menu...");
        }
      } catch (err) {
        console.log(`[ERROR] Execution failed: ${err instanceof Error ? err.message : String(err)}`);
        await askQuestion("\nPress Enter to return to the main menu...");
      }
    } else {
      console.log("Invalid choice. Please try again.");
      await askQuestion("\nPress Enter to continue...");
    }
  }
}

main();
