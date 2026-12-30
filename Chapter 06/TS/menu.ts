import type { Server } from "node:http";
import { pathToFileURL } from "node:url";
import readline from "node:readline";
import path from "node:path";
import fs from "node:fs";

// Load architectural data separated from logic (flat schema: the whole file is the examples map)
import exampleData from "./examples.json" with { type: "json" };

interface Example {
  readonly name: string;
  readonly path: string;
  isServer?: boolean;
}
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
    console.log("=== Grokking Software Architecture Chapter 06: TypeScript Examples ===\n");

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
      const isServer = examples[choice].isServer;

      const scriptPath = path.join(import.meta.dirname, relativePath);

      clearScreen();

      if (!fs.existsSync(scriptPath)) {
        console.log(`[ERROR] Could not find file: ${scriptPath}`);
        await askQuestion("\nPress Enter to return to the menu...");
        continue;
      }

      console.log(`--- Running ${name} ---\n`);

      try {
        // Use a distinct URL to rerun the demo in this session.

        const demoUrl = pathToFileURL(scriptPath);
        demoUrl.searchParams.set("run", Date.now().toString());
        const { Demo }: { Demo: { run(): void | Promise<void | Server> } } =
          await import(demoUrl.href);

        if (Demo && typeof Demo.run === "function") {
          // Call the static run method
          const activeInstance = await Demo.run();

          if (isServer) {
            await askQuestion("\nPress Enter to stop the server and return to the main menu...");
            if (activeInstance && typeof activeInstance.close === "function") {
              activeInstance.close();
              console.log("Server shut down successfully.");
            }
          } else {
            await askQuestion("\nPress Enter to return to the main menu...");
          }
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
